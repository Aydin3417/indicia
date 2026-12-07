"""Procedural location beds for Hallstedt at night (W23-A). No recordings, no downloads: numpy/scipy synthesis only.

    python scripts/sound/build-beds.py                 # build every bed
    python scripts/sound/build-beds.py --only coast    # one (comma list)

Output: WAV masters assets/audio/master/rooms/<bed>.wav, mono 22.05 kHz 16-bit, levelled to TARGET_LUFS (BS.1770,
`ear`'s own loudness code). scripts/sound/encode.py turns them into the shipped AAC loops and checks the seams.

Each bed is rendered LENGTH + XFADE seconds long (plus a warm-up the filters eat) and the tail is equal-power
crossfaded into the head (`loop`), so the last sample runs straight on into the first. Every discrete event (a slap,
a gull, a drip) is kept out of the seam zone: never in the first XFADE + 0.4 s nor the last 0.6 s of the loop.

Beds (location → bed lives in src/sound/catalog.ts, LOCATION_ROOM):
  harbour  quay at night: low swell rolling, soft slaps against the stones, a hull creaking, a buoy bell far out
  snow     the bathhouse pier in first snow: hushed wind, a snow hiss, the sea muffled under it, a pier board settling
  coast    Skarvøy headland: wind round the lighthouse (two whistles), surf below the cliff, gulls, migrants' "tsee"
  museum   a big stone hall after closing: air handling, a 3.5 s reverb, the building ticking and a far door
  radio    Hallstedt Radio at night: AM static with fading, crackle, a drifting heterodyne, 50 Hz mains in the desk
  cottage  the keeper's cottage / station house: wind outside the walls, a stove ticking, a window rattle, a radio
           murmuring two rooms away
  rain     a city interior at night: rain on the glass, a gutter dripping, a car hissing past on wet tarmac
  ward     the long-stay ward at night: ventilation, a fluorescent tube, a far monitor and one soft call chime
  pulse    W37-B, not a place: the interview's tension layer at composure "breaking" (src/sound/engine.ts setTension).
           A slow, muffled heartbeat (lub-dub, 66.7 bpm) over a faint blood-rush hush. Built exactly periodic (no
           crossfade), so it loops on the beat; no beat sits within 0.3 s of the seam. Not percussive UI: it is a bed,
           felt more than heard, played well under the room tone's own level (catalog PULSE_GAIN).
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt
from ear import loudness as ear_loudness

sys.stdout.reconfigure(encoding="utf-8")

OUT = Path(__file__).resolve().parents[2] / "assets" / "audio" / "master" / "rooms"
SR = 22050
TARGET_LUFS = -30.0  # every bed (and the four recorded rooms) sits here in the file; src/sound sets the heard level
XFADE = 1.5
LAYER_CEIL_DB = -14.0
WARM = 1.0


# ── building blocks ─────────────────────────────────────────────────────────

def sos(kind: str, hz, order: int = 2):
    return butter(order, hz, kind, fs=SR, output="sos")


def filt(x, kind, hz, order=2):
    return sosfilt(sos(kind, hz, order), x)


def white(rng, n):
    return rng.standard_normal(n)


def pink(rng, n):
    """1/f noise by spectral shaping."""
    f = np.fft.rfft(rng.standard_normal(n))
    k = np.arange(len(f)); k[0] = 1
    y = np.fft.irfft(f / np.sqrt(k), n)
    return y / np.std(y)


def brown(rng, n):
    y = np.cumsum(rng.standard_normal(n))
    y = filt(y, "highpass", 15, 2)
    return y / np.std(y)


def smooth_rand(rng, n, hz, lo=0.0, hi=1.0):
    """A slow random control signal (band-limited noise below `hz`) scaled into lo..hi."""
    m = max(4, int(n / SR * hz * 2) + 4)
    pts = rng.random(m)
    xs = np.linspace(0, n, m)
    y = np.interp(np.arange(n), xs, pts)
    y = filt(y, "lowpass", max(hz, 0.05), 2)
    y = (y - y.min()) / max(1e-9, y.max() - y.min())
    return lo + (hi - lo) * y


def env_ad(n, a, d):
    """Attack (s) / exponential decay (time constant s) envelope of n samples."""
    t = np.arange(n) / SR
    e = np.exp(-np.maximum(0, t - a) / d)
    na = max(1, int(a * SR))
    e[:na] = np.linspace(0, 1, na) if na < n else np.linspace(0, 1, n)[:na]
    return e


def place(buf, sig, t):
    i = int(t * SR)
    j = min(len(buf), i + len(sig))
    if i < len(buf):
        buf[i:j] += sig[: j - i]


def reverb_ir(rng, rt60, bright=0.35, pre=0.012):
    """A synthetic room: decaying noise, a bright early part and a darker late tail."""
    n = int(rt60 * 1.2 * SR)
    t = np.arange(n) / SR
    e = np.exp(-6.9 * t / rt60)
    a = white(rng, n) * e
    dark = filt(a, "lowpass", 1800, 2)
    mix = bright * a * np.exp(-t / 0.25) + dark
    ir = np.concatenate([np.zeros(int(pre * SR)), mix])
    return ir / np.sqrt(np.sum(ir ** 2))


def verb(x, ir, wet=0.6):
    y = fftconvolve(x, ir)[: len(x)]
    return (1 - wet) * x + wet * y


def resonant(x, hz, q):
    """Band-pass with centre `hz` and quality q (narrow resonance)."""
    lo, hi = hz / (1 + 0.5 / q), hz * (1 + 0.5 / q)
    return filt(x, "bandpass", [lo, min(hi, SR / 2 - 50)], 2)


def sweep_bp(x, centre, width_oct, step=1024):
    """A band-pass whose centre follows the control signal `centre` (Hz per sample), block-wise with overlap-add."""
    y = np.zeros(len(x))
    win = np.hanning(2 * step)
    for s in range(0, len(x) - 2 * step, step):
        c = float(np.mean(centre[s:s + 2 * step]))
        lo, hi = c / 2 ** (width_oct / 2), min(c * 2 ** (width_oct / 2), SR / 2 - 100)
        seg = x[max(0, s - 2048): s + 2 * step]
        f = sosfilt(sos("bandpass", [lo, hi], 2), seg)[-2 * step:]
        y[s:s + 2 * step] += f * win
    return y


def tone(f, dur, rng=None, harm=((1, 1.0),), decay=None, attack=0.005):
    """Sum of partials (ratio, amp) on a (possibly time-varying) frequency `f` (scalar or array)."""
    n = int(dur * SR)
    fr = np.full(n, f, float) if np.isscalar(f) else np.asarray(f, float)[:n]
    ph = 2 * np.pi * np.cumsum(fr) / SR
    y = sum(a * np.sin(r * ph) for r, a in harm)
    e = env_ad(n, attack, decay) if decay else np.ones(n)
    return y * e


def seam_safe_times(rng, count, length, gap=2.0):
    """`count` event times inside the loop's safe zone, at least `gap` s apart."""
    lo, hi = XFADE + 0.4, length - 0.6 - 2.5  # 2.5 s: the longest event tail must end before the seam zone
    out = []
    tries = 0
    while len(out) < count and tries < 5000:
        tries += 1
        t = lo + rng.random() * (hi - lo)
        if all(abs(t - o) >= gap for o in out):
            out.append(t)
    return sorted(out)


