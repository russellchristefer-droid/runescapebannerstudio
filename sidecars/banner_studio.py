#!/usr/bin/env python3
"""RuneScape Banner Studio — one-file Python sidecar.

Educational fan desk. Not a school. Not a bot. Not the website.
Studio for XDruid I [Alpha]. The game is not in this file.
The site stays Node 22 + Vite.
This file only:
  python banner_studio.py serve     local static look at public/
  python banner_studio.py compose   write a 1200x480 JPEG in RS Chat Bold (needs Pillow)

Stdlib for serve. Pillow is optional and only for compose.
"""

from __future__ import annotations

import argparse
import http.server
import os
import socketserver
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
DEFAULT_STILL = PUBLIC / "Falador.jpg"
DEFAULT_OUT = ROOT / "banner-1200x480.jpg"


def serve(host: str, port: int) -> None:
    folder = PUBLIC if PUBLIC.is_dir() else ROOT
    os.chdir(folder)

    class Handler(http.server.SimpleHTTPRequestHandler):
        def end_headers(self) -> None:
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "no-referrer")
            super().end_headers()

    with socketserver.ThreadingTCPServer((host, port), Handler) as httpd:
        httpd.allow_reuse_address = True
        print(f"Serving {folder} at http://{host}:{port}/")
        print("Stills only. The desk compositor is still the Node app.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


def compose(still: Path, name: str, out: Path, width: int, height: int) -> int:
    try:
        from still_desk import compose as paint
    except ImportError:
        from sidecars.still_desk import compose as paint

    return paint(still, name, out, "1200x480", [], width=width, height=height)


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description="Python sidecar for RuneScape Banner Studio.")
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("serve", help="Serve public/ over HTTP")
    s.add_argument("--host", default="127.0.0.1")
    s.add_argument("--port", type=int, default=8765)
    c = sub.add_parser("compose", help="Cover-crop a still into a JPEG")
    c.add_argument("--still", type=Path, default=DEFAULT_STILL)
    c.add_argument("--name", default="")
    c.add_argument("--out", type=Path, default=DEFAULT_OUT)
    c.add_argument("--width", type=int, default=1200)
    c.add_argument("--height", type=int, default=480)
    args = p.parse_args(argv)
    if args.cmd == "serve":
        serve(args.host, args.port)
        return 0
    return compose(args.still, args.name, args.out, args.width, args.height)


if __name__ == "__main__":
    raise SystemExit(main())
