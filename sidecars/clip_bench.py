#!/usr/bin/env python3
"""Clip bench — one-file Python sidecar.

Educational fan desk. Not a school. Not a bot. Not the website editor.
Studio for XDruid I [Alpha]. The game is not in this file.

  python3 clip_bench.py public/media/poh.mp4 --in 0 --out 3 --write clip.mp4
  python3 clip_bench.py clip.mp4 --size 9:16 --pack balanced --write clip.mp4
  python3 clip_bench.py clip.mp4 --still public/Falador.jpg --write clip.mp4
  python3 clip_bench.py clip.mp4 --banner banner-desk.jpg --banner-pos lower --write clip.mp4

Writes H.264 + AAC MP4 (TikTok / Twitch / X). Needs ffmpeg on PATH.
Picks a hardware encoder when ffmpeg has one (NVENC, QSV, AMF, VideoToolbox), else libx264.

"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SIZES = {
    "1920x1080": (1920, 1080),
    "16:9-1080": (1920, 1080),
    "1280x720": (1280, 720),
    "16:9-720": (1280, 720),
    "1080x1920": (1080, 1920),
    "9:16": (1080, 1920),
    "1080x1080": (1080, 1080),
    "1:1": (1080, 1080),
    "1200x480": (1200, 480),
    "banner": (1200, 480),
    "native": None,
}


def ffmpeg_bin() -> str | None:
    return shutil.which("ffmpeg")


_ENCODER_CACHE: str | None = None


LADDER = {
    "small": ("4M", "96k"),
    "balanced": ("6.5M", "128k"),
    "high": ("10M", "160k"),
}


def even(n: int) -> int:
    return max(16, int(n) & ~1)


def export_box(chip_w: int, chip_h: int, src_w: int, src_h: int) -> tuple[int, int]:
    """Encode at the crop. Cover-scale the source into it, same as the website bench."""
    del src_w, src_h
    return even(chip_w), even(chip_h)


def bitrate_for(pack: str) -> tuple[str, str]:
    return LADDER.get(pack, LADDER["balanced"])


def list_encoders(bin_: str) -> set[str]:
    run = subprocess.run([bin_, "-hide_banner", "-encoders"], capture_output=True, text=True)
    names: set[str] = set()
    for line in (run.stdout or "").splitlines():
        parts = line.split()
        if len(parts) >= 2:
            names.add(parts[1])
    return names


def pick_h264(bin_: str, want: str = "auto") -> str:
    global _ENCODER_CACHE
    if want and want != "auto":
        return want
    if _ENCODER_CACHE:
        return _ENCODER_CACHE
    names = list_encoders(bin_)
    for cand in ("h264_nvenc", "h264_qsv", "h264_amf", "h264_videotoolbox", "libx264"):
        if cand in names:
            _ENCODER_CACHE = cand
            return cand
    _ENCODER_CACHE = "libx264"
    return "libx264"


def video_args(encoder: str, pack: str, fps: int) -> list[str]:
    rate, _audio = bitrate_for(pack)
    gop = max(2, fps * 2)
    tail = ["-pix_fmt", "yuv420p", "-r", str(fps), "-g", str(gop), "-b:v", rate, "-maxrate", rate, "-bufsize", str(int(float(rate.replace("M", "")) * 2)) + "M"]
    if encoder == "h264_nvenc":
        return [
            "-c:v",
            "h264_nvenc",
            "-preset",
            "p5",
            "-tune",
            "hq",
            "-rc",
            "vbr",
            "-cq",
            "19",
            "-profile:v",
            "high",
            "-level",
            "4.0",
            *tail,
        ]
    if encoder == "h264_qsv":
        return ["-c:v", "h264_qsv", "-preset", "veryfast", "-profile:v", "high", *tail]
    if encoder == "h264_amf":
        return ["-c:v", "h264_amf", "-quality", "speed", "-rc", "vbr_peak", "-profile:v", "high", *tail]
    if encoder == "h264_videotoolbox":
        return ["-c:v", "h264_videotoolbox", "-profile:v", "high", "-allow_sw", "1", "-q:v", "55", *tail]
    return [
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-profile:v",
        "high",
        "-level",
        "4.0",
        *tail,
    ]


def snap_fps(raw: float) -> int:
    if raw >= 50:
        return 60
    if raw >= 40:
        return 48
    if raw >= 28:
        return 30
    if raw >= 22:
        return 24
    return 30


def probe_fps(src: Path) -> int:
    probe = shutil.which("ffprobe")
    if not probe:
        return 30
    run = subprocess.run(
        [
            probe,
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=avg_frame_rate",
            "-of",
            "csv=p=0",
            str(src),
        ],
        capture_output=True,
        text=True,
    )
    raw = (run.stdout or "").strip()
    if run.returncode != 0 or not raw or raw == "0/0":
        return 30
    try:
        num, den = raw.split("/") if "/" in raw else (raw, "1")
        rate = float(num) / max(1.0, float(den))
    except ValueError:
        return 30
    return snap_fps(rate)


def banner_box(frame_w: int, frame_h: int, img_w: int, img_h: int, pos: str) -> tuple[int, int, int, int]:
    """Same dock as the website desk banner. Same-ratio plates fill the frame."""
    aspect = max(0.25, img_w / max(1, img_h))
    frame_aspect = frame_w / max(1, frame_h)
    if abs(frame_aspect - aspect) / aspect < 0.12:
        return 0, 0, frame_w, frame_h
    portrait = frame_h > frame_w
    square = abs(frame_w - frame_h) / max(1, frame_w) < 0.04
    max_frac = 0.28 if portrait else 0.34 if square else 0.5 if frame_h <= 480 else 0.3
    max_h = round(frame_h * max_frac)
    w = frame_w
    h = round(frame_w / aspect)
    if h > max_h:
        h = max_h
        w = round(h * aspect)
    if w >= frame_w * 0.9:
        w = frame_w
        h = min(max_h, round(frame_w / aspect))
    w = even(max(16, w))
    h = even(max(16, h))
    x = max(0, (frame_w - w) // 2)
    y = 0 if pos == "top" else max(0, frame_h - h)
    return x, y, w, h


def probe_size(src: Path) -> tuple[int, int]:
    probe = shutil.which("ffprobe")
    if not probe:
        return 1280, 720
    run = subprocess.run(
        [
            probe,
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height",
            "-of",
            "csv=p=0",
            str(src),
        ],
        capture_output=True,
        text=True,
    )
    if run.returncode != 0 or not run.stdout.strip():
        return 1280, 720
    try:
        w, h = run.stdout.strip().split(",")[:2]
        return even(int(w)), even(int(h))
    except ValueError:
        return 1280, 720


def trim(
    src: Path,
    out: Path,
    in_t: float,
    out_t: float,
    size_id: str,
    mute: bool,
    fade_in: float,
    fade_out: float,
    gain: float,
    encoder: str = "auto",
    still: Path | None = None,
    pack: str = "balanced",
    banner: Path | None = None,
    banner_pos: str = "lower",
) -> int:
    bin_ = ffmpeg_bin()
    if not bin_:
        print("ffmpeg is not on PATH. Install ffmpeg, then run this file again.", file=sys.stderr)
        return 2
    if not src.is_file():
        print(f"No clip at {src}", file=sys.stderr)
        return 1
    src_w, src_h = probe_size(src)
    if size_id == "native":
        w, h = src_w, src_h
    else:
        pair = SIZES.get(size_id) or SIZES["9:16"]
        w, h = export_box(pair[0], pair[1], src_w, src_h)
    span = max(0.05, out_t - in_t)
    fps = probe_fps(src)
    if out.suffix.lower() not in {".mp4", ".m4v"}:
        out = out.with_suffix(".mp4")
    vf = [
        f"scale={w}:{h}:force_original_aspect_ratio=increase",
        f"crop={w}:{h}",
        "format=yuv420p",
        f"fps={fps}",
    ]
    if fade_in > 0:
        vf.append(f"fade=t=in:st=0:d={fade_in}")
    if fade_out > 0:
        start = max(0.0, span - fade_out)
        vf.append(f"fade=t=out:st={start}:d={fade_out}")
    chosen = pick_h264(bin_, encoder)
    attempts: list[tuple[bool, str]] = []
    if chosen != "libx264":
        attempts.append((True, chosen))
        attempts.append((False, chosen))
    attempts.append((True, "libx264"))
    attempts.append((False, "libx264"))
    out.parent.mkdir(parents=True, exist_ok=True)
    last_err = ""
    used = chosen
    for decode_hw, enc in attempts:
        cmd = [
            bin_,
            "-hide_banner",
            "-y",
        ]
        if decode_hw:
            cmd += ["-hwaccel", "auto"]
        cmd += [
            "-ss",
            str(max(0.0, in_t)),
            "-to",
            str(max(in_t + 0.05, out_t)),
            "-i",
            str(src),
        ]
        if mute:
            cmd += ["-f", "lavfi", "-t", f"{span:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000"]
        still_idx: int | None = None
        banner_idx: int | None = None
        next_idx = 2 if mute else 1
        if still:
            if not still.is_file():
                print(f"No still at {still}", file=sys.stderr)
                return 1
            cmd += ["-loop", "1", "-t", f"{span:.3f}", "-i", str(still)]
            still_idx = next_idx
            next_idx += 1
        bx = by = bw = bh = 0
        if banner:
            if not banner.is_file():
                print(f"No banner at {banner}", file=sys.stderr)
                return 1
            bw_img, bh_img = probe_size(banner)
            bx, by, bw, bh = banner_box(w, h, bw_img, bh_img, banner_pos)
            cmd += ["-loop", "1", "-t", f"{span:.3f}", "-i", str(banner)]
            banner_idx = next_idx
        if still_idx is not None or banner_idx is not None:
            chain = ",".join(vf)
            parts = [f"[0:v]{chain}[base]"]
            last = "base"
            if still_idx is not None:
                parts.append(
                    f"[{still_idx}:v]scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}[st]"
                )
                parts.append(f"[{last}][st]overlay=0:0[withstill]")
                last = "withstill"
            if banner_idx is not None:
                parts.append(f"[{banner_idx}:v]scale={bw}:{bh}[bn]")
                parts.append(f"[{last}][bn]overlay={bx}:{by}:format=auto[vout]")
            else:
                parts.append(f"[{last}]format=yuv420p[vout]")
            cmd += ["-filter_complex", ";".join(parts), "-map", "[vout]"]
            if mute:
                cmd += ["-map", "1:a"]
            else:
                cmd += ["-map", "0:a?"]
            cmd += video_args(enc, pack, fps)
        else:
            cmd += [
                "-vf",
                ",".join(vf),
                *video_args(enc, pack, fps),
            ]
        if not mute:
            af = []
            if gain != 1:
                af.append(f"volume={max(0.0, min(2.0, gain))}")
            if fade_in > 0:
                af.append(f"afade=t=in:st=0:d={fade_in}")
            if fade_out > 0:
                start = max(0.0, span - fade_out)
                af.append(f"afade=t=out:st={start}:d={fade_out}")
            if af:
                cmd += ["-af", ",".join(af)]
        cmd += [
            "-c:a",
            "aac",
            "-profile:a",
            "aac_low",
            "-ar",
            "48000",
            "-ac",
            "2",
            "-b:a",
            bitrate_for(pack)[1],
            "-shortest",
            "-movflags",
            "+faststart",
            "-f",
            "mp4",
            str(out),
        ]
        run = subprocess.run(cmd, capture_output=True, text=True)
        if run.returncode == 0:
            used = enc
            last_err = ""
            break
        last_err = run.stderr[-800:] or "ffmpeg failed."
        used = enc
    else:
        print(last_err, file=sys.stderr)
        return 1
    print(f"Wrote {out} ({w}x{h}, {used}, {pack} VBR, {fps}fps)")
    return 0


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description="Python clip bench sidecar. Writes MP4.")
    p.add_argument("clip", type=Path, help="Source video you own")
    p.add_argument("--in", dest="in_t", type=float, default=0.0)
    p.add_argument("--out", dest="out_t", type=float, default=6.0)
    p.add_argument("--size", default="9:16", choices=list(SIZES))
    p.add_argument("--pack", default="balanced", choices=list(LADDER), help="VBR ladder: small 4M, balanced 6.5M, high 10M")
    p.add_argument("--write", type=Path, default=None)
    p.add_argument("--mute", action="store_true")
    p.add_argument("--fade-in", type=float, default=0.0)
    p.add_argument("--fade-out", type=float, default=0.0)
    p.add_argument("--gain", type=float, default=1.0, help="Linear gain 0–2")
    p.add_argument("--still", type=Path, default=None, help="Photo to cover-crop onto the whole frame (Upload still)")
    p.add_argument("--banner", type=Path, default=None, help="Desk JPEG. Docks as a strip unless the ratios match.")
    p.add_argument("--banner-pos", default="lower", choices=["top", "lower"])
    p.add_argument(
        "--encoder",
        default="auto",
        choices=["auto", "h264_nvenc", "h264_qsv", "h264_amf", "h264_videotoolbox", "libx264"],
        help="Video encoder. auto picks NVENC/QSV/AMF/VideoToolbox, else libx264.",
    )
    args = p.parse_args(argv)
    if args.write is None:
        args.write = ROOT / "christefer-1.mp4"
    return trim(
        args.clip,
        args.write,
        args.in_t,
        args.out_t,
        args.size,
        args.mute,
        args.fade_in,
        args.fade_out,
        args.gain,
        args.encoder,
        args.still,
        args.pack,
        args.banner,
        args.banner_pos,
    )


if __name__ == "__main__":
    raise SystemExit(main())
