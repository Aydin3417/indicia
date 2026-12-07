# W33-L: contact sheet of the German layout check (scripts/w33/l-shots.ts) -> docs/screens/w33/l/sheet-*.jpg
#   python scripts/w33/l-sheet.py <dir with the PNGs>
import os
import sys
from PIL import Image, ImageDraw, ImageFont

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'screens', 'w33', 'l')
os.makedirs(OUT, exist_ok=True)
ORDER = ['hq', 'cases', 'cases-plus', 'case-plus', 'briefing-plus', 'desk', 'interview', 'deductions', 'deduction-open',
         'finale', 'verdict', 'paywall', 'settings', 'daily', 'dossier']
W = 250
font = ImageFont.load_default()


def tile(name):
    im = Image.open(os.path.join(SRC, name)).convert('RGB')
    im = im.resize((W, int(im.height * W / im.width)))
    t = Image.new('RGB', (W, im.height + 16), (24, 24, 24))
    ImageDraw.Draw(t).text((4, 2), name[:-4], fill=(240, 220, 160), font=font)
    t.paste(im, (0, 16))
    return t


files = sorted(os.listdir(SRC), key=lambda f: (ORDER.index(f.rsplit('-', 1)[0]) if f.rsplit('-', 1)[0] in ORDER else 99, f))
de = [f for f in files if f.endswith('-de.png')]
other = [f for f in files if f.endswith('.png') and not f.endswith('-de.png')]
for label, group in (('de', de), ('compare', other)):
    if not group:
        continue
    tiles = [tile(f) for f in group]
    cols = 6
    rows = (len(tiles) + cols - 1) // cols
    th = max(t.height for t in tiles)
    sheet = Image.new('RGB', (cols * (W + 8) + 8, rows * (th + 8) + 8), (12, 12, 12))
    for i, t in enumerate(tiles):
        sheet.paste(t, (8 + (i % cols) * (W + 8), 8 + (i // cols) * (th + 8)))
    p = os.path.join(OUT, f'sheet-{label}.jpg')
    sheet.save(p, quality=80)
    print(p, sheet.size)
