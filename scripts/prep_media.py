#!/usr/bin/env python3
"""
prep_media.py - Standalone media preprocessing for Aaron Editorial Motion skill.
Wraps bookend trimming / CFR H.264 normalization + Qwen3-ASR / ForcedAligner alignment
into aaron-editorial-motion/projects/<proj>/source/ and studio/public/media/<proj>.mp4.
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

SKILL_ROOT = Path(__file__).resolve().parents[1]
WORKSPACE_ROOT = SKILL_ROOT.parent


def resolve_helper_script(name: str) -> Path:
    local_p = SKILL_ROOT / "scripts" / name
    if local_p.exists():
        return local_p
    return WORKSPACE_ROOT / "scripts" / name


def run_cmd(cmd: list[str]) -> None:
    print("[prep] Running:", " ".join(cmd), flush=True)
    res = subprocess.run(cmd, cwd=str(SKILL_ROOT))
    if res.returncode != 0:
        sys.exit(res.returncode)


def probe_video(video_path: Path) -> dict:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration:stream=codec_type,codec_name,width,height,r_frame_rate",
        "-of",
        "json",
        str(video_path),
    ]
    out = subprocess.check_output(cmd, text=True)
    data = json.loads(out)
    vstream = next(s for s in data["streams"] if s["codec_type"] == "video")
    num, den = vstream["r_frame_rate"].split("/")
    return {
        "width": int(vstream["width"]),
        "height": int(vstream["height"]),
        "codec": vstream["codec_name"],
        "fps": round(float(num) / max(1.0, float(den)), 3),
        "durationSec": round(float(data["format"]["duration"]), 3),
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Preprocess talking-head video for Aaron Editorial Motion.")
    parser.add_argument("--video", required=True, help="Raw input video path")
    parser.add_argument("--project", required=True, help="Project slug (e.g. proj-b99a)")
    parser.add_argument("--srt", default="", help="Optional existing SRT file")
    parser.add_argument("--text-file", default="", help="Optional clean transcript txt file")
    parser.add_argument("--no-trim", action="store_true", help="Skip bookend silence trimming")
    args = parser.parse_args()

    proj_dir = SKILL_ROOT / "projects" / args.project
    src_dir = proj_dir / "source"
    src_dir.mkdir(parents=True, exist_ok=True)
    out_media = SKILL_ROOT / "studio" / "public" / "media" / f"{args.project}.mp4"
    out_media.parent.mkdir(parents=True, exist_ok=True)

    py = sys.executable
    if args.no_trim:
        run_cmd([
            "ffmpeg", "-y", "-i", args.video,
            "-c:v", "libx264", "-preset", "fast", "-crf", "17",
            "-pix_fmt", "yuv420p", "-r", "30", "-fps_mode", "cfr",
            "-g", "30", "-keyint_min", "30", "-sc_threshold", "0",
            "-c:a", "aac", "-b:a", "192k", "-ar", "44100",
            "-movflags", "+faststart", str(out_media),
        ])
    else:
        cmd = [
            py, str(resolve_helper_script("trim_bookends.py")),
            "--video", args.video,
            "--out-video", str(out_media),
            "--preview-jpg", str(src_dir / "trim_check.jpg"),
        ]
        if args.srt:
            cmd += ["--srt", args.srt, "--out-srt", str(src_dir / "trimmed.srt")]
        run_cmd(cmd)

    meta = probe_video(out_media)
    (src_dir / "meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")

    # Extract 16kHz WAV for alignment
    wav_path = src_dir / "audio_16k.wav"
    run_cmd([
        "ffmpeg", "-y", "-i", str(out_media),
        "-vn", "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", str(wav_path),
    ])

    align_cmd = [
        py, str(resolve_helper_script("align_audio.py")),
        "--audio", str(wav_path),
        "--out-dir", str(src_dir),
        "--language", "Chinese",
        "--model-source", "modelscope",
    ]
    if args.text_file:
        align_cmd += ["--text-file", args.text_file]
    run_cmd(align_cmd)
    print(f"[prep] Complete -> {out_media} ({meta['durationSec']}s)")


if __name__ == "__main__":
    main()
