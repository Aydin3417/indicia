"""Store-listing kit, step 2: compose the raw captures into store screenshots.

    python scripts/store/compose.py            # every shot, EN + TR + DE
    python scripts/store/compose.py --lang tr  # one language

Reads   docs/store/raw/<lang>/<shot>.png   (430x932 @3x captures from scripts/store/capture.ts)
Writes  docs/store/shots/<lang>/ios-67/<nn>-<shot>.jpg   1290x2796  (App Store, iPhone 6.7")
        docs/store/shots/<lang>/play/<nn>-<shot>.jpg     1080x1920  (Google Play phone)
        docs/store/shots/<lang>/_sheet.jpg               contact sheet for review

Only Pillow. Fonts and textures come from the app itself (Newsreader from node_modules, IBM Plex Mono from
assets/fonts, the dark desk paper and the title key art from assets/art), so the shots match the game's identity.
Headlines live in HEADLINES below: 2-5 words, noir, TR written in Turkish (not translated).
"""
from __future__ import annotations

import argparse
import os
import random
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW = os.path.join(ROOT, "docs", "store", "raw")
OUT = os.path.join(ROOT, "docs", "store", "shots")
NEWS = os.path.join(ROOT, "node_modules", "@expo-google-fonts", "newsreader")
F_SERIF = os.path.join(NEWS, "600SemiBold", "Newsreader_600SemiBold.ttf")
F_ITALIC = os.path.join(NEWS, "500Medium_Italic", "Newsreader_500Medium_Italic.ttf")
F_MONO = os.path.join(ROOT, "assets", "fonts", "IBMPlexMono_500Medium.ttf")
TEX_DESK = os.path.join(ROOT, "assets", "art", "textures", "desk.webp")
KEY_TITLE = os.path.join(ROOT, "assets", "art", "key", "title.webp")

# the app's tokens (src/theme/tokens.ts)
BG = (17, 19, 21)
TEXT = (232, 229, 222)
DIM = (165, 167, 165)
BRASS = (184, 154, 98)
BURGUNDY = (198, 110, 115)
STAMP = (140, 47, 51)

# SPOILER RULE: no shot may name a culprit, show a confession or a verdict, or state a motive or an act tied to a
# person. scripts/store/capture.ts enforces it on the captured screen text (its spoiler guard fails the shot); the
# headlines here must follow it too (CHECK_HEADLINES below refuses the words that would give a case away).
#
# order = store order. The first two sell the fantasy; the rest prove the depth.
# `hl` is the headline; words wrapped in *stars* are set in brass. `sub` is one quiet mono line under it.
SHOTS = ["lie", "scene", "board", "deduction", "finale", "shelf"]
HEADLINES = {
    "en": {
        "lie":       {"hl": "Every lie\nleaves a *mark.*",   "sub": "Catch them out mid-interrogation"},
        "scene":     {"hl": "Search\nthe *dark.*",           "sub": "Torch, UV lamp, powder, camera"},
        "board":     {"hl": "Pull every\n*thread.*",         "sub": "Your case board builds itself as you work"},
        "deduction": {"hl": "No hunches.\nOnly *proof.*",    "sub": "File deductions. The case stamps them true"},
        "finale":    {"hl": "Name the\n*killer.*",          "sub": "Accuse one. Prove it, round by round"},
        "shelf":     {"hl": "Nine cases.\n*One truth* each.", "sub": "Three free to the end. Six in Plus"},
        "dossier":   {"hl": "Earn your\n*badge.*",           "sub": "Ranks, stars and commendations"},
    },
    "tr": {
        "lie":       {"hl": "Yalanı\n*yüzüne* vur.",         "sub": "Sorgunun ortasında açığını yakala"},
        "scene":     {"hl": "Karanlıkta\n*iz* sür.",         "sub": "Fener, UV lambası, toz, fotoğraf"},
        "board":     {"hl": "Bütün ipler\n*sende.*",         "sub": "Pano, sen çalıştıkça kendini kurar"},
        "deduction": {"hl": "Tahmin yok,\n*kanıt* var.",     "sub": "Çıkarımını dosyala, dava mühürlesin"},
        "finale":    {"hl": "Katili\n*sen* söyle.",          "sub": "Birini suçla, tur tur kanıtla"},
        "shelf":     {"hl": "Dokuz dava,\n*tek* gerçek.",     "sub": "Üçü baştan sona ücretsiz, altısı Plus'ta"},
        "dossier":   {"hl": "Rütbeni\n*kazan.*",             "sub": "Rütbe, yıldız ve nişanlar"},
    },
    # W34-P: German (Sie, VOICE_GUIDE §8). W35: every Plus case is German now, so DE has the full set, shelf included
    "de": {
        "lie":       {"hl": "Jede Lüge\nhinterlässt *Spuren.*", "sub": "Überführen Sie Lügner mitten im Verhör"},
        "scene":     {"hl": "Suchen Sie\nim *Dunkeln.*",      "sub": "Taschenlampe, UV-Lampe, Pulver, Kamera"},
        "board":     {"hl": "Ziehen Sie\njeden *Faden.*",     "sub": "Die Tafel wächst, während Sie ermitteln"},
        "deduction": {"hl": "Kein Bauchgefühl.\nNur *Beweise.*", "sub": "Der Fall bestätigt, was Sie ablegen"},
        "finale":    {"hl": "Nennen Sie\nden *Täter.*",       "sub": "Klagen Sie an. Beweisen Sie es, Runde für Runde"},
        "shelf":     {"hl": "Neun Fälle,\nje *eine* Wahrheit.", "sub": "Drei kostenlos bis zum Ende, sechs in Plus"},
        "dossier":   {"hl": "Steigen Sie\nim *Dienstgrad.*",  "sub": "Dienstgrade, Sterne und Belobigungen"},
    },
}


