# Client sidecars (not the website)

RuneScape®, Old School RuneScape®, and Jagex® are registered trademarks of Jagex Limited. These are downloadable apps. The website is separate.

Educational fan desk. Not a school. Not a bot. © 2026 XDruid-I ALPHA LLC. Patent pending. XDruid I™. Studio for XDruid I [Alpha]. The game is not in these files. Created using intellectual property belonging to Jagex Limited under the terms of Jagex's Fan Content Policy. This content is not endorsed by or affiliated with Jagex. The policy does not cover the company’s original game.

## Still compositor

| Client | Add |
| --- | --- |
| Alt1 | [appconfig.json](https://raw.githubusercontent.com/russellchristefer-droid/runescapebannerstudio/main/overlays/desk/alt1/appconfig.json) · [alt1://addapp](alt1://addapp/https://raw.githubusercontent.com/russellchristefer-droid/runescapebannerstudio/main/overlays/desk/alt1/appconfig.json) |
| RuneLite | Sideload [overlays/runelite](https://github.com/russellchristefer-droid/runescapebannerstudio/tree/main/overlays/runelite) and enable **Banner Studio** |

## Clip bench

| Client | Add |
| --- | --- |
| Alt1 | [appconfig.json](https://raw.githubusercontent.com/russellchristefer-droid/runescapebannerstudio/main/overlays/clips/alt1/appconfig.json) · [alt1://addapp](alt1://addapp/https://raw.githubusercontent.com/russellchristefer-droid/runescapebannerstudio/main/overlays/clips/alt1/appconfig.json) |
| RuneLite | Same jar. Enable **Clip bench** |

RuneLite: developer mode, `mvn -q package` in `overlays/runelite`, copy `target/banner-studio-1.0.0.jar` to `~/.runelite/sideloaded-plugins` (or `externalplugins`).

These sidecars paint a JPEG or trim a clip. The website desk has Fit plate and one-stamp move/scale. The website clip bench has Desk banner, Upload still, Small/Balanced/High pack, and a 9:16 default. Sidecars do not click the client, send packets, or read game memory.

Credits a RuneLite or Alt1 author would expect: [CREDITS.md](CREDITS.md)
