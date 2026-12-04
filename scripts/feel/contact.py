"""W28-S contact sheet: the transitions between places, before (a cut / fade) and after (the object travels).

    python scripts/feel/contact.py

Reads docs/screens/w28/s/{before,after}/<flow>-<i>.jpg and <flow>.json (frame times, from scripts/feel/capture.ts) and
writes docs/screens/w28/s/contact-sheet.jpg: per flow two rows (before, after), each the tap frame, the frames nearest
to WANT ms after the tap, and the settled frame.
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2] / "docs" / "screens" / "w28" / "s"
FLOWS = [("cover", "Case files → case page"), ("face", "People → interview portrait"), ("evidence", "Evidence bag → document reader")]
WANT = [80, 160, 260, 380]
W = 220  # thumb width (frames are 750 × 1624)
PAD = 14


def font(size: int):
    for name in ("arial.ttf", "DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()


def pick(tag: str, flow: str):
    d = ROOT / tag
    meta = json.loads((d / f"{flow}.json").read_text(encoding="utf-8"))
    times = meta["frames"]
    slow = meta.get("slow", 1)  # after: flights slowed for the capture; labels give real time
    out = [(0, d / f"{flow}-0.jpg", "tap")]
    used = set()
    for w in WANT:
        # the route push itself takes ~500 ms in the dev web build before anything moves
        i = min(range(len(times)), key=lambda k: abs(times[k] - (520 + w * slow)))
        if i in used or i == len(times) - 1:
            continue
        used.add(i)
        cap = f"+{times[i]} ms" if slow == 1 else f"+{times[i]} ms ({slow}x slow)"
        out.append((times[i], d / f"{flow}-{i + 1}.jpg", cap))
    out.append((times[-1], d / f"{flow}-{len(times)}.jpg", "settled"))
    return out


def main() -> None:
    rows = []
    for flow, title in FLOWS:
        for tag in ("before", "after"):
            if not (ROOT / tag / f"{flow}.json").exists():
                print(f"missing {tag}/{flow}", file=sys.stderr)
                continue
            rows.append((f"{title} — {tag}", pick(tag, flow)))
    cols = max(len(r[1]) for r in rows)
    th = None
    thumbs = []
    for label, frames in rows:
        ims = []
        for _, p, cap in frames:
            im = Image.open(p).convert("RGB")
            h = round(im.height * W / im.width)
            th = h
            ims.append((im.resize((W, h), Image.LANCZOS), cap))
        thumbs.append((label, ims))
    head = 34
    sheet = Image.new("RGB", (PAD + cols * (W + PAD), PAD + len(thumbs) * (th + head + 26 + PAD)), (24, 22, 20))
    d = ImageDraw.Draw(sheet)
    f1, f2 = font(18), font(14)
    y = PAD
    for label, ims in thumbs:
        d.text((PAD, y + 6), label, fill=(232, 222, 200), font=f1)
        y += head
        for i, (im, cap) in enumerate(ims):
            x = PAD + i * (W + PAD)
            sheet.paste(im, (x, y))
            d.text((x, y + th + 5), cap, fill=(190, 180, 160), font=f2)
        y += th + 26 + PAD
    out = ROOT / "contact-sheet.jpg"
    sheet.save(out, quality=86)
    print(out)


if __name__ == "__main__":
    main()
