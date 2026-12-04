/**
 * Renders Indicia's interface sounds to the WAV masters, assets/audio/master/sfx/*.wav.
 *   npx tsx scripts/sound/render-sfx.ts            (all)
 *   npx tsx scripts/sound/render-sfx.ts fact star  (some)
 * Then measure: `python scripts/sound/measure.py` (see docs/handoff/L.md for the per-sound profile), and encode the
 * shipped .m4a files: `python scripts/sound/encode.py` (wave 7, docs/handoff/R.md).
 *
 * Loudness tiers (integrated, BS.1770): everyday -24 LUFS · quiet everyday -26 · moment -20 · notification -18 · reward -15.
 * The gap between everyday and reward is deliberate (~9 LU): rewards are rare and should feel bigger.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Buf, N, P, encodeWavMono, loudness, rng, truePeak, type Partial } from './modal';

const OUT = join(__dirname, '..', '..', 'assets', 'audio', 'master', 'sfx');

const TIER = { quiet: -26, everyday: -24, moment: -20, notify: -18, reward: -15 } as const;

/** Glass crackle: a scatter of sub-3 ms air grains (the claim card cracking). */
function crackle(b: Buf, at: number, span: number, count: number, gain: number, seed: number) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const t = at + Math.pow(r(), 1.6) * span; // denser at the start
    b.grain(t, 0.0012 + r() * 0.0015, gain * (0.4 + 0.6 * r()) * (1 - (t - at) / (span * 1.3)), seed * 31 + i);
  }
}

/** Paper: a cloud of sub-3 ms air grains under an arch envelope (lift, flutter, settle) plus a faint airy tone. */
function paper(b: Buf, seed: number) {
  const r = rng(seed);
  const span = 0.34;
  for (let i = 0; i < 70; i++) {
    const u = r();
    const t = 0.004 + u * span;
    const arch = Math.sin(Math.PI * Math.min(1, u * 1.05)) ** 1.5;
    b.grain(t, 0.0008 + r() * 0.0019, 0.5 * arch * (0.3 + 0.7 * r()), seed * 17 + i);
  }
  b.voice(N.A6, [[1, 1], [2, 0.3]], { at: 0.02, attack: 0.08, decay: 0.12, gain: 0.05 });
}

// ── W28-S: the office's own sounds. The same rules (modal.ts) hold: every "noise" is a scatter of sub-3 ms air grains,
// every body is a voiced partial set at or above D5 with a raised-cosine attack, so a stamp or a key is a soft tonal
// touch with air on it, never a drum or a click on a damped surface.

/** A cloud of air grains over [at, at+span] with a raised arch (density and level), `count` grains. */
function cloud(b: Buf, at: number, span: number, count: number, gain: number, seed: number, shape = 1.5) {
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const u = r();
    const t = at + u * span;
    const arch = Math.sin(Math.PI * Math.min(1, u * 1.02)) ** shape;
    b.grain(t, 0.0008 + r() * 0.0019, gain * arch * (0.3 + 0.7 * r()), seed * 13 + i);
  }
}

/** One typewriter key: the typebar's strike (two grains), a short muted metal ring high up, the bar falling back. */
function key(b: Buf, note: number, seed: number) {
  b.grain(0.001, 0.0016, 0.55, seed)
    .grain(0.007, 0.0012, 0.28, seed + 1)
    .voice(note, P.soft, { at: 0.001, decay: 0.012, attack: 0.004, gain: 0.55 })
    .voice(note * 1.5, P.soft, { at: 0.002, decay: 0.008, attack: 0.004, gain: 0.18 })
    .grain(0.032, 0.0010, 0.1, seed + 2);
}

/** A rubber stamp landing: a dense brush of grains as the rubber meets the paper over a muted low voice (the body,
 * felt rather than struck), a little paper settle, and the faint tack of the stamp lifting off. */