def loop(x, length):
    """Equal-power crossfade of the tail (past `length`) into the head."""
    n, f = int(length * SR), int(XFADE * SR)
    out = x[:n].copy()
    t = np.linspace(0, np.pi / 2, f)
    out[:f] = x[:f] * np.sin(t) + x[n:n + f] * np.cos(t)
    return out


def lufs(x):
    return float(ear_loudness.loudness_lufs(x.reshape(-1, 1), SR)["integrated_lufs"])


def level(x, target):
    x = x - x.mean()
    return x * 10 ** ((target - lufs(x)) / 20)


def mixdown(length, layers):
    """`layers`: list of (signal of length+XFADE+WARM samples, LUFS for that layer). Warm-up trimmed, looped."""
    n = int((length + XFADE) * SR)
    w = int(WARM * SR)
    acc = np.zeros(n)
    for sig, l in layers:
        s = sig[w:w + n]
        y = level(s, l) if l is not None else s
        c = 10 ** (LAYER_CEIL_DB / 20)  # sparse layers (clicks, drops) would peak hot once levelled: soft-limit them
        acc += c * np.tanh(y / c)
    return loop(acc, length)


def N(length):
    return int((length + XFADE + WARM) * SR)


def ev_times(rng, count, length, gap=2.0):
    """Safe event times, shifted by the warm-up (layers are rendered with WARM seconds in front)."""
    return [t + WARM for t in seam_safe_times(rng, count, length, gap)]


