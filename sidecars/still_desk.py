#!/usr/bin/env python3
"""Still compositor — one-file Python sidecar.

Educational fan desk. Not a school. Not a bot. Not the website desk.
Studio for XDruid I [Alpha]. The game is not in this file.
This paints the same plate: cover-cropped still, RS Chat Bold, yellow on black.

  python3 still_desk.py --still public/Falador.jpg --name Christefer
  python3 still_desk.py --size 1280x720 --skills attack:99,strength:99 --game osrs --out banner.jpg

Needs Pillow:  python3 -m pip install pillow
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONT = PUBLIC / "fonts" / "rs-chat-bold.ttf"
YELLOW = (255, 255, 0)
INK = (0, 0, 0)
SIZES = {
    "1200x480": (1200, 480),
    "1280x720": (1280, 720),
    "1920x1080": (1920, 1080),
    "1920x480": (1920, 480),
    "native": None,
}
NAME_KEEP = re.compile(r"[^A-Za-z0-9 _-]")
CLAN_KEEP = re.compile(r"[^\w !?.,@#'\-+&():]")


def cover(src, width: int, height: int):
    sw, sh = src.size
    dst = width / max(1, height)
    ratio = sw / max(1, sh)
    if ratio > dst:
        tw = int(sh * dst)
        sx = (sw - tw) // 2
        crop = src.crop((sx, 0, sx + tw, sh))
    else:
        th = int(sw / dst)
        sy = (sh - th) // 2
        crop = src.crop((0, sy, sw, sy + th))
    from PIL import Image

    return crop.resize((width, height), Image.Resampling.LANCZOS)


def plate_metrics(width: int, height: int) -> dict[str, int]:
    if width >= 1920 and height >= 1000:
        return {"name": 56, "clan": 22, "level": 26, "icon": 52, "gap": 14, "pad": 36, "top": 40}
    if width >= 1920:
        return {"name": 40, "clan": 18, "level": 22, "icon": 40, "gap": 12, "pad": 36, "top": 24}
    if width >= 1280 and height >= 700:
        return {"name": 44, "clan": 20, "level": 24, "icon": 44, "gap": 14, "pad": 36, "top": 32}
    return {"name": 36, "clan": 16, "level": 22, "icon": 40, "gap": 12, "pad": 36, "top": 22}


def squeeze(raw: str) -> str:
    return re.sub(r" {2,}", " ", re.sub(r"[-_]{2,}", lambda m: m.group(0)[0], raw))


def sanitize_name(raw: str) -> str:
    s = squeeze(NAME_KEEP.sub("", raw or "")).strip(" _-")
    if s in {"Player", "Optional"}:
        return ""
    return s[:12]


def sanitize_clan(raw: str) -> str:
    return squeeze(CLAN_KEEP.sub("", raw or "")).strip()[:24]


def load_font(size: int):
    from PIL import ImageFont

    px = max(8, int(size))
    for path in (FONT, Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")):
        if path.is_file():
            try:
                return ImageFont.truetype(str(path), px)
            except OSError:
                continue
    return ImageFont.load_default()


def paint_yellow(draw, text: str, x: float, y: float, size: int) -> None:
    if not text:
        return
    font = load_font(size)
    stroke = max(3, round(size * 0.1))
    draw.text((x, y), text, font=font, fill=YELLOW, stroke_width=stroke, stroke_fill=INK)


def text_width(text: str, size: int) -> int:
    if not text:
        return 0
    box = load_font(size).getbbox(text)
    return box[2] - box[0]


def titled(stem: str) -> str:
    word = stem.strip()
    if not word:
        return ""
    return word[:1].upper() + word[1:].lower()


def skill_path(stem: str, game: str) -> Path | None:
    folder = PUBLIC / "skills"
    if not folder.is_dir():
        return None
    name = stem.strip()
    names = [name, titled(name)]
    prefixes = ("rs3", "osrs") if game == "rs3" else ("osrs", "rs3")
    for prefix in prefixes:
        for label in names:
            path = folder / f"{prefix}-{label}.png"
            if path.is_file():
                return path
    want = {name.casefold(), titled(name).casefold()}
    for path in folder.glob("*.png"):
        head, _, body = path.stem.partition("-")
        if head.casefold() in prefixes and body.casefold() in want:
            return path
    return None


def parse_skills(raw: str) -> list[tuple[str, str]]:
    out: list[tuple[str, str]] = []
    for part in (raw or "").split(","):
        bit = part.strip()
        if not bit:
            continue
        stem, _, level = bit.partition(":")
        out.append((stem.strip(), re.sub(r"[^0-9]", "", level)[:3]))
        if len(out) >= 24:
            break
    return out


def vignette(plate):
    from PIL import Image

    width, height = plate.size
    column = Image.new("L", (1, height))
    pix = column.load()
    for y in range(height):
        t = y / max(1, height - 1)
        if t < 0.55:
            alpha = 0.25 * (1 - t / 0.55)
        else:
            alpha = 0.35 * ((t - 0.55) / 0.45)
        pix[0, y] = int(alpha * 255)
    mask = column.resize((width, height))
    black = Image.new("RGB", (width, height), (0, 0, 0))
    return Image.composite(black, plate, mask)


def paint_plate(src, name: str, width: int, height: int, skills: list[tuple[str, str]], clan: str, game: str):
    from PIL import Image, ImageDraw

    plate = cover(src, width, height) if (width, height) != src.size else src.copy()
    plate = vignette(plate).convert("RGB")
    metrics = plate_metrics(width, height)
    stamps: list[tuple[object, str]] = []
    for stem, level in skills:
        path = skill_path(stem, game)
        if not path:
            continue
        icon = Image.open(path).convert("RGBA")
        stamps.append((icon, level))
    label = sanitize_name(name)
    clan_label = sanitize_clan(clan)
    draw = ImageDraw.Draw(plate)
    if not stamps and not label and not clan_label:
        return plate
    icon = metrics["icon"]
    gap = metrics["gap"]
    level_size = metrics["level"]
    cells: list[tuple[object, str, int]] = []
    row_w = 0
    for img, level in stamps:
        extra = (4 + text_width(level, level_size)) if level else 0
        cells.append((img, level, extra))
        row_w += icon + extra + gap
    if cells:
        row_w -= gap
    name_w = text_width(label, metrics["name"]) if label else 0
    block = max(row_w, name_w)
    left = max(metrics["pad"], (width - block) // 2)
    y = metrics["top"]
    if label:
        name_x = left + max(0, (block - name_w) / 2)
        paint_yellow(draw, label, name_x, y, metrics["name"])
        y += metrics["name"] + 8
    if clan_label:
        paint_yellow(draw, clan_label, left, y, metrics["clan"])
        y += metrics["clan"] + 8
    x = left + max(0, (block - row_w) / 2) if row_w else left
    for img, level, extra in cells:
        chip = img.resize((icon, icon), Image.Resampling.NEAREST)
        plate.paste(chip, (int(x), int(y)), chip)
        if level:
            paint_yellow(draw, level, x + icon + 4, y + icon / 2 - level_size / 2, level_size)
        x += icon + extra + gap
    return plate


def compose(
    still: Path,
    name: str,
    out: Path,
    size_id: str,
    skills: list[tuple[str, str]],
    clan: str = "",
    game: str = "osrs",
    width: int | None = None,
    height: int | None = None,
) -> int:
    try:
        from PIL import Image
    except ImportError:
        print("Needs Pillow:  python3 -m pip install pillow", file=sys.stderr)
        return 2
    if not still.is_file():
        print(f"No still at {still}", file=sys.stderr)
        return 1
    src = Image.open(still).convert("RGB")
    if width and height:
        plate_w, plate_h = width, height
    elif size_id == "native":
        plate_w, plate_h = src.size
    else:
        plate_w, plate_h = SIZES.get(size_id) or SIZES["1200x480"]
    plate = paint_plate(src, name, plate_w, plate_h, skills, clan, game)
    out.parent.mkdir(parents=True, exist_ok=True)
    plate.save(out, "JPEG", quality=96)
    print(f"Wrote {out} ({plate_w}x{plate_h})")
    return 0


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description="Python still compositor sidecar.")
    p.add_argument("--still", type=Path, default=PUBLIC / "Falador.jpg")
    p.add_argument("--name", default="")
    p.add_argument("--clan", default="")
    p.add_argument("--game", default="osrs", choices=["osrs", "rs3"])
    p.add_argument("--size", default="1200x480", choices=list(SIZES))
    p.add_argument("--out", type=Path, default=ROOT / "banner-desk.jpg")
    p.add_argument("--skills", default="", help="Comma list. Optional level after a colon: attack:99,strength")
    args = p.parse_args(argv)
    return compose(args.still, args.name, args.out, args.size, parse_skills(args.skills), args.clan, args.game)


if __name__ == "__main__":
    raise SystemExit(main())
