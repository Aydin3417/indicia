"""Indicia's musical identity (W23-A): one short noir motif, synthesised. No samples, no downloads.

    python scripts/sound/build-music.py

Output: WAV masters assets/audio/master/music/<cue>.wav, mono 32 kHz 16-bit, levelled to -24 LUFS (BS.1770, `ear`).
scripts/sound/encode.py makes the shipped AAC files. Cues are one-shots (no loop): music in Indicia is an event, not
a bed, and it never plays under an interview or a dialogue (src/sound/engine.ts, music channel).

The motif — D minor, about 66 BPM: D4 F4 E4 · A3 (a question that falls to the dominant), then D4 F4 A4 · G#4 (the
chromatic step that sounds like something is wrong in the room). How it ends tells the story:
  theme               HQ idle: low piano + cello drone + soft brass pad, Dm(add9) → Bbmaj7 → A7sus → Dm (≈ 26 s)
  night               the night report: the motif an octave up, quieter, no resolution — the pad stops on Bb (≈ 15 s)
  verdict_resolved    confession / charged: the G# resolves up to A and the last chord is D MAJOR (Picardy third)
  verdict_unresolved  weak / wrongful / thrown out: the G# never resolves; the cello slides down a semitone under an
                      E half-diminished chord and the pad is left hanging (≈ 13 s)

Instruments (all additive):
  piano  stiff-string partials (inharmonicity B = 4e-4), two detuned strings per note, per-partial two-stage decay
         (prompt + aftersound), a felt-hammer thump; velocity brightens the tone
  cello  bowed saw spectrum through three body formants, delayed vibrato, slow bow attack, a breath of bow noise
  pad    a soft brass section: three detuned voices whose brightness follows their own swell (horns open as they
         get louder), low-passed
  room   one synthetic 2.8 s hall over everything
"""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import butter, fftconvolve, sosfilt
from ear import loudness as ear_loudness

sys.stdout.reconfigure(encoding="utf-8")

OUT = Path(__file__).resolve().parents[2] / "assets" / "audio" / "master" / "music"
SR = 32000
TARGET_LUFS = -24.0
BEAT = 60 / 66


def hz(note: str) -> float:
    names = {"C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7,
             "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11}
    p, o = note[:-1], int(note[-1])
    midi = 12 * (o + 1) + names[p]
    return 440.0 * 2 ** ((midi - 69) / 12)


def lp(x, f, order=2):
    return sosfilt(butter(order, f, "lowpass", fs=SR, output="sos"), x)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, hi], "bandpass", fs=SR, output="sos"), x)


# ── instruments ─────────────────────────────────────────────────────────────

def piano(f, dur, vel=0.7, rng=None):
    rng = rng or np.random.default_rng(0)
    tail = 2.2
    n = int((dur + tail) * SR)
    t = np.arange(n) / SR
    y = np.zeros(n)
    B = 4e-4
    t60 = float(np.clip(9.0 * (220 / f) ** 0.55, 1.5, 12.0))  # low notes ring longer
    for k in range(1, 15):
        fk = k * f * np.sqrt(1 + B * k * k)
        if fk > SR / 2 - 500:
            break
        amp = (1 / k ** 1.15) * np.exp(-(k - 1) * (1.05 - vel) * 0.55)
        tk = t60 / (1 + 0.45 * (k - 1))
        dec = 0.65 * np.exp(-6.9 * t / (tk * 0.18)) + 0.35 * np.exp(-6.9 * t / tk)  # prompt + aftersound
        for det in (-0.35, 0.35):  # two strings, a fraction of a cent apart: the slow beating of a real unison
            y += 0.5 * amp * dec * np.sin(2 * np.pi * fk * (1 + det / 1731) * t + rng.random() * 0.2)
    # damper: the note is released at `dur`
    rel = np.ones(n)
    r0 = int(dur * SR)
    rel[r0:] = np.exp(-(t[r0:] - dur) / 0.22)
    y *= rel
    # attack ramp (3 ms) and the felt hammer
    a = int(0.003 * SR)
    y[:a] *= np.linspace(0, 1, a)
    m = int(0.04 * SR)
    thump = lp(rng.standard_normal(m), 900) * np.exp(-np.arange(m) / SR / 0.008) * 0.12 * vel
    y[:m] += thump
    return y * vel