# ── beds ────────────────────────────────────────────────────────────────────

def harbour(rng):
    L = 40.0
    n = N(L)
    # the swell: dark rolling water, a wave every 6–9 s
    swell_env = np.zeros(n)
    t = WARM - 3.0
    crests = []
    while t < n / SR + 3:
        crests.append(t)
        t += 6.0 + rng.random() * 3.0
    tt = np.arange(n) / SR
    for c in crests:
        swell_env += np.exp(-0.5 * ((tt - c) / 1.6) ** 2)
    swell_env = 0.35 + swell_env
    water = filt(brown(rng, n), "lowpass", 380, 2) * swell_env
    wash = filt(pink(rng, n), "bandpass", [250, 1600], 2) * (0.2 + swell_env ** 2)
    # soft slaps against the quay stones, after each crest (only those in the safe zone)
    safe_lo, safe_hi = WARM + XFADE + 0.4, WARM + L - 3.0
    slaps = np.zeros(n)
    for c in crests:
        for k in range(rng.integers(1, 3)):
            ts = c + 0.8 + k * (0.25 + rng.random() * 0.3)
            if not (safe_lo < ts < safe_hi):
                continue
            m = int(0.5 * SR)
            b = filt(white(rng, m), "bandpass", [350, 2200], 2) * env_ad(m, 0.012, 0.11)
            gl = np.zeros(m)  # a little gurgle after the slap
            for _ in range(4):
                d = int(0.03 * SR)
                f0 = 500 + rng.random() * 700
                g = tone(np.linspace(f0, f0 * 1.6, d), d / SR, decay=0.01)
                place(gl, g * 0.25, 0.05 + rng.random() * 0.3)
            place(slaps, (b + gl) * (0.6 + 0.4 * rng.random()), ts)
    # a hull or a mooring line creaking, twice
    creak = np.zeros(n)
    for ts in ev_times(rng, 2, L, gap=12):
        d = 0.7 + rng.random() * 0.5
        m = int(d * SR)
        f0 = np.linspace(38 + rng.random() * 10, 55 + rng.random() * 15, m)
        pulses = (np.sin(2 * np.pi * np.cumsum(f0) / SR) > 0.96).astype(float)
        c = resonant(pulses, 620 + rng.random() * 200, 4) + 0.5 * resonant(pulses, 1250, 5)
        c *= np.sin(np.linspace(0, np.pi, m)) ** 1.5
        place(creak, c, ts)
    # a buoy bell far out on the water: inharmonic partials, rolling with the swell, reverberated
    bell = np.zeros(n)
    ir = reverb_ir(rng, 2.8, bright=0.1)
    for ts in ev_times(rng, 3, L, gap=8):
        b = tone(410, 3.0, harm=((1, 1), (2.01, 0.5), (2.74, 0.35), (5.41, 0.15), (8.93, 0.06)), decay=0.9, attack=0.003)
        place(bell, b, ts)
    bell = verb(filt(bell, "lowpass", 1600, 2), ir, 0.8)
    town = filt(pink(rng, n), "lowpass", 600, 2)  # the town behind, a hush
    return mixdown(L, [(water, -33), (wash, -40), (slaps, -42), (creak, -49), (bell, -47), (town, -46)]), L


