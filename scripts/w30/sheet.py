# W30-G: contact sheets of docs/screens/w30/g/{before,after}/*.png (from scripts/w30/g.ts) → one JPG per group.
# Each row is one screen in one language: before on the left, after on the right. The Kessler walk (k-*) is its own
# sheet, after only. The PNGs are removed afterwards unless --keep.
#   python scripts/w30/sheet.py [--keep]
import os
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'screens', 'w30', 'g')
W = 250
GROUPS = {
    '1-interview': ['interview-teach', 'interview-picker', 'interview-picker-2'],
    '2-star': ['star-deductions', 'star-map'],
    '3-map': ['map-tutorial', 'map-kessler'],
    '4-finale': ['finale-prosecutor', 'finale-charge', 'verdict-2', 'verdict-3', 'verdict-medals-open'],
    '7-board': ['board', 'board-list', 'board-list-2'],
}
font = ImageFont.load_default()


def tile(path, label):
    im = Image.open(path).convert('RGB')
    im = im.resize((W, int(im.height * W / im.width)))
    t = Image.new('RGB', (W, im.height + 18), (24, 24, 24))
    ImageDraw.Draw(t).text((4, 3), label, fill=(240, 220, 160), font=font)
    t.paste(im, (0, 18))
    return t


def save(rows, name):
    rows = [r for r in rows if r]
    if not rows:
        return
    cols = max(len(r) for r in rows)
    th = max(t.height for r in rows for t in r)
    sheet = Image.new('RGB', (cols * (W + 8) + 8, len(rows) * (th + 8) + 8), (12, 12, 12))
    for y, r in enumerate(rows):
        for x, t in enumerate(r):
            sheet.paste(t, (8 + x * (W + 8), 8 + y * (th + 8)))
    sheet.save(os.path.join(ROOT, f'sheet-{name}.jpg'), quality=80)
    print(f'sheet-{name}.jpg', sheet.size)


for gname, shots in GROUPS.items():
    # one row per language: before, after pairs side by side
    rows = []
    for lang in ('en', 'tr'):
        r = []
        for shot in shots:
            for tag in ('before', 'after'):
                p = os.path.join(ROOT, tag, f'{shot}-{lang}.png')
                if os.path.exists(p):
                    r.append(tile(p, f'{tag} {shot} ({lang})'))
        rows.append(r)
    save(rows, gname)

walk = sorted(f for f in os.listdir(os.path.join(ROOT, 'after')) if f.startswith('k-')) if os.path.isdir(os.path.join(ROOT, 'after')) else []
if walk:
    per = 8
    rows = [[tile(os.path.join(ROOT, 'after', f), f[:-4]) for f in walk[i:i + per]] for i in range(0, len(walk), per)]
    save(rows, '8-kessler-tr')

if '--keep' not in sys.argv:
    for tag in ('before', 'after'):
        d = os.path.join(ROOT, tag)
        if os.path.isdir(d):
            for f in os.listdir(d):
                if f.endswith('.png'):
                    os.remove(os.path.join(d, f))
            if not os.listdir(d):
                os.rmdir(d)