def cello(f, dur, rng, slide_to=None):
    n = int((dur + 1.2) * SR)
    t = np.arange(n) / SR
    fr = np.full(n, f)
    if slide_to:
        s0 = int(dur * 0.55 * SR)
        fr[s0:] = f * (slide_to / f) ** np.clip((t[s0:] - t[s0]) / (dur * 0.35), 0, 1)
    vib = 1 + 0.0028 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - 0.7) / 0.8, 0, 1)
    ph = 2 * np.pi * np.cumsum(fr * vib) / SR
    y = np.zeros(n)
    for k in range(1, 22):
        fk = k * f
        if fk > 6000:
            break
        form = (np.exp(-((fk - 300) / 300) ** 2) * 0.7 + np.exp(-((fk - 700) / 400) ** 2) * 0.6
                + np.exp(-((fk - 1600) / 800) ** 2) * 0.3 + 0.25)
        y += (1 / k) * form * np.sin(k * ph)
    bow = bp(rng.standard_normal(n), 1200, 4000) * 0.015
    env = np.clip(t / 0.9, 0, 1) ** 1.5 * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.45))
    return (y + bow) * env


def pad(notes, dur, rng, level=1.0):
    n = int((dur + 2.0) * SR)
    t = np.arange(n) / SR
    swell = np.clip(t / 1.6, 0, 1) ** 2 * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.9))
    y = np.zeros(n)
    for note in notes:
        f = hz(note)
        for det in (-4, 0, 4):
            fd = f * 2 ** (det / 1200)
            ph = 2 * np.pi * fd * t + rng.random() * 6.28
            for k in range(1, 11):
                if k * fd > 5000:
                    break
                bright = np.exp(-(k - 1) / (0.8 + 3.2 * swell))  # horns open up as they swell
                y += bright * np.sin(k * ph) / k
    return lp(y * swell, 2600) * level / max(1, len(notes))


def hall(rng, rt60=2.8):
    n = int(rt60 * 1.2 * SR)
    t = np.arange(n) / SR
    ir = lp(rng.standard_normal(n), 3500) * np.exp(-6.9 * t / rt60)
    ir = np.concatenate([np.zeros(int(0.02 * SR)), ir])
    return ir / np.sqrt(np.sum(ir ** 2))


# ── score ───────────────────────────────────────────────────────────────────

class Score:
    def __init__(self, length, seed):
        self.rng = np.random.default_rng(seed)
        self.n = int(length * SR)
        self.piano = np.zeros(self.n)
        self.strings = np.zeros(self.n)
        self.brass = np.zeros(self.n)

    def _add(self, buf, sig, t):
        i = int(t * SR)
        j = min(self.n, i + len(sig))
        if i < self.n:
            buf[i:j] += sig[: j - i]

    def p(self, note, beat, beats, vel=0.65):
        self._add(self.piano, piano(hz(note), beats * BEAT, vel, self.rng), beat * BEAT)

    def c(self, note, beat, beats, slide_to=None, lvl=1.0):
        self._add(self.strings, lvl * cello(hz(note), beats * BEAT, self.rng, hz(slide_to) if slide_to else None), beat * BEAT)

    def b(self, notes, beat, beats, lvl=1.0):
        self._add(self.brass, pad(notes, beats * BEAT, self.rng, lvl), beat * BEAT)

    def render(self, mix=(1.0, 0.24, 0.24), wet=0.34):
        dry = mix[0] * self.piano / max(1e-9, np.std(self.piano)) if self.piano.any() else 0
        dry = dry + (mix[1] * self.strings / max(1e-9, np.std(self.strings)) if self.strings.any() else 0)
        dry = dry + (mix[2] * self.brass / max(1e-9, np.std(self.brass)) if self.brass.any() else 0)
        y = (1 - wet) * dry + wet * fftconvolve(dry, hall(self.rng))[: self.n]
        # a 1.5 s fade at the end so the last ring never stops on a cut
        f = int(1.5 * SR)
        y[-f:] *= np.cos(np.linspace(0, np.pi / 2, f)) ** 2
        y[: int(0.004 * SR)] *= np.linspace(0, 1, int(0.004 * SR))
        return y


MOTIF_A = [("D4", 0, 1), ("F4", 1, 1), ("E4", 2, 2), ("A3", 4, 2.5)]


