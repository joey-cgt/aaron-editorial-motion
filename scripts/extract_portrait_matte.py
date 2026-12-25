#!/usr/bin/env python3
"""
extract_portrait_matte.py - Fast selective-segment RMBG-1.4 portrait alpha matting
for Aaron Editorial Motion 3D Pop-Out Portrait Cards & Behind-the-Head Depth Scenes.

Only runs neural matting on active portrait intervals (typically 25%-30% of video),
writing fully transparent frames elsewhere so timestamps stay 1:1 synced with source.mp4.
Outputs a VP9-alpha (.webm, yuva420p) ready for Remotion <OffthreadVideo transparent />.
"""
from __future__ import annotations

import argparse
import os
import subprocess
import sys
import time
from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn.functional as F

SKILL_ROOT = Path(__file__).resolve().parents[1]
ROOT = Path(__file__).resolve().parents[2]
DEFAULT_CACHE_DIR = (
    ROOT / "workspace/.cache/modelscope"
    if (ROOT / "workspace").exists()
    else SKILL_ROOT / ".cache/modelscope"
)


def parse_segments(spec: str, duration: float) -> list[tuple[float, float]]:
    segs: list[tuple[float, float]] = []
    if not spec.strip() or spec.strip().lower() == "all":
        return [(0.0, duration)]
    for part in spec.split(","):
        part = part.strip()
        if not part:
            continue
        a_s, b_s = part.split(":")
        a, b = max(0.0, float(a_s)), min(duration, float(b_s))
        if b > a:
            segs.append((a, b))
    return segs


def in_segments(t: float, segs: list[tuple[float, float]], pad: float = 0.25) -> bool:
    for a, b in segs:
        if (a - pad) <= t <= (b + pad):
            return True
    return False


def load_rmbg_model(cache_dir: Path) -> torch.nn.Module:
    os.environ["MODELSCOPE_CACHE"] = str(cache_dir)
    from modelscope.hub.snapshot_download import snapshot_download
    from transformers import AutoModelForImageSegmentation

    model_dir = snapshot_download(
        "AI-ModelScope/RMBG-1.4",
        allow_patterns=["model.safetensors", "*.py", "*.json"],
    )
    model = AutoModelForImageSegmentation.from_pretrained(
        model_dir, trust_remote_code=True
    )
    model.eval()
    return model


def load_person_gate():
    from transformers import AutoImageProcessor, SegformerForSemanticSegmentation

    mdir = "nvidia/segformer-b0-finetuned-ade-512-512"
    proc = AutoImageProcessor.from_pretrained(mdir)
    model = SegformerForSemanticSegmentation.from_pretrained(mdir).eval()
    return proc, model


def infer_person_gate(proc, model, rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    orig_h, orig_w = rgb.shape[:2]
    # Run SegFormer at full native input aspect for tightest hair silhouette
    inputs = proc(images=rgb, return_tensors="pt")
    with torch.no_grad():
        logits = model(**inputs).logits
        up = F.interpolate(logits, size=(orig_h, orig_w), mode="bilinear", align_corners=False)
        probs = torch.softmax(up, dim=1)[0, 12].cpu().numpy()

    # Strict person threshold + keep ONLY the single largest connected human component
    mask_u8 = (probs > 0.56).astype(np.uint8)
    num_l, labels, stats, _ = cv2.connectedComponentsWithStats(mask_u8, connectivity=8)
    if num_l > 1:
        largest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        mask_u8 = (labels == largest).astype(np.uint8)

    # Close tiny internal holes (e.g. dark mic/hair crevices)
    k_close = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (25, 25))
    mask_u8 = cv2.morphologyEx(mask_u8, cv2.MORPH_CLOSE, k_close)

    # Slightly tighten upper-head perimeter (eliminates wall stickers clinging right behind hair crown)
    # while preserving natural soft width on shoulders/hands below 52% height
    split_y = int(round(orig_h * 0.52))
    k_erode_top = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    top_part = cv2.erode(mask_u8[:split_y, :], k_erode_top, iterations=1)
    k_dil_bot = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    bot_part = cv2.dilate(mask_u8[split_y:, :], k_dil_bot, iterations=1)
    refined = np.vstack([top_part, bot_part]).astype(np.float32)

    soft_gate = cv2.GaussianBlur(refined, (7, 7), 1.8)
    return np.clip(soft_gate, 0.0, 1.0), probs