# gamma lift per shot (<1 brightens): the torch scene is a dark room by design and reads black as a thumbnail
LIFT = {"scene": 0.72}

# words a headline or sub-line must never carry: a culprit's or victim's name would give a case away
# (every case's culprit and victim, all nine cases; whole words, so "ada" does not catch "adada")
CHECK_HEADLINES = [
    "clara", "kessler", "miriam", "jonas", "leo", "thomas",          # 1 The Kessler Workshop
    "ada", "hendrik", "saar",                                         # 0 First Watch (tutorial)
    "oskar", "agnes", "vos",                                          # 3 Ash and Glaze
    "maren", "elin", "sundby",                                        # 4 The Voicemail
    "simon", "ekdahl", "vera", "lindahl",                             # 5 Nothing Was Stolen
    "viggo", "tor", "brenna",                                         # 6 First Snow
    "jorunn", "rakel", "hovde",                                       # 7 Night Passage
    "gunnar", "fjell", "halvor", "tangen",                            # 8 Return to Sender
    "lise", "aamodt", "torbjørn", "torbjorn",                         # 9 The Last Request
    "confess", "confession", "itiraf", "motive", "sebep", "culprit", "suçlu",
    "geständnis", "motiv", "schuldige", "schuldiger",
]


def check_headlines():
    import re
    texts = [(f"{lang}/{shot}", h["hl"] + " " + h["sub"]) for lang, shots in HEADLINES.items() for shot, h in shots.items()]
    texts += [(f"{lang}/feature", line) for lang, line in FEATURE.items()] + [(f"{lang}/feature-sub", line) for lang, line in FEATURE_SUB.items()]
    for where, raw in texts:
        text = raw.replace("*", "").lower()
        bad = [w for w in CHECK_HEADLINES if re.search(r"(?<![a-zçğıöşü])" + re.escape(w) + r"(?![a-zçğıöşü])", text)]
        if bad:
            raise SystemExit(f"spoiler rule: {where} headline mentions {bad}")


