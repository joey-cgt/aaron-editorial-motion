#!/usr/bin/env python3
"""
verify_aaron_render.py - Preflight keyframe grid (with XHS 96px & bottom 25% safe guides)
and post-render full-video QA contact sheet generator for Aaron Editorial Motion.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

SKILL_ROOT = Path(__file__).resolve().parents[1]
STUDIO_DIR = SKILL_ROOT / "studio"


def draw_safe_guides(img: Image.Image) -> Image.Image:
    im = img.copy()
    w, h = im.size
    draw = ImageDraw.Draw(im)
    is_34 = (h / max(1, w)) < 1.5
    if is_34:
        lx = int(round(w * (64.0 / 1080.0)))
        rx = w - lx
        by = int(round(h * 0.945))
        ty = int(round(h * 0.032))
    else:
        # Xiaohongshu 96px left/right crop safety (8.89%)
        lx = int(round(w * (96.0 / 1080.0)))
        rx = w - lx
        # Bottom 25% safe boundary (1440px on 1920)
        by = int(round(h * 0.75))
        # Top 10.5% status bar boundary
        ty = int(round(h * 0.105))
    draw.line([(lx, 0), (lx, h)], fill=(34, 197, 94), width=2)
    draw.line([(rx, 0), (rx, h)], fill=(34, 197, 94), width=2)
    draw.line([(0, by), (w, by)], fill=(250, 204, 21), width=2)
    draw.line([(0, ty), (w, ty)], fill=(56, 189, 248), width=2)
    return im


def make_grid(images: list[tuple[str, Image.Image]], cols: int, out_path: Path, cell_w: int = 360) -> None:
    if not images:
        return
    first_im = images[0][1]
    aspect = first_im.height / max(1, first_im.width)
    cell_h = int(round(cell_w * aspect))
    rows = (len(images) + cols - 1) // cols
    canvas = Image.new("RGB", (cols * cell_w, rows * cell_h), (18, 14, 20))
    draw = ImageDraw.Draw(canvas)
    for idx, (label, im) in enumerate(images):
        r, c = idx // cols, idx % cols
        resized = im.resize((cell_w, cell_h), Image.Resampling.LANCZOS)
        canvas.paste(resized, (c * cell_w, r * cell_h))
        draw.rectangle([c * cell_w + 6, r * cell_h + 6, c * cell_w + 260, r * cell_h + 32], fill=(14, 10, 16))
        draw.text((c * cell_w + 12, r * cell_h + 12), label, fill=(255, 235, 120))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, quality=90)
    print(f"[verify] Saved grid -> {out_path} ({canvas.size[0]}x{canvas.size[1]})")


def cmd_preflight(args: argparse.Namespace) -> None:
    plan_path = Path(args.plan).resolve()
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    fps = int(plan.get("fps", 30))
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    if args.times:
        times = [float(x.strip()) for x in args.times.split(",") if x.strip()]
    else:
        # Auto-pick midpoints of up to 8 representative scenes
        scenes = plan.get("scenes", [])
        step = max(1, len(scenes) // 8)
        times = []
        for s in scenes[::step][:8]:
            mid = s["startSec"] + (s["endSec"] - s["startSec"]) * 0.55
            times.append(round(mid, 2))

    frames_out: list[tuple[str, Image.Image]] = []
    for i, sec in enumerate(times, start=1):
        frame_idx = int(round(sec * fps))
        still_path = out_dir / f"still_{i:02d}_{sec:.2f}s.png"
        cmd = [
            "npx.cmd" if sys.platform == "win32" else "npx",
            "remotion",
            "still",
            "build",
            "AaronEditorialVideo",
            str(still_path),
            f"--frame={frame_idx}",
            f"--props={plan_path}",
        ]
        print(f"[preflight] Rendering frame {frame_idx} ({sec:.2f}s)...", flush=True)
        res = subprocess.run(cmd, cwd=str(STUDIO_DIR))
        if res.returncode != 0:
            sys.exit(res.returncode)
        im = Image.open(still_path).convert("RGB")
        frames_out.append((f"#{i:02d} t={sec:.2f}s (f{frame_idx})", draw_safe_guides(im)))

    make_grid(frames_out, cols=4, out_path=out_dir / "preflight_grid.jpg", cell_w=360)


def cmd_qa(args: argparse.Namespace) -> None:
    video_path = Path(args.video).resolve()
    plan = json.loads(Path(args.plan).resolve().read_text(encoding="utf-8"))
    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    cap = cv2.VideoCapture(str(video_path))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    dur = total_frames / fps

    # Sample midpoint of every scene + every 4.5s
    sample_ts = set()
    for s in plan.get("scenes", []):
        sample_ts.add(round(s["startSec"] + 0.35, 2))
        sample_ts.add(round((s["startSec"] + s["endSec"]) * 0.5, 2))
    t = 1.0
    while t < dur - 0.3:
        sample_ts.add(round(t, 2))
        t += 5.0
    ordered = sorted(x for x in sample_ts if 0.0 <= x <= dur - 0.05)

    imgs: list[tuple[str, Image.Image]] = []
    for sec in ordered:
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(round(sec * fps)))
        ok, bgr = cap.read()
        if not ok:
            continue
        im = Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))
        imgs.append((f"t={sec:.2f}s", draw_safe_guides(im)))
    cap.release()

    per_sheet = 16
    for s_idx in range(0, len(imgs), per_sheet):
        chunk = imgs[s_idx : s_idx + per_sheet]
        make_grid(chunk, cols=4, out_path=out_dir / f"qa_sheet_{(s_idx // per_sheet) + 1:02d}.jpg", cell_w=300)


def main() -> None:
    parser = argparse.ArgumentParser(description="Preflight & post-render QA for Aaron Editorial Motion.")
    sub = parser.add_subparsers(dest="mode", required=True)
    p1 = sub.add_parser("preflight")
    p1.add_argument("--plan", required=True)
    p1.add_argument("--out-dir", required=True)
    p1.add_argument("--times", default="", help="Optional comma-separated seconds")
    p2 = sub.add_parser("qa")
    p2.add_argument("--video", required=True)
    p2.add_argument("--plan", required=True)
    p2.add_argument("--out-dir", required=True)
    args = parser.parse_args()
    if args.mode == "preflight":
        cmd_preflight(args)
    else:
        cmd_qa(args)


if __name__ == "__main__":
    main()