def snow(rng):
    L = 44.0
    n = N(L)
    gust = smooth_rand(rng, n, 0.12, 0.25, 1.0) ** 1.6
    centre = 380 + 420 * smooth_rand(rng, n, 0.08)
    wind = sweep_bp(pink(rng, n), centre, 1.2) * gust
    whistle = resonant(white(rng, n), 880, 18) * smooth_rand(rng, n, 0.15, 0.0, 1.0) ** 3 * gust
    # snow on snow: a very soft, fine hiss, a little granular
    grains = white(rng, n) * (rng.random(n) < 0.02) * 1.0
    hiss = filt(filt(white(rng, n) * 0.3 + grains, "highpass", 2500, 2), "lowpass", 7000, 2)
    sea = filt(brown(rng, n), "lowpass", 220, 2) * (0.5 + 0.5 * np.sin(2 * np.pi * np.arange(n) / SR / 9.0) ** 2)
    # a pier board settling under the cold, once or twice
    board = np.zeros(n)
    for ts in ev_times(rng, 2, L, gap=14):
        m = int(0.35 * SR)
        k = resonant(white(rng, m) * env_ad(m, 0.002, 0.03), 240 + rng.random() * 80, 6)
        place(board, k, ts)
    board = verb(board, reverb_ir(rng, 0.9, 0.2), 0.4)
    return mixdown(L, [(wind, -32), (whistle, -45), (hiss, -42), (sea, -38), (board, -48)]), L


def gull(rng, f_hi):
    """One gull call: 2–4 falling 'kyow' notes, nasal (harmonics through a formant)."""
    notes = rng.integers(2, 5)
    out = np.zeros(int(1.6 * SR))
    t = 0.0
    for _ in range(notes):
        d = 0.18 + rng.random() * 0.1
        m = int(d * SR)
        up = int(0.035 * SR)
        f = np.concatenate([np.linspace(f_hi * 0.7, f_hi, up), np.linspace(f_hi, f_hi * 0.62, m - up)])
        note = tone(f, d, harm=((1, 1), (2, 0.7), (3, 0.45), (4, 0.25), (5, 0.12)))
        note *= np.sin(np.linspace(0, np.pi, m)) ** 0.6
        place(out, note, t)
        t += d + 0.05 + rng.random() * 0.08
    return filt(out, "bandpass", [700, 4200], 2)


def coast(rng):
    L = 46.0
    n = N(L)
    gust = smooth_rand(rng, n, 0.15, 0.3, 1.0) ** 1.4
    wind = sweep_bp(pink(rng, n), 300 + 700 * smooth_rand(rng, n, 0.1), 1.4) * gust
    w1 = resonant(white(rng, n), 620, 22) * smooth_rand(rng, n, 0.2) ** 3 * gust
    w2 = resonant(white(rng, n), 1040, 26) * smooth_rand(rng, n, 0.17) ** 3 * gust
    # surf below the cliff: a break every 8–11 s, a long wash after it
    surf = np.zeros(n)
    t = WARM - 4.0
    tt = np.arange(n) / SR
    while t < n / SR + 4:
        rise = np.clip((tt - t) / 0.6, 0, 1)
        fall = np.exp(-np.maximum(0, tt - t - 0.6) / 2.2)
        surf += rise * fall * (0.7 + 0.3 * rng.random())
        t += 8.0 + rng.random() * 3.0
    surf = filt(pink(rng, n), "lowpass", 1500, 2) * (0.15 + surf)
    birds = np.zeros(n)
    for ts in ev_times(rng, 3, L, gap=8):
        place(birds, gull(rng, 1300 + rng.random() * 400), ts)
    # night migrants overhead: thin falling 'tsee' calls
    for ts in ev_times(rng, 4, L, gap=5):
        d = 0.14
        m = int(d * SR)
        c = tone(np.linspace(5600, 4700, m), d) * np.sin(np.linspace(0, np.pi, m)) ** 2
        place(birds, c * 0.5, ts)
    birds = verb(birds, reverb_ir(rng, 1.6, 0.1), 0.45)
    return mixdown(L, [(wind, -32), (w1, -44), (w2, -46), (surf, -35), (birds, -42)]), L