# the Play feature graphic (1024x500): key art, wordmark, one line
FEATURE = {"en": "Every lie leaves a *mark.*", "tr": "Yalanı *yüzüne* vur.", "de": "Jede Lüge hinterlässt *Spuren.*"}
# one quiet mono line under it: what the game is, in numbers that the catalogue backs (3 free + 6 Plus)
FEATURE_SUB = {"en": "9 cases · 3 free to the end", "tr": "9 dava · 3'ü baştan sona ücretsiz", "de": "9 Fälle · 3 bis zum Ende kostenlos"}


def feature_graphic(lang: str) -> Image.Image:
    W, H = 1024, 500
    img = Image.new("RGB", (W, H), BG)
    art = Image.open(KEY_TITLE).convert("RGB")
    # the lane and the torch beam (lower part of the portrait key art) on the right
    k = W * 0.62 / art.width
    art = art.resize((int(art.width * k), int(art.height * k)), Image.LANCZOS)
    top = min(art.height - H, int(art.height * 0.70) - H // 2)
    art = art.crop((0, top, art.width, top + H))
    x0 = W - art.width
    mask = Image.new("L", art.size, 255)
    md = ImageDraw.Draw(mask)
    fade = int(art.width * 0.45)
    for x in range(fade):
        md.line([(x, 0), (x, H)], fill=int(255 * (x / fade) ** 1.4))
    tex = backdrop(W, H, seed=11, key_art=False)
    img.paste(tex, (0, 0))
    img.paste(art, (x0, 0), mask)
    d = ImageDraw.Draw(img)
    cx = int(W * 0.29)
    wordmark(d, cx, 120, 64)
    y = headline(d, FEATURE[lang], cx, 222, 46, int(W * 0.50))
    rule(d, cx, y + 18, 44)
    f = font(F_MONO, 17)
    sub = caps(FEATURE_SUB[lang], lang)
    d.text((cx - d.textlength(sub, font=f) / 2, y + 46), sub, font=f, fill=DIM)
    return img


def caps(text: str, lang: str) -> str:
    """upper case by the language's rules: Turkish i → İ and ı → I (str.upper() would turn "ücretsiz" into ÜCRETSIZ)"""
    if lang == "tr":
        text = text.replace("i", "İ").replace("ı", "I")
    return text.upper()


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def backdrop(w: int, h: int, seed: int, key_art: bool) -> Image.Image:
    """dark desk paper + a warm lamp pool at the top + vignette; shot 1 also gets the title key art, faded"""
    tex = Image.open(TEX_DESK).convert("RGB")
    s = max(w, h) / tex.width * 1.15
    tex = tex.resize((int(tex.width * s), int(tex.height * s)), Image.LANCZOS)
    rnd = random.Random(seed)
    ox, oy = rnd.randint(0, tex.width - w), rnd.randint(0, tex.height - h)
    img = tex.crop((ox, oy, ox + w, oy + h))
    img = Image.blend(Image.new("RGB", (w, h), BG), img, 0.85)
    if key_art:
        art = Image.open(KEY_TITLE).convert("RGB")
        k = w / art.width
        art = art.resize((w, int(art.height * k)), Image.LANCZOS)
        mask = Image.new("L", art.size, 0)
        md = ImageDraw.Draw(mask)
        for y in range(art.height):  # strongest in the middle band, gone at both ends
            t = y / art.height
            a = max(0.0, min(1.0, (t - 0.05) / 0.3)) * max(0.0, min(1.0, (0.85 - t) / 0.3))
            md.line([(0, y), (w, y)], fill=int(110 * a))
        img.paste(art, (0, 0), mask)
    # lamp pool
    glow = Image.new("L", (w, h), 0)
    gd = ImageDraw.Draw(glow)
    gd.ellipse([int(-0.2 * w), int(-0.35 * h), int(1.2 * w), int(0.32 * h)], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(w * 0.12))
    img = Image.composite(Image.new("RGB", (w, h), (120, 96, 58)), img, glow)
    # vignette
    vig = Image.new("L", (w, h), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse([int(-0.25 * w), int(-0.1 * h), int(1.25 * w), int(1.1 * h)], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(w * 0.15))
    img = Image.composite(img, Image.new("RGB", (w, h), (6, 7, 8)), vig)
    return img


def wordmark(draw: ImageDraw.ImageDraw, cx: int, y: int, size: int):
    """INDICIA as in src/components/Wordmark.tsx: Newsreader 600 caps, 0.22em tracking, burgundy dot over the first I"""
    f = font(F_SERIF, size)
    track = size * 0.22
    widths = [draw.textlength(ch, font=f) for ch in "INDICIA"]
    total = sum(widths) + track * 6
    x = cx - total / 2
    asc = f.getbbox("I")[1]
    for i, ch in enumerate("INDICIA"):
        draw.text((x, y), ch, font=f, fill=TEXT)
        if i == 0:
            d = max(4, round(size * 0.14))
            dx = x + widths[0] / 2
            draw.ellipse([dx - d / 2, y + asc - d * 1.9, dx + d / 2, y + asc - d * 0.9], fill=BURGUNDY)
        x += widths[i] + track


def headline(draw: ImageDraw.ImageDraw, text: str, cx: int, y: int, size: int, max_w: int) -> int:
    """centred serif headline; *word* in brass. Shrinks to fit max_w. Returns the y under it."""
    while True:
        f = font(F_SERIF, size)
        lines = text.split("\n")
        widest = max(draw.textlength(l.replace("*", ""), font=f) for l in lines)
        if widest <= max_w or size < 40:
            break
        size -= 4
    lh = int(size * 1.08)
    for line in lines:
        parts = line.split("*")
        x = cx - draw.textlength(line.replace("*", ""), font=f) / 2
        for i, part in enumerate(parts):
            draw.text((x, y), part, font=f, fill=BRASS if i % 2 else TEXT)
            x += draw.textlength(part, font=f)
        y += lh
    return y


def rule(draw: ImageDraw.ImageDraw, cx: int, y: int, half: int, color=BRASS):
    draw.line([(cx - half, y), (cx + half, y)], fill=color, width=3)
    draw.ellipse([cx - 7, y - 7, cx + 7, y + 7], fill=BG, outline=color, width=3)


def phone(shot: Image.Image, width: int) -> tuple[Image.Image, Image.Image]:
    """the capture inside a slim dark bezel with a brass hairline; returns (rgba, shadow-mask)"""
    k = width / shot.width
    inner = shot.convert("RGB").resize((width, int(shot.height * k)), Image.LANCZOS)
    pad = max(10, width // 45)
    r_in = int(width * 0.085)
    W, H = inner.width + pad * 2, inner.height + pad * 2
    body = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    bd = ImageDraw.Draw(body)
    bd.rounded_rectangle([0, 0, W - 1, H - 1], radius=r_in + pad, fill=(12, 13, 14, 255), outline=(120, 100, 66, 255), width=3)
    m = Image.new("L", inner.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, inner.width - 1, inner.height - 1], radius=r_in, fill=255)
    body.paste(inner, (pad, pad), m)
    shadow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(shadow).rounded_rectangle([0, 0, W - 1, H - 1], radius=r_in + pad, fill=255)
    return body, shadow


def compose(lang: str, shot: str, idx: int, W: int, H: int, layout: dict, total: int = len(SHOTS)) -> Image.Image:
    raw = Image.open(os.path.join(RAW, lang, f"{shot}.png")).convert("RGB")
    if shot in LIFT:  # a curves lift so a dark room still reads at thumbnail size (tone only, nothing added)
        g = LIFT[shot]
        raw = raw.point([int(255 * (i / 255) ** g) for i in range(256)] * 3)
    img = backdrop(W, H, seed=idx * 7 + 3, key_art=(idx == 0))
    d = ImageDraw.Draw(img)
    cx = W // 2
    y = layout["top"]
    if idx == 0:
        wordmark(d, cx, y, layout["mark"])
        y += int(layout["mark"] * 1.6)
    else:
        f = font(F_MONO, layout["eyebrow"])
        eb = f"{idx + 1:02d} / {total:02d}"
        d.text((cx - d.textlength(eb, font=f) / 2, y), eb, font=f, fill=DIM)
        y += int(layout["eyebrow"] * 2.2)
    h = HEADLINES[lang][shot]
    y = headline(d, h["hl"], cx, y, layout["hl"], int(W * 0.88))
    y += int(layout["hl"] * 0.18)
    rule(d, cx, y + 8, int(W * 0.07))
    y += int(layout["hl"] * 0.38)
    f = font(F_MONO, layout["sub"])
    sub = caps(h["sub"], lang)
    d.text((cx - d.textlength(sub, font=f) / 2, y), sub, font=f, fill=DIM)
    y += int(layout["sub"] * 2.4)

    # the phone: as wide as the layout allows, top under the copy, bottom allowed to run off the canvas
    pw = layout["phone_w"]
    body, shadow = phone(raw, pw)
    px, py = cx - body.width // 2, max(y, layout["phone_top"])
    sh = Image.new("L", (W, H), 0)
    sh.paste(shadow, (px, py + 30))
    sh = sh.filter(ImageFilter.GaussianBlur(40))
    img = Image.composite(Image.new("RGB", (W, H), (0, 0, 0)), img, sh.point(lambda v: int(v * 0.75)))
    img.paste(body, (px, py), body)
    return img


LAYOUTS = {
    # App Store 6.7": 1290x2796
    "ios-67": dict(size=(1290, 2796), top=150, mark=74, eyebrow=34, hl=150, sub=34, phone_w=1010, phone_top=760),
    # Google Play phone: 1080x1920 (9:16)
    "play": dict(size=(1080, 1920), top=90, mark=52, eyebrow=26, hl=104, sub=25, phone_w=700, phone_top=520),
}


def sheet(paths: list[str], dest: str):
    thumbs = [Image.open(p).convert("RGB") for p in paths]
    th = 900
    thumbs = [t.resize((int(t.width * th / t.height), th), Image.LANCZOS) for t in thumbs]
    W = sum(t.width for t in thumbs) + 20 * (len(thumbs) + 1)
    out = Image.new("RGB", (W, th + 40), (40, 40, 40))
    x = 20
    for t in thumbs:
        out.paste(t, (x, 20))
        x += t.width + 20
    out.save(dest, quality=85)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=["en", "tr", "de"])
    a = ap.parse_args()
    check_headlines()
    for lang in [a.lang] if a.lang else ["en", "tr", "de"]:
        made = []
        fg = feature_graphic(lang)
        os.makedirs(os.path.join(OUT, lang, "play"), exist_ok=True)
        fp = os.path.join(OUT, lang, "play", "feature-1024x500.jpg")
        fg.save(fp, quality=92, optimize=True, subsampling=0)
        print(f"  ok {os.path.relpath(fp, ROOT)}  1024x500")
        for kind, L in LAYOUTS.items():
            d = os.path.join(OUT, lang, kind)
            os.makedirs(d, exist_ok=True)
            # numbered (file name and "02 / 03" eyebrow) by the shots this language has, so a language with fewer
            # captures still reads 01, 02, 03 in order
            present = [x for x in SHOTS if os.path.exists(os.path.join(RAW, lang, f"{x}.png"))]
            for x in SHOTS:
                if x not in present:
                    print(f"  skip {lang}/{x}: no capture, skipped")
            for i, shot in enumerate(present):
                img = compose(lang, shot, i, *L["size"], L, total=len(present))
                # JPEG (both stores take it; RGB, no alpha) keeps the kit small enough to live in git
                p = os.path.join(d, f"{i + 1:02d}-{shot}.jpg")
                img.save(p, quality=92, optimize=True, progressive=True, subsampling=0)
                if kind == "ios-67":
                    made.append(p)
                print(f"  ok {os.path.relpath(p, ROOT)}  {img.size[0]}x{img.size[1]}")
        if made:
            sheet(made, os.path.join(OUT, lang, "_sheet.jpg"))


if __name__ == "__main__":
    main()
