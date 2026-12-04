# W32-S: contact sheet of docs/screens/w32/S/*.png (from scripts/w32/shots.ts) → sheet.jpg; the PNGs can then go.
#   python scripts/w32/sheet.py [--keep]
import os
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'screens', 'w32', 'S')
ORDER = ['dossier-web', 'dossier-guest', 'dossier-sealed', 'settings-sealed', 'settings-signout', 'hq-prompt', 'choice']
W = 260
font = ImageFont.load_default()
rows = []
for lang in ('en', 'tr'):
    tiles = []
    for name in ORDER:
        p = os.path.join(ROOT, f'{name}-{lang}.png')
        if not os.path.exists(p):
            continue
        im = Image.open(p).convert('RGB')
        im = im.resize((W, int(im.height * W / im.width)))
        t = Image.new('RGB', (W, im.height + 18), (24, 24, 24))
        ImageDraw.Draw(t).text((4, 3), f'{name} ({lang})', fill=(240, 220, 160), font=font)
        t.paste(im, (0, 18))
        tiles.append(t)
    if tiles:
        rows.append(tiles)
if not rows:
    sys.exit('no screenshots')
cols = max(len(r) for r in rows)
th = max(t.height for r in rows for t in r)
sheet = Image.new('RGB', (cols * (W + 8) + 8, len(rows) * (th + 8) + 8), (12, 12, 12))
for y, r in enumerate(rows):
    for x, t in enumerate(r):
        sheet.paste(t, (8 + x * (W + 8), 8 + y * (th + 8)))
sheet.save(os.path.join(ROOT, 'sheet.jpg'), quality=82)
print('sheet.jpg', sheet.size)
if '--keep' not in sys.argv:
    for f in os.listdir(ROOT):
        if f.endswith('.png'):
            os.remove(os.path.join(ROOT, f))