def infer_alpha(
    model: torch.nn.Module, rgb: np.ndarray, input_size: tuple[int, int] = (384, 384)
) -> np.ndarray:
    orig_h, orig_w = rgb.shape[:2]
    im_tensor = torch.tensor(rgb, dtype=torch.float32).permute(2, 0, 1).unsqueeze(0)
    im_tensor = F.interpolate(
        im_tensor, size=input_size, mode="bilinear", align_corners=False
    )
    im_tensor = (im_tensor / 255.0 - 0.5) / 1.0
    with torch.no_grad():
        result = model(im_tensor)
        pred = result[0][0]
        pred = F.interpolate(
            pred, size=(orig_h, orig_w), mode="bilinear", align_corners=False
        )
        ma = torch.max(pred)
        mi = torch.min(pred)
        alpha = ((pred - mi) / (ma - mi + 1e-8)).squeeze().cpu().numpy()
    # Gentle edge contrast & soft feathering for crisp cap/hair edges
    alpha = np.clip((alpha - 0.08) / 0.84, 0.0, 1.0)
    alpha = cv2.GaussianBlur(alpha.astype(np.float32), (3, 3), 0.7)
    return alpha


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate 1:1 synced VP9-alpha portrait matte video for active talking-head segments."
    )
    parser.add_argument("--video", required=True, help="Source CFR 30fps MP4")
    parser.add_argument(
        "--segments",
        default="all",
        help='Comma-separated active intervals in seconds, e.g. "0:6.8,24.2:26.7"',
    )
    parser.add_argument("--out-webm", required=True, help="Output VP9-alpha .webm path")
    parser.add_argument(
        "--step",
        type=int,
        default=3,
        help="Run RMBG every N frames and linearly interpolate alpha in between (default: 3 = 10fps keyframes)",
    )
    parser.add_argument(
        "--infer-size", type=int, default=384, help="RMBG inference size (default: 384)"
    )
    parser.add_argument(
        "--crop-bottom-ratio",
        type=float,
        default=1.0,
        help="Zero alpha below this Y ratio (e.g. 0.65 removes burned-in lower subtitles)",
    )
    parser.add_argument("--preview-jpg", default="", help="Optional QA preview montage path")
    parser.add_argument(
        "--person-gate",
        action="store_true",
        help="Intersect RMBG-1.4 alpha with SegFormer-B0 person mask to remove cluttered background objects/stickers",
    )
    args = parser.parse_args()

    vpath = Path(args.video)
    out_path = Path(args.out_webm)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    cap = cv2.VideoCapture(str(vpath))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = total_frames / fps

    segs = parse_segments(args.segments, duration)
    active_flags = [in_segments(i / fps, segs, pad=0.22) for i in range(total_frames)]
    active_count = sum(active_flags)
    print(
        f"[matte] {vpath.name}: {width}x{height} @ {fps:.2f}fps, {total_frames} frames ({duration:.2f}s), "
        f"active={active_count} frames ({100.0*active_count/max(1,total_frames):.1f}%), step={args.step}"
    )

    t0 = time.time()
    model = load_rmbg_model(DEFAULT_CACHE_DIR)
    print(f"[matte] Loaded RMBG-1.4 in {time.time()-t0:.1f}s")
    person_proc = person_model = None
    if args.person_gate:
        tp = time.time()
        person_proc, person_model = load_person_gate()
        print(f"[matte] Loaded SegFormer-B0 person-gate in {time.time()-tp:.1f}s")

    # Pre-compute keyframe alphas for active frames
    key_alphas: dict[int, np.ndarray] = {}
    key_indices: list[int] = []
    for i in range(total_frames):
        if not active_flags[i]:
            continue
        is_seg_edge = (i == 0 or not active_flags[i - 1]) or (
            i == total_frames - 1 or not active_flags[i + 1]
        )
        if is_seg_edge or (i % args.step == 0):
            key_indices.append(i)

    print(f"[matte] Inferring {len(key_indices)} keyframe mattes at {args.infer_size}x{args.infer_size}...")
    crop_y = int(round(height * args.crop_bottom_ratio))
    t_inf = time.time()
    for idx_pos, fi in enumerate(key_indices):
        cap.set(cv2.CAP_PROP_POS_FRAMES, fi)
        ok, bgr = cap.read()
        if not ok:
            continue
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        alpha = infer_alpha(model, rgb, (args.infer_size, args.infer_size))
        if person_proc is not None and person_model is not None:
            gate, probs = infer_person_gate(person_proc, person_model, rgb)
            # Keep RMBG fine hair edge strictly inside tight person gate; reinforce solid core torso/mic
            alpha = np.maximum(alpha * gate, np.clip((probs - 0.72) / 0.20, 0.0, 1.0) * gate)
            alpha = np.clip((alpha - 0.06) / 0.88, 0.0, 1.0)
        if crop_y < height:
            # Smoothly feather bottom cut over 12px so there's no harsh edge
            fade_h = min(14, crop_y)
            if fade_h > 0:
                ramp = np.linspace(1.0, 0.0, fade_h, dtype=np.float32)[:, None]
                alpha[crop_y - fade_h : crop_y, :] *= ramp
            alpha[crop_y:, :] = 0.0
        key_alphas[fi] = (alpha * 255.0).astype(np.uint8)
        if (idx_pos + 1) % 40 == 0 or (idx_pos + 1) == len(key_indices):
            elapsed = time.time() - t_inf
            rate = (idx_pos + 1) / max(0.01, elapsed)
            eta = (len(key_indices) - idx_pos - 1) / max(0.01, rate)
            print(f"[matte] {idx_pos+1}/{len(key_indices)} keyframes ({rate:.2f} fps, ETA {eta:.0f}s)", flush=True)

    # Second pass: stream RGBA frames to ffmpeg VP9-alpha encoder
    cmd = [
        "ffmpeg",
        "-y",
        "-f",
        "rawvideo",
        "-pix_fmt",
        "rgba",
        "-s",
        f"{width}x{height}",
        "-r",
        f"{fps:.6f}",
        "-i",
        "-",
        "-c:v",
        "libvpx-vp9",
        "-pix_fmt",
        "yuva420p",
        "-auto-alt-ref",
        "0",
        "-deadline",
        "good",
        "-cpu-used",
        "5",
        "-b:v",
        "2400k",
        "-g",
        "30",
        "-an",
        str(out_path),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdin is not None

    blank_rgba = np.zeros((height, width, 4), dtype=np.uint8).tobytes()
    cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
    sorted_keys = sorted(key_alphas.keys())
    key_ptr = 0
    preview_samples: list[np.ndarray] = []
    preview_stride = max(1, active_count // 6)
    seen_active = 0

    for fi in range(total_frames):
        ok, bgr = cap.read()
        if not ok:
            break
        if not active_flags[fi]:
            proc.stdin.write(blank_rgba)
            continue

        # Advance key_ptr so sorted_keys[key_ptr] <= fi < sorted_keys[key_ptr+1]
        while key_ptr + 1 < len(sorted_keys) and sorted_keys[key_ptr + 1] <= fi:
            key_ptr += 1

        k0 = sorted_keys[key_ptr]
        if k0 == fi or key_ptr + 1 >= len(sorted_keys):
            a_u8 = key_alphas[k0]
        else:
            k1 = sorted_keys[key_ptr + 1]
            if k1 - k0 <= args.step + 2:
                w1 = (fi - k0) / float(k1 - k0)
                a_u8 = cv2.addWeighted(key_alphas[k0], 1.0 - w1, key_alphas[k1], w1, 0.0)
            else:
                a_u8 = key_alphas[k0]

        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        rgba = np.dstack([rgb, a_u8])
        proc.stdin.write(rgba.tobytes())

        if args.preview_jpg and seen_active % preview_stride == 0 and len(preview_samples) < 6:
            # Composite over Aaron's #F1E9E5 rose-cream canvas for QA check
            bg = np.full_like(rgb, (241, 233, 229), dtype=np.uint8)
            af = (a_u8.astype(np.float32) / 255.0)[:, :, None]
            comp = (rgb * af + bg * (1.0 - af)).astype(np.uint8)
            preview_samples.append(cv2.resize(comp, (240, 426)))
        seen_active += 1

    cap.release()
    proc.stdin.close()
    err = proc.stderr.read().decode("utf-8", errors="ignore") if proc.stderr else ""
    rc = proc.wait()
    if rc != 0:
        raise RuntimeError(f"ffmpeg VP9-alpha encode failed (rc={rc}):\n{err[-1200:]}")

    if args.preview_jpg and preview_samples:
        p = Path(args.preview_jpg)
        p.parent.mkdir(parents=True, exist_ok=True)
        grid = np.hstack(preview_samples)
        cv2.imwrite(str(p), cv2.cvtColor(grid, cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 90])
        print(f"[matte] Preview QA saved -> {p}")

    size_mb = out_path.stat().st_size / (1024 * 1024)
    print(f"[matte] Done in {time.time()-t0:.1f}s -> {out_path} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