def museum(rng):
    L = 42.0
    n = N(L)
    air = filt(brown(rng, n), "lowpass", 140, 2)
    hiss = filt(pink(rng, n), "bandpass", [400, 3500], 2) * (0.9 + 0.1 * smooth_rand(rng, n, 0.1))
    hum = tone(100, n / SR, harm=((1, 1), (2, 0.4), (3, 0.15)))
    ir = reverb_ir(rng, 3.6, bright=0.15, pre=0.03)
    events = np.zeros(n)
    times = ev_times(rng, 4, L, gap=7)
    kinds = ["tick", "door", "tick", "steps"]
    for ts, k in zip(times, kinds):
        if k == "tick":  # the building ticking as it cools: a dry snap
            m = int(0.08 * SR)
            s = resonant(white(rng, m) * env_ad(m, 0.001, 0.008), 1800 + rng.random() * 1200, 3)
            place(events, s * 0.7, ts)
        elif k == "door":  # a heavy door closing far off, two floors away
            m = int(0.6 * SR)
            s = filt(white(rng, m), "lowpass", 260, 2) * env_ad(m, 0.004, 0.09)
            s += 0.3 * resonant(white(rng, m) * env_ad(m, 0.002, 0.03), 900, 4)
            place(events, s, ts)
        else:  # a guard's two steps, far down the hall
            for j in range(2):
                m = int(0.12 * SR)
                s = filt(white(rng, m) * env_ad(m, 0.002, 0.02), "bandpass", [300, 2500], 2)
                place(events, s * 0.6, ts + j * 0.62)
    events = verb(events, ir, 0.85)
    return mixdown(L, [(air, -36), (hiss, -36), (hum, -52), (events, -44)]), L


def radio(rng):
    L = 38.0
    n = N(L)
    fade = smooth_rand(rng, n, 0.25, 0.35, 1.0)  # QSB: the band fading in and out
    static = filt(filt(white(rng, n), "highpass", 250, 2), "lowpass", 3200, 3) * fade
    clicks = np.zeros(n)
    k = rng.random(n) < (40 / SR)
    clicks[k] = rng.standard_normal(k.sum()) * rng.lognormal(0, 0.8, k.sum())
    crackle = filt(clicks, "bandpass", [600, 4000], 2) * fade
    het = tone(820 + 140 * smooth_rand(rng, n, 0.05), n / SR) * smooth_rand(rng, n, 0.07, 0.0, 1.0) ** 2
    mains = tone(50, n / SR, harm=((2, 1.0), (3, 0.5), (4, 0.3), (6, 0.15)))
    room = filt(pink(rng, n), "lowpass", 900, 2)
    return mixdown(L, [(static, -34), (crackle, -42), (het, -50), (mains, -48), (room, -40)]), L


def cottage(rng):
    L = 42.0
    n = N(L)
    gust = smooth_rand(rng, n, 0.12, 0.25, 1.0) ** 1.5
    wind = filt(sweep_bp(pink(rng, n), 180 + 280 * smooth_rand(rng, n, 0.1), 1.3), "lowpass", 700, 2) * gust
    moan = resonant(white(rng, n), 310, 14) * smooth_rand(rng, n, 0.12) ** 3 * gust
    # the stove: small ticks and pops, irregular, a few per second
    stove = np.zeros(n)
    rate = smooth_rand(rng, n, 0.2, 0.5, 3.0)
    hits = rng.random(n) < rate / SR
    for i in np.flatnonzero(hits):
        if WARM + 0.2 < i / SR < WARM + L + XFADE:
            m = int(0.04 * SR)
            s = resonant(white(rng, m) * env_ad(m, 0.0005, 0.004 + rng.random() * 0.006), 1500 + rng.random() * 2500, 2)
            place(stove, s * (0.3 + rng.random()), i / SR)
    stove = filt(stove, "lowpass", 5000, 2)
    # a window rattling in a gust
    rattle = np.zeros(n)
    for ts in ev_times(rng, 2, L, gap=12):
        for j in range(rng.integers(3, 7)):
            m = int(0.03 * SR)
            s = resonant(white(rng, m) * env_ad(m, 0.0005, 0.005), 2100, 5)
            place(rattle, s, ts + j * (0.05 + rng.random() * 0.05))
    # a radio two rooms away: band-limited static with a murmur of a voice-like formant movement
    far = filt(white(rng, n), "bandpass", [400, 1800], 2) * smooth_rand(rng, n, 0.3, 0.3, 1.0)
    far = filt(far, "lowpass", 1200, 2)
    return mixdown(L, [(wind, -33), (moan, -46), (stove, -41), (rattle, -50), (far, -47)]), L


