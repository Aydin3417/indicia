# W34-D2: contact sheet of the German check of the three translated Plus cases (scripts/w34/d2-shots.ts)
#   python scripts/w34/d2-sheet.py <dir with the PNGs>  ->  docs/screens/w34/d2/sheet-<case>.jpg
import os
import sys
from PIL import Image, ImageDraw, ImageFont

SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'screens', 'w34', 'd2')
os.makedirs(OUT, exist_ok=True)
ORDER = ['case', 'briefing', 'desk', 'scene', 'notebook', 'people', 'interview', 'deductions', 'deduction-open',
         'finale', 'verdict']
W = 250
font = ImageFont.load_default()

for case in ('skarvoy', 'reperbanen', 'kaigata'):
    names = [f'{case}-{n}-de.png' for n in ORDER if os.path.exists(os.path.join(SRC, f'{case}-{n}-de.png'))]
    if not names:
        continue
    tiles = []
    for name in names:
        im = Image.open(os.path.join(SRC, name)).convert('RGB')
        im = im.resize((W, int(im.height * W / im.width)))
        t = Image.new('RGB', (W, im.height + 16), (24, 24, 24))
        ImageDraw.Draw(t).text((4, 2), name[:-4], fill=(240, 220, 160), font=font)
        t.paste(im, (0, 16))
        tiles.append(t)
    cols = 6
    rows = (len(tiles) + cols - 1) // cols
    th = max(t.height for t in tiles)
    sheet = Image.new('RGB', (cols * (W + 8) + 8, rows * (th + 8) + 8), (12, 12, 12))
    for i, t in enumerate(tiles):
        sheet.paste(t, (8 + (i % cols) * (W + 8), 8 + (i // cols) * (th + 8)))
    p = os.path.join(OUT, f'sheet-{case}.jpg')
    sheet.save(p, quality=78)
    print(p, sheet.size)
