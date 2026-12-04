# W28-X: before/after contact sheet from docs/screens/w28/X/{before,after}.
#   python scripts/w28/sheet.py
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'screens', 'w28', 'X')
PAIRS = [
    ('cases-en', 'Case files: state stamp moved to the tab (it inked over the tagline)'),
    ('dossier-3-en', 'Dossier: closed cases as grey-board files, replay pull on paper'),
    ('dossier-4-en', 'Dossier: ranks and pens as a typed roster'),
    ('dossier-5-en', 'Dossier: plan slip, name card, paper buttons'),
    ('dossier-empty-2-tr', 'Dossier (new, TR): empty drawer slip, sealed medals no longer cut'),
    ('finale-confirm-en', 'Charge: "Be sure" as the prosecutor\'s notice'),
    ('coop-desk-en', 'Co-op: TeamPanel as a duty board'),
    ('coop-room-en', 'Co-op room: name card on paper'),
    ('credits-2-en', 'Credits: recordings and type specimen on paper'),
    ('deductions-2-en', 'Deduction book: "layers.," / "23:02.." fixed'),
    ('dossier-4-tr', 'TR: roster and pens'),
    ('finale-confirm-tr', 'TR: Emin ol'),
]
W = 300
font = ImageFont.load_default()
tiles = []
for name, cap in PAIRS:
    b, a = (os.path.join(ROOT, d, name + '.png') for d in ('before', 'after'))
    if not (os.path.exists(b) and os.path.exists(a)):
        continue
    ims = [Image.open(p).convert('RGB') for p in (b, a)]
    ims = [im.resize((W, int(im.height * W / im.width))) for im in ims]
    h = max(im.height for im in ims)
    t = Image.new('RGB', (W * 2 + 12, h + 34), (24, 24, 24))
    d = ImageDraw.Draw(t)
    d.text((4, 4), cap, fill=(240, 220, 160), font=font)
    d.text((4, 18), 'before', fill=(180, 180, 180), font=font)
    d.text((W + 16, 18), 'after', fill=(180, 180, 180), font=font)
    t.paste(ims[0], (0, 32)); t.paste(ims[1], (W + 12, 32))
    tiles.append(t)
cols = 3
rows = (len(tiles) + cols - 1) // cols
tw, th = max(t.width for t in tiles), max(t.height for t in tiles)
sheet = Image.new('RGB', (cols * (tw + 16) + 16, rows * (th + 16) + 16), (12, 12, 12))
for i, t in enumerate(tiles):
    sheet.paste(t, (16 + (i % cols) * (tw + 16), 16 + (i // cols) * (th + 16)))
out = os.path.join(ROOT, 'contact-sheet.jpg')
sheet.save(out, quality=82)
print(out, sheet.size)