def rain(rng):
    L = 40.0
    n = N(L)
    # rain on the glass: a dense patter of tiny drops plus the steady hush, muffled by the window
    drops = np.zeros(n)
    k = rng.random(n) < (260 / SR)
    drops[k] = rng.standard_normal(k.sum()) * (0.3 + rng.random(k.sum()))
    patter = filt(filt(drops, "bandpass", [900, 6000], 2), "lowpass", 4500, 2)
    hush = filt(pink(rng, n), "bandpass", [300, 3000], 2) * (0.85 + 0.15 * smooth_rand(rng, n, 0.1))
    # the gutter dripping outside: irregular plinks
    drip = np.zeros(n)
    t = WARM + XFADE + 0.5
    while t < WARM + L - 1.0:
        d = 0.07
        f0 = 1300 + rng.random() * 500
        p = tone(np.linspace(f0 * 1.25, f0, int(d * SR)), d, decay=0.018, attack=0.001)
        place(drip, p * (0.4 + 0.6 * rng.random()), t)
        t += 0.9 + rng.random() * 1.9
    drip = verb(filt(drip, "lowpass", 2500, 2), reverb_ir(rng, 0.6, 0.3), 0.35)
    # one car hissing past on the wet street below
    car = np.zeros(n)
    for ts in ev_times(rng, 1, L, gap=10):
        m = int(5.0 * SR)
        e = np.exp(-0.5 * ((np.arange(m) / SR - 2.5) / 0.9) ** 2)
        place(car, filt(pink(rng, m), "bandpass", [200, 2400], 2) * e, ts - 1.0)
    room = filt(brown(rng, n), "lowpass", 120, 2)
    return mixdown(L, [(patter, -36), (hush, -34), (drip, -44), (car, -42), (room, -42)]), L


def ward(rng):
    L = 40.0
    n = N(L)
    vent = filt(pink(rng, n), "lowpass", 1100, 2)
    tube = tone(100, n / SR, harm=((1, 1), (2, 0.6), (3, 0.3), (5, 0.12)))
    buzz = filt(tone(100, n / SR, harm=tuple((k, 1 / k) for k in range(1, 30))), "bandpass", [1500, 4000], 2)
    ir = reverb_ir(rng, 1.4, 0.2, pre=0.02)
    # a monitor down the corridor: a soft high beep about once a second, through two doors
    mon = np.zeros(n)
    t = WARM + XFADE + 0.6
    period = 1.04
    while t < WARM + L - 0.8:
        b = tone(960, 0.09, attack=0.004) * np.hanning(int(0.09 * SR))
        place(mon, b, t)
        t += period
    mon = verb(filt(mon, "lowpass", 1400, 2), ir, 0.7) * smooth_rand(rng, n, 0.06, 0.4, 1.0)
    chime = np.zeros(n)
    for ts in ev_times(rng, 1, L, gap=10):
        place(chime, tone(659, 0.8, harm=((1, 1), (2.0, 0.2)), decay=0.25), ts)
        place(chime, tone(523, 1.4, harm=((1, 1), (2.0, 0.2)), decay=0.4), ts + 0.45)
    chime = verb(chime, ir, 0.7)
    return mixdown(L, [(vent, -33), (tube, -48), (buzz, -54), (mon, -49), (chime, -47)]), L


