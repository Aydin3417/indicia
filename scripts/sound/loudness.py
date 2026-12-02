"""Mix discipline (W23-A): measure every sound the app ships and hold each family to its target.

    python scripts/sound/loudness.py               # table: master and shipped (decoded .m4a) LUFS + true peak
    python scripts/sound/loudness.py --md          # the same as markdown (docs/handoff/W23-A.md)
    python scripts/sound/loudness.py --normalise   # rescale the WAV masters to target, then re-run encode.py

Loudness is BS.1770-4 integrated (gated) and true peak is 4× oversampled, both with `ear`'s own code
(ear.loudness), the same numbers encode.py verifies against.

Targets (in the file; the player's gains sit on top, src/sound/catalog.ts):
  rooms  -30.0 LUFS ± 0.5   every location bed, recorded or synthesised
  music  -24.0 LUFS ± 0.5   the motif cues
  sfx    unchanged (their tiers -26…-15 are designed, docs/handoff/L.md) unless a file would clip: true peak must
         stay ≤ -1.0 dBTP, else the master is pulled down to -1.5 dBTP
--normalise only touches files outside their tolerance, so running it twice changes nothing.
"""
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from ear import loudness as ear_loudness

sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[2] / "assets" / "audio"
TARGET = {"rooms": -30.0, "music": -24.0}
TOL = 0.5
TP_MAX = -1.0


def measure(x: np.ndarray, sr: int) -> tuple[float, float]:
    m = x.reshape(-1, 1)
    return float(ear_loudness.loudness_lufs(m, sr)["integrated_lufs"]), float(ear_loudness.true_peak_dbtp(m, sr))


def decode(path: Path, sr: int) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ac", "1",
                          "-ar", str(sr), "-"], capture_output=True, check=True, stdin=subprocess.DEVNULL).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float64)


def normalise() -> bool:
    changed = False
    for kind in ("rooms", "music", "sfx"):
        for f in sorted((ROOT / "master" / kind).glob("*.wav")):
            x, sr = sf.read(str(f), dtype="float64")
            l, tp = measure(x, sr)
            if kind in TARGET and abs(l - TARGET[kind]) > TOL / 5:
                g = TARGET[kind] - l
            elif tp > TP_MAX:
                g = -1.5 - tp
            else:
                continue
            y = x * 10 ** (g / 20)
            if np.max(np.abs(y)) >= 0.99:
                raise SystemExit(f"{kind}/{f.stem}: {g:+.1f} dB would clip")
            info = sf.info(str(f))
            sf.write(str(f), y, sr, subtype=info.subtype)
            print(f"{kind}/{f.stem}: {l:.1f} LUFS → {measure(y, sr)[0]:.1f} ({g:+.2f} dB)")
            changed = True
    return changed


def table(md: bool) -> bool:
    ok = True
    rows = []
    for kind in ("rooms", "music", "sfx"):
        for f in sorted((ROOT / "master" / kind).glob("*.wav")):
            x, sr = sf.read(str(f), dtype="float64")
            out = ROOT / kind / f"{f.stem}.m4a"
            lm, tm = measure(x, sr)
            if out.exists():
                ls, ts = measure(decode(out, sr), sr)
                kb = out.stat().st_size / 1024
            else:
                ls, ts, kb = float("nan"), float("nan"), 0.0
            bad = []
            if kind in TARGET and abs(ls - TARGET[kind]) > TOL:
                bad.append(f"off target {TARGET[kind]:.0f}")
            if not ts <= TP_MAX:
                bad.append("true peak")
            ok &= not bad
            rows.append((kind, f.stem, len(x) / sr, lm, tm, ls, ts, kb, ", ".join(bad) or "ok"))
    if md:
        print("| file | dur s | master LUFS | master dBTP | shipped LUFS | shipped dBTP | KB | target | result |")
        print("|---|---|---|---|---|---|---|---|---|")
    for k, n, d, lm, tm, ls, ts, kb, r in rows:
        tgt = f"{TARGET[k]:.0f} LUFS" if k in TARGET else "tier, ≤ -1 dBTP"
        cells = [f"{k}/{n}", f"{d:.1f}", f"{lm:.1f}", f"{tm:.1f}", f"{ls:.1f}", f"{ts:.1f}", f"{kb:.0f}", tgt, r]
        print("| " + " | ".join(cells) + " |" if md else "  ".join(c.ljust(w) for c, w in zip(cells, [26, 6, 7, 7, 7, 7, 5, 16, 10])))
    for k in ("rooms", "music", "sfx"):
        print(f"{k}: {sum(r[7] for r in rows if r[0] == k):.0f} KB shipped, {sum(1 for r in rows if r[0] == k)} files")
    return ok


def main() -> None:
    if "--normalise" in sys.argv:
        if normalise():
            subprocess.run([sys.executable, str(Path(__file__).with_name("encode.py")), "--kinds", "rooms,music"], check=True)
    if not table("--md" in sys.argv):
        raise SystemExit("some files are off target")


if __name__ == "__main__":
    main()
