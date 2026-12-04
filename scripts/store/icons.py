"""Release kit: the platform icon and splash files, generated from the one app icon and the wordmark.

    python scripts/store/icons.py

Reads   assets/art/icon/icon-1024.png (the app icon, full bleed, no alpha)
Writes  assets/art/icon/adaptive-foreground.png  1024x1024 RGBA  Android adaptive icon foreground: the whole icon
                                                 scaled to the 72/108 visible area, so no launcher mask cuts the
                                                 torch or the print (background colour in app.json)
        assets/art/icon/adaptive-monochrome.png  1024x1024 RGBA  Android 13 themed icon: the magnifier glyph, white,
                                                 inside the 66/108 safe-zone circle
        assets/art/icon/splash.png               1024x1024 RGBA  splash image: the INDICIA wordmark (burgundy dot
                                                 over the first I), inside the centre circle Android 12+ keeps
        docs/store/release/splash-preview.jpg    review only: the splash on a 1290x2796 phone screen

The Android status-bar icon (assets/notification-icon.png, 96x96 white magnifier on transparent) is already
correct and is left alone; magnifier() draws the same glyph if it ever needs redoing. Only Pillow. Re-run after the icon changes; nothing here is hand-edited.
"""
from __future__ import annotations

import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ICON = os.path.join(ROOT, "assets", "art", "icon")
F_SERIF = os.path.join(ROOT, "node_modules", "@expo-google-fonts", "newsreader", "600SemiBold", "Newsreader_600SemiBold.ttf")
BG = (17, 19, 21)            # #111315, app.json backgroundColor
TEXT = (232, 229, 222)
BURGUNDY = (198, 110, 115)


def adaptive_foreground():
    icon = Image.open(os.path.join(ICON, "icon-1024.png")).convert("RGBA")
    side = round(1024 * 72 / 108)
    out = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    out.paste(icon.resize((side, side), Image.LANCZOS), ((1024 - side) // 2, (1024 - side) // 2))
    out.save(os.path.join(ICON, "adaptive-foreground.png"), optimize=True)


def magnifier(size: int, box: float) -> Image.Image:
    """white magnifier on transparent; `box` is the share of the canvas the glyph may use. Drawn at 4x, downsampled."""
    s = size * 4
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    g = s * box
    o = (s - g) / 2
    r = g * 0.30                       # lens radius
    cx, cy = o + g * 0.40, o + g * 0.40
    w = g * 0.105                      # stroke
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(255, 255, 255, 255), width=round(w))
    # handle, 45 degrees, round cap
    k = 0.7071
    x0, y0 = cx + (r - w * 0.2) * k, cy + (r - w * 0.2) * k
    x1, y1 = o + g * 0.92, o + g * 0.92
    hw = w * 1.35
    d.line([(x0, y0), (x1, y1)], fill=(255, 255, 255, 255), width=round(hw))
    d.ellipse([x1 - hw / 2, y1 - hw / 2, x1 + hw / 2, y1 + hw / 2], fill=(255, 255, 255, 255))
    return img.resize((size, size), Image.LANCZOS)


def wordmark_image(size: int) -> Image.Image:
    """INDICIA as in src/components/Wordmark.tsx (Newsreader 600 caps, 0.22em tracking, burgundy dot over the I),
    centred on a transparent square, at most 56% of the width so the 2/3 circle Android 12+ shows keeps all of it."""
    s = size * 2
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    fs = 200
    while True:
        f = ImageFont.truetype(F_SERIF, fs)
        widths = [d.textlength(ch, font=f) for ch in "INDICIA"]
        track = fs * 0.22
        total = sum(widths) + track * 6
        if total <= s * 0.56:
            break
        fs -= 2
    bbox = f.getbbox("I")
    asc, desc = bbox[1], bbox[3]
    y = s / 2 - (asc + desc) / 2
    x = s / 2 - total / 2
    for i, ch in enumerate("INDICIA"):
        d.text((x, y), ch, font=f, fill=TEXT + (255,))
        if i == 0:
            dd = max(4, round(fs * 0.14))
            dx = x + widths[0] / 2
            d.ellipse([dx - dd / 2, y + asc - dd * 1.9, dx + dd / 2, y + asc - dd * 0.9], fill=BURGUNDY + (255,))
        x += widths[i] + track
    return img.resize((size, size), Image.LANCZOS)


def splash_preview(splash: Image.Image):
    out_dir = os.path.join(ROOT, "docs", "store", "release")
    os.makedirs(out_dir, exist_ok=True)
    W, H = 1290, 2796
    screen = Image.new("RGB", (W, H), BG)
    # app.json imageWidth 200 (pt) at @3x = 600 px
    sp = splash.resize((600, 600), Image.LANCZOS)
    screen.paste(sp, ((W - 600) // 2, (H - 600) // 2), sp)
    screen.thumbnail((645, 1398))
    screen.save(os.path.join(out_dir, "splash-preview.jpg"), quality=88)


def main():
    adaptive_foreground()
    magnifier(1024, 66 / 108 / 1.414).save(os.path.join(ICON, "adaptive-monochrome.png"), optimize=True)
    splash = wordmark_image(1024)
    splash.save(os.path.join(ICON, "splash.png"), optimize=True)
    splash_preview(splash)
    print("icons and splash written")


if __name__ == "__main__":
    main()