def circular_hp(x, hz):
    f = np.fft.rfftfreq(len(x), 1 / SR)
    g = 1 / np.sqrt(1 + (hz / np.maximum(f, 1e-3)) ** 8)  # 4th-order Butterworth magnitude, zero phase
    return np.fft.irfft(np.fft.rfft(x) * g, len(x))


def pulse(rng):
    """W37-B: the heartbeat under a breaking suspect. Exactly periodic: 16 beats of PERIOD s, no seam crossfade."""
    period, beats = 0.9, 16
    L = period * beats
    n = int(round(L * SR))
    tt = np.arange(n) / SR

    def thump(f0, f1, dur, tau, amp):
        m = int(dur * SR)
        t = np.arange(m) / SR
        f = f1 + (f0 - f1) * np.exp(-t / 0.05)  # a quick downward glide: the chest wall settling
        ph = 2 * np.pi * np.cumsum(f) / SR
        # the fundamental (~55 Hz) is felt on headphones; the 2nd and 3rd partials carry it on a phone speaker
        body = np.sin(ph) + 0.85 * np.sin(2 * ph) + 0.4 * np.sin(3 * ph)
        e = env_ad(m, 0.008, tau)
        thud = filt(white(rng, m), "lowpass", 220, 2) * env_ad(m, 0.004, 0.025) * 0.35
        return amp * (body * e + thud)

    x = np.zeros(n)
    lub_at, dub_after = 0.32, 0.25
    for k in range(beats):
        a = 1.0 + 0.08 * (rng.random() - 0.5)
        place(x, thump(68, 52, 0.6, 0.085, a), lub_at + k * period)
        place(x, thump(80, 60, 0.5, 0.065, 0.62 * a), lub_at + k * period + dub_after)
    x = filt(x, "lowpass", 320, 2)
    # the hush the beat sits in (circular so the loop stays seamless): dark noise, breathing very slowly with the loop
    hush = np.fft.irfft(np.fft.rfft(brown(rng, n)) * (np.fft.rfftfreq(n, 1 / SR) < 260), n)
    hush = hush / np.std(hush) * (1 + 0.15 * np.sin(2 * np.pi * tt / L))
    x = x / np.sqrt(np.mean(x ** 2)) + 0.22 * hush
    return x, L


BEDS = {"harbour": harbour, "snow": snow, "coast": coast, "museum": museum, "radio": radio, "cottage": cottage,
        "rain": rain, "ward": ward, "pulse": pulse}
# beds built exactly periodic: no rotation to a zero crossing (it would move the beat towards the seam)
NO_ROLL = {"pulse"}
SEEDS = {name: 2300 + i for i, name in enumerate(BEDS)}


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    only = sys.argv[sys.argv.index("--only") + 1].split(",") if "--only" in sys.argv else None
    for name, build in BEDS.items():
        if only and name not in only:
            continue
        x, length = build(np.random.default_rng(SEEDS[name]))
        # below 80 Hz a phone reproduces nothing; the rumble would only eat headroom (the recorded rooms do the same).
        # The loop is filtered circularly (FFT), so the seam stays seamless.
        x = circular_hp(x, 80)
        x = level(x, TARGET_LUFS)
        # start on a zero crossing (rotating a seamless loop keeps it seamless; the first play out of silence then has
        # no step)
        h = SR // 2
        cross = np.flatnonzero(np.sign(x[:h]) != np.sign(x[1:h + 1]))
        i = int(cross[np.argmin(np.abs(x[cross]))]) + 1 if len(cross) else 0
        if name not in NO_ROLL:
            x = np.roll(x, -i)
        peak = float(np.max(np.abs(x)))
        if peak > 0.7:
            raise SystemExit(f"{name}: peak {20 * np.log10(peak):.1f} dBFS too hot for a bed")
        sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_16")
        print(f"{name:8s} {length:5.1f} s  {lufs(x):6.1f} LUFS  peak {20 * np.log10(peak):6.1f} dBFS", flush=True)


if __name__ == "__main__":
    main()
