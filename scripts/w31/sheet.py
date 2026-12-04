# W31-D: contact sheets of docs/screens/w31/d/{before,after}/*.png (from scripts/w31/d.ts) → one JPG per group.
# Debrief sheets: per case, one row per language: the before screens, then the after screens. Proof and room: before
# and after side by side. The PNGs are removed afterwards unless --keep.
#   python scripts/w31/sheet.py [--keep]
import os
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'docs', 'screens', 'w31', 'd')
W = 250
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
    sheet.save(os.path.join(ROOT, f'sheet-{name}.jpg'), quality=78)
    print(f'sheet-{name}.jpg', sheet.size)


def shots(tag, prefix, lang):
    d = os.path.join(ROOT, tag)
    if not os.path.isdir(d):
        return []
    return sorted(f for f in os.listdir(d) if f.startswith(prefix + '-') and f.endswith(f'-{lang}.png'))


for case in ('kessler', 'reperbanen', 'firstwatch', 'nordbad', 'skarvoy', 'fennick', 'voicemail', 'meteorite'):
    rows = []
    for lang in ('en', 'tr'):
        r = []
        for tag in ('before', 'after'):
            r += [tile(os.path.join(ROOT, tag, f), f'{tag} {f[:-4]}') for f in shots(tag, case, lang)]
        rows.append(r)
    save(rows, f'debrief-{case}')

for name in ('proof', 'room'):
    rows = []
    for lang in ('en', 'tr'):
        rows.append([tile(os.path.join(ROOT, tag, f'{name}-{lang}.png'), f'{tag} {name} ({lang})') for tag in ('before', 'after') if os.path.exists(os.path.join(ROOT, tag, f'{name}-{lang}.png'))])
    save(rows, name)

if '--keep' not in sys.argv:
    for tag in ('before', 'after'):
        d = os.path.join(ROOT, tag)
        if os.path.isdir(d):
            for f in os.listdir(d):
                if f.endswith('.png'):
                    os.remove(os.path.join(d, f))
            if not os.listdir(d):
                os.rmdir(d)