function stamp(b: Buf, note: number, seed: number) {
  const r = rng(seed);
  for (let i = 0; i < 12; i++) b.grain(0.002 + i * 0.0011 + r() * 0.0006, 0.0011 + r() * 0.0012, 0.42 * (1 - i / 14), seed * 7 + i);
  b.voice(note, P.warm, { at: 0.003, decay: 0.032, attack: 0.007, gain: 1 })
    .voice(note * 1.5, P.soft, { at: 0.004, decay: 0.02, attack: 0.007, gain: 0.22 });
  cloud(b, 0.03, 0.07, 10, 0.12, seed + 5);
  b.grain(0.17, 0.0011, 0.06, seed + 9);
}

type Def = { tier: keyof typeof TIER; len: number; build: (b: Buf) => void; what: string };

const SOUNDS: Record<string, Def> = {
  // ── everyday ───────────────────────────────────────────────────────────────
  fact: {
    tier: 'everyday', len: 0.38, what: 'a fact or exhibit goes into the notebook: glass A5, then its fifth a breath later',
    build: (b) => b
      .voice(N.A5, P.glass, { decay: 0.11, attack: 0.005 })
      .voice(N.E6, P.glass, { at: 0.045, decay: 0.09, attack: 0.005, gain: 0.38 })
      .grain(0.001, 0.0015, 0.05, 11),
  },
  press: {
    tier: 'everyday', len: 0.26, what: 'pressing a claim yields a new line: one soft glass D6',
    build: (b) => b.voice(N.D6, P.glass, { decay: 0.075, attack: 0.006 }),
  },
  resist: {
    tier: 'everyday', len: 0.3, what: 'the suspect holds: a muted G5/D6 fifth that does not ring',
    build: (b) => b
      .voice(N.G5, P.soft, { decay: 0.07, attack: 0.008 })
      .voice(N.D6, P.soft, { decay: 0.06, attack: 0.008, gain: 0.6 }),
  },
  patience: {
    tier: 'everyday', len: 0.4, what: 'wrong exhibit, patience lost: Bb5 falling a semitone to A5',
    build: (b) => b
      .voice(N.Bb5, P.warm, { decay: 0.07, attack: 0.006 })
      .voice(N.A5, P.warm, { at: 0.11, decay: 0.1, attack: 0.006, gain: 0.7 }),
  },
  wrong: {
    tier: 'everyday', len: 0.4, what: 'deduction rejected ("it does not hold"): D6 falling a fourth to A5, damped',
    build: (b) => b
      .voice(N.D6, P.soft, { decay: 0.08, attack: 0.006 })
      .voice(N.A5, P.soft, { at: 0.12, decay: 0.09, attack: 0.006, gain: 0.7 }),
  },
  retry: {
    tier: 'quiet', len: 0.28, what: 'finale round: the answer is not enough, try again: one muted Bb5',
    build: (b) => b.voice(N.Bb5, P.soft, { decay: 0.08, attack: 0.007 }),
  },
  star_dim: {
    tier: 'quiet', len: 0.3, what: 'a verdict star not earned: a muted A5 that barely rings',
    build: (b) => b.voice(N.A5, P.soft, { decay: 0.07, attack: 0.01 }),
  },
  tool: {
    tier: 'quiet', len: 0.16, what: 'scene tool switch: a short glass E6',
    build: (b) => b.voice(N.E6, P.soft, { decay: 0.04, attack: 0.005 }),
  },
  torch_on: {
    tier: 'everyday', len: 0.2, what: 'torch on: two glints rising a fifth (A5 → E6)',
    build: (b) => b
      .voice(N.A5, P.glass, { decay: 0.045, attack: 0.005 })
      .voice(N.E6, P.glass, { at: 0.03, decay: 0.05, attack: 0.005, gain: 0.5 }),
  },
  torch_off: {
    tier: 'quiet', len: 0.2, what: 'torch off: the same glints falling (E6 → A5)',
    build: (b) => b
      .voice(N.E6, P.glass, { decay: 0.045, attack: 0.005 })
      .voice(N.A5, P.glass, { at: 0.03, decay: 0.05, attack: 0.005, gain: 0.5 }),
  },
  uv_on: {
    tier: 'everyday', len: 0.9, what: 'UV lamp strikes: two starter pings, then a thin high tube whine gliding up into pitch and fading',
    build: (b) => {
      b.voice(N.A6, P.glass, { decay: 0.02, attack: 0.004, gain: 0.5 })
        .voice(N.A6, P.glass, { at: 0.07, decay: 0.025, attack: 0.004, gain: 0.6 });
      // the tube: A6 with its octave and twelfth, sliding up from a quarter-tone flat, slow swell, slight beating
      b.voice(N.A6, [[1, 1], [2, 0.5], [3, 0.25]], { at: 0.1, attack: 0.02, swell: 0.22, decay: 0.32, glide: 0.97, glideS: 0.15, shimmer: 1.6, gain: 1.2 });
    },
  },
  page: {
    tier: 'everyday', len: 0.38, what: 'paper / page turn: a cloud of sub-3 ms air grains (>3 kHz) under a lift-flutter-settle arch',
    build: (b) => paper(b, 5),
  },
  caught: {
    // W18-J: the contradiction beat in an interview (right item, no break route). Sharper than `press`, smaller than
    // `breakthrough`: a high glint, then E6 and A6 (a fourth) struck together and stopped short.
    tier: 'everyday', len: 0.42, what: 'caught in a lie: a quick A6 glint, then E6 and A6 struck together, damped short',
    build: (b) => b
      .grain(0.001, 0.0012, 0.06, 23)
      .voice(N.A6, P.glass, { decay: 0.03, attack: 0.004, gain: 0.45 })
      .voice(N.E6, P.glass, { at: 0.055, decay: 0.085, attack: 0.005 })
      .voice(N.A6, P.glass, { at: 0.062, decay: 0.07, attack: 0.005, gain: 0.5 }),
  },
  // ── W28-S: the office ──────────────────────────────────────────────────────
  key: {
    tier: 'quiet', len: 0.07, what: 'typewriter key: a two-grain typebar strike over a muted F6 that stops at once',
    build: (b) => key(b, N.F6, 41),
  },
  key2: {
    tier: 'quiet', len: 0.07, what: 'typewriter key (variant): the same strike a tone lower, on E6',
    build: (b) => key(b, N.E6, 43),
  },
  key3: {
    tier: 'quiet', len: 0.07, what: 'typewriter key (variant): on G6, the strike a hair brighter',
    build: (b) => key(b, N.G6, 47),
  },
  carriage: {
    tier: 'everyday', len: 0.62, what: 'carriage return: the margin bell (D7), the lever ratchet running out, a muted stop',
    build: (b) => {
      b.voice(N.D7, P.bell, { decay: 0.16, attack: 0.005, gain: 0.7 });
      // ratchet: grains slowing down as the carriage runs home
      let t = 0.15;
      for (let i = 0; i < 11; i++) { b.grain(t, 0.0012, 0.32 - i * 0.012, 60 + i); t += 0.017 + i * 0.0021; }
      b.voice(N.D5, P.soft, { at: t + 0.004, decay: 0.03, attack: 0.007, gain: 0.55 }).grain(t + 0.002, 0.0014, 0.22, 77);
    },
  },
  stamp: {
    tier: 'everyday', len: 0.3, what: 'rubber stamp lands: a brush of grains over a muted warm D5, paper settles, the stamp lifts',
    build: (b) => stamp(b, N.D5, 81),
  },
  stamp2: {
    tier: 'everyday', len: 0.3, what: 'rubber stamp (variant) on E5',
    build: (b) => stamp(b, N.E5, 83),
  },
  stamp3: {
    tier: 'everyday', len: 0.3, what: 'rubber stamp (variant) on F5, pressed a touch softer',
    build: (b) => stamp(b, N.F5, 89),
  },
  slide: {
    tier: 'quiet', len: 0.36, what: 'paper slides out over paper: a long, even cloud of air grains swelling and dying away',
    build: (b) => cloud(b, 0.004, 0.33, 150, 0.32, 91, 1.1),
  },
  rustle: {
    tier: 'quiet', len: 0.3, what: 'a sheet shuffled: two short grain clouds, the second smaller',
    build: (b) => { cloud(b, 0.003, 0.11, 40, 0.45, 95); cloud(b, 0.13, 0.13, 32, 0.3, 97); },
  },
  folder: {
    tier: 'quiet', len: 0.34, what: 'a card folder opens: the flap lifts (grains), falls open on a muted warm E5, the sheets inside settle',
    build: (b) => {
      cloud(b, 0.002, 0.06, 18, 0.35, 101);
      b.voice(N.E5, P.warm, { at: 0.07, decay: 0.028, attack: 0.008, gain: 0.8 }).grain(0.071, 0.0016, 0.2, 103);
      cloud(b, 0.09, 0.2, 40, 0.16, 105);
    },
  },
  tab: {
    tier: 'quiet', len: 0.18, what: 'an index tab flicked over: a short grain cloud with a faint airy A6 (the desk tabs; a small page)',
    build: (b) => {
      cloud(b, 0.003, 0.15, 34, 0.4, 111);
      b.voice(N.A6, [[1, 1], [2, 0.3]], { at: 0.01, attack: 0.04, decay: 0.05, gain: 0.04 });
    },
  },
  tick: {
    tier: 'quiet', len: 0.06, what: 'a clock tick: an air grain and a tiny glass A6 that stops at once',
    build: (b) => b.grain(0.001, 0.0012, 0.4, 121).voice(N.A6, P.glass, { at: 0.001, decay: 0.007, attack: 0.004, gain: 0.6 }),
  },
  knob: {
    tier: 'quiet', len: 0.09, what: 'a brass knob turns one detent: two grains (the spring catching) and a small bell partial set on G6',
    build: (b) => b
      .grain(0.001, 0.0010, 0.4, 131)
      .grain(0.0065, 0.0014, 0.3, 133)
      .voice(N.G6, P.bell, { at: 0.006, decay: 0.014, attack: 0.004, gain: 0.55 })
      .voice(N.D7, P.soft, { at: 0.007, decay: 0.008, attack: 0.004, gain: 0.2 }),
  },
  teleprinter: {
    tier: 'notify', len: 1.8, what: 'lab result on the teleprinter: three bursts of chatter (grain pairs on a muted C6), then the lab bell A5 → E6',
    build: (b) => {
      const r = rng(141);
      let t = 0.002;
      for (const n of [6, 4, 7]) {
        for (let i = 0; i < n; i++) {
          const g = 0.3 + 0.2 * r();
          b.grain(t, 0.0011, g, 150 + Math.floor(t * 1000)).grain(t + 0.004, 0.0009, g * 0.5, 151 + Math.floor(t * 1000));
          b.voice(r() < 0.5 ? N.C6 : N.D6, P.soft, { at: t, decay: 0.006, attack: 0.004, gain: 0.25 });
          t += 0.042 + r() * 0.012;
        }
        t += 0.07;
      }
      b.voice(N.A5, P.bell, { at: t + 0.03, decay: 0.24, attack: 0.006, gain: 0.85 })
        .voice(N.E6, P.bell, { at: t + 0.15, decay: 0.26, attack: 0.006, gain: 0.28 });
    },
  },
  // ── moments ────────────────────────────────────────────────────────────────
  rank: {
    // W18-J: a rank-up on the verdict screen. Rarer than a star, so it sits a tier under the star (moment, not reward)
    // and climbs slower: a brass-ish bell D5 · A5 · D6 · F#6 rolled, the last held.
    tier: 'moment', len: 1.6, what: 'promoted: a slow rising D major bell roll ending on F#6',
    build: (b) => strum(b, [N.D5, N.A5, N.D6, N.Fs6], 0.09, 0.5, P.bell),
  },
  lab: {
    tier: 'notify', len: 0.95, what: 'lab result ready: a bell rising a fifth (A5 → E6)',
    build: (b) => b
      .voice(N.A5, P.bell, { decay: 0.3, attack: 0.006 })
      .voice(N.E6, P.bell, { at: 0.12, decay: 0.32, attack: 0.006, gain: 0.32 }),
  },
  day: {
    tier: 'moment', len: 2.4, what: 'the day turns: a distant clock chime, three soft bell strokes falling A5 · F5 · D5',
    build: (b) => b
      .voice(N.A5, P.bell, { decay: 0.6, attack: 0.012 })
      .voice(N.F5, P.bell, { at: 0.42, decay: 0.65, attack: 0.012, gain: 0.55 })
      .voice(N.D5, P.bell, { at: 0.84, decay: 0.75, attack: 0.012, gain: 0.45 }),
  },
  night: {
    tier: 'moment', len: 2.4, what: 'a night event: a D minor triad swelling in slowly, with a slow beat, and fading',
    build: (b) => b
      // a faint glass touch on the A an octave up gives the swell an onset (no leading silence)
      .voice(N.A6, P.soft, { attack: 0.006, decay: 0.25, gain: 0.35 })
      .voice(N.D5, P.warm, { attack: 0.05, swell: 0.5, decay: 0.9, shimmer: 0.7 })
      .voice(N.F5, P.warm, { at: 0.08, attack: 0.05, swell: 0.5, decay: 0.85, shimmer: 0.9, gain: 0.75 })
      .voice(N.A5, P.warm, { at: 0.16, attack: 0.05, swell: 0.5, decay: 0.8, shimmer: 1.1, gain: 0.6 }),
  },
  lost: {
    tier: 'moment', len: 1.0, what: 'finale round lost: F5 falling a minor third to D5',
    build: (b) => b
      .voice(N.F5, P.warm, { decay: 0.18, attack: 0.008 })
      .voice(N.D5, P.warm, { at: 0.16, decay: 0.3, attack: 0.008, gain: 0.7 }),
  },
  verdict_bad: {
    tier: 'moment', len: 2.4, what: 'verdict, weak or wrongful: a D minor bell chord rolled slowly',
    build: (b) => strum(b, [N.D5, N.F5, N.A5, N.D6], 0.05, 0.75, P.bell),
  },
  // ── rewards ────────────────────────────────────────────────────────────────
  breakthrough: {
    tier: 'reward', len: 1.4, what: 'a claim cracks: glass crackle (air grains) over a rolled D major chord',
    build: (b) => {
      crackle(b, 0.0, 0.12, 18, 0.35, 3);
      strum(b, [N.D5, N.Fs5, N.A5, N.D6], 0.028, 0.42, P.glass, 0.02);
    },
  },
  confirmed: {
    tier: 'reward', len: 1.7, what: 'deduction confirmed (the stamp): D5 bell with its fifth and octave, struck softly together',
    build: (b) => b
      .voice(N.D5, P.bell, { decay: 0.55, attack: 0.009 })
      .voice(N.A5, P.bell, { at: 0.012, decay: 0.5, attack: 0.009, gain: 0.6 })
      .voice(N.D6, P.bell, { at: 0.024, decay: 0.45, attack: 0.009, gain: 0.4 }),
  },
  won: {
    tier: 'reward', len: 1.1, what: 'finale round won: a bell rising a fourth (A5 → D6)',
    build: (b) => b
      .voice(N.A5, P.bell, { decay: 0.25, attack: 0.007 })
      .voice(N.D6, P.bell, { at: 0.13, decay: 0.38, attack: 0.007, gain: 0.75 }),
  },
  star: {
    tier: 'reward', len: 0.85, what: 'a verdict star lights: a quick D6 · A6 · D7 glass arpeggio',
    build: (b) => strum(b, [N.D6, N.A6, N.D7], 0.045, 0.2, P.glass),
  },
  verdict: {
    tier: 'reward', len: 2.3, what:'verdict (confession / charged): a D major bell chord rolled, with the high octave last',
    build: (b) => strum(b, [N.D5, N.Fs5, N.A5, N.D6, N.A6], 0.04, 0.8, P.bell),
  },
};

function strum(b: Buf, notes: number[], step: number, decay: number, partials: Partial[], start = 0) {
  notes.forEach((f, i) => b.voice(f, partials, { at: start + i * step, decay: decay * (1 - i * 0.06), attack: 0.008, gain: 1 - i * 0.08 }));
}

mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
for (const [id, d] of Object.entries(SOUNDS)) {
  if (only.length && !only.includes(id)) continue;
  const b = new Buf(d.len);
  d.build(b);
  const x = b.finish(TIER[d.tier]);
  writeFileSync(join(OUT, `${id}.wav`), encodeWavMono(x));
  const tp = 20 * Math.log10(truePeak(x));
  console.log(`${id.padEnd(13)} ${d.len.toFixed(2)} s  ${loudness(x).toFixed(1)} LUFS  peak ${tp.toFixed(1)} dB  (${d.tier})`);
}