def theme():
    s = Score(27.0, 23)
    s.c("D2", 0, 22)
    s.b(["D3", "A3", "F4", "E4"], 1.5, 7.5, 0.9)
    s.b(["Bb2", "F3", "A3", "D4"], 9, 5)
    s.b(["A2", "E3", "G3", "D4"], 14, 4)
    s.b(["D3", "A3", "F4"], 18, 6, 0.8)
    o = 2
    for note, b, d in MOTIF_A:
        s.p(note, o + b, d, 0.62)
    o = 9
    for note, b, d in [("D4", 0, 1), ("F4", 1, 1), ("A4", 2, 1), ("G#4", 3, 3)]:
        s.p(note, o + b, d, 0.66)
    s.p("Bb2", 9, 4, 0.45)
    s.p("A2", 14, 4, 0.45)
    for note, b, d in [("F4", 15, 1), ("E4", 16, 1), ("D4", 17, 5)]:
        s.p(note, b, d, 0.58)
    s.p("D3", 17, 5, 0.42)
    return s.render()


def night():
    s = Score(15.5, 31)
    s.b(["D3", "A3", "F4"], 0, 6, 0.7)
    s.b(["Bb2", "F3", "D4"], 6.5, 6, 0.7)
    for note, b, d in [("D5", 1, 1), ("F5", 2, 1), ("E5", 3, 2), ("A4", 5, 3)]:
        s.p(note, b, d, 0.5)
    for note, b, d in [("D5", 8, 1), ("F5", 9, 1), ("G#4", 10, 4)]:
        s.p(note, b, d, 0.48)
    s.p("Bb2", 6.5, 5, 0.35)
    return s.render(mix=(1.0, 0.0, 0.35), wet=0.45)


def verdict_resolved():
    s = Score(13.5, 41)
    s.c("D2", 0, 10)
    s.b(["Bb2", "F3", "D4"], 0.5, 3.5, 0.8)
    s.b(["A2", "E3", "C#4", "G3"], 4, 2.5)
    s.b(["D3", "A3", "F#4", "D4"], 6.5, 4.5, 1.1)
    for note, b, d in MOTIF_A[:3]:
        s.p(note, b, d, 0.62)
    for note, b, d in [("A3", 4, 1), ("C#4", 5, 1), ("D4", 6.5, 1), ("F#4", 7.5, 1), ("A4", 8.5, 3)]:
        s.p(note, b, d, 0.66)
    s.p("D3", 6.5, 5, 0.5)
    return s.render(mix=(1.0, 0.3, 0.36))


def verdict_unresolved():
    s = Score(13.5, 53)
    s.c("D2", 0, 10, slide_to="C#2")
    s.b(["D3", "A3", "F4"], 0.5, 3.5, 0.8)
    s.b(["E3", "Bb3", "D4", "G3"], 4.5, 6.5, 0.9)  # E half-diminished: the question left open
    for note, b, d in MOTIF_A:
        s.p(note, b, d, 0.6)
    for note, b, d in [("D4", 6.5, 1), ("F4", 7.5, 1), ("G#4", 8.5, 3.5)]:
        s.p(note, b, d, 0.58)
    s.p("E3", 4.5, 4, 0.4)
    return s.render(mix=(1.0, 0.36, 0.3))


CUES = {"theme": theme, "night": night, "verdict_resolved": verdict_resolved, "verdict_unresolved": verdict_unresolved}


def lufs(x):
    return float(ear_loudness.loudness_lufs(x.reshape(-1, 1), SR)["integrated_lufs"])


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, build in CUES.items():
        x = build()
        x = x - np.mean(x)
        x = x * 10 ** ((TARGET_LUFS - lufs(x)) / 20)
        tp = float(ear_loudness.true_peak_dbtp(x.reshape(-1, 1), SR))
        if tp > -3.0:
            raise SystemExit(f"{name}: true peak {tp:.1f} dBTP too hot")
        sf.write(str(OUT / f"{name}.wav"), x.astype(np.float32), SR, subtype="PCM_16")
        print(f"{name:20s} {len(x) / SR:5.1f} s  {lufs(x):6.1f} LUFS  {tp:6.1f} dBTP", flush=True)


if __name__ == "__main__":
    main()
