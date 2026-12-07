// The feel vocabulary as plain data and pure functions (no React Native imports), so it can be unit tested under node.
// src/feel/index.ts re-exports all of it and adds the haptic engine, the cue store and the sound calls.
//
// W37-B: four moments joined the table (DYNAMICS_AUDIT B1, B3, B6):
//   misaimed  a present that answers another claim of this suspect: resist-strength (a shudder, no patience lost)
//   slip      a press that found the suspect's authored slip: the contradiction sting
//   refill    a patience pip given back (a break, a gentle question): a light tap, no sound of its own
//   near      a scene probe that missed close to a hidden trace: a light tap
import type { V2Event } from '../../shared/api';
import type { SfxId } from '../sound/catalog';

/** The vocabulary of moments that the player should feel. */
export type FeelKind =
  | 'tick'          // the clock moved forward (cost > 0)
  | 'fact'          // a fact / evidence went into the notebook
  | 'lab'           // a lab result is ready
  | 'line'          // a press yielded something new
  | 'slip'          // W37-B: a press yielded the suspect's slip
  | 'breakthrough'  // present: break
  | 'resist'        // present: resist, or (W37-B) misaimed
  | 'caught'        // present: caught in a lie (the contradiction, no break route) — W18-J
  | 'patience'      // present: wrong / ended
  | 'refill'        // W37-B: a patience pip came back
  | 'near'          // W37-B: probe missed close to a hidden trace
  | 'confirmed'     // deduction confirmed
  | 'wrong'         // deduction wrong
  | 'day'           // the day turned
  | 'won' | 'lost' | 'retry' // finale round
  | 'verdict';      // case result

export type Haptic = 'light' | 'medium' | 'double' | 'heavy' | 'warning' | 'select' | 'success' | 'sting' | 'land';

/** Haptic dictionary (PLAN §5; W28-S vocabulary in index.ts): fact light · break double · stamp medium · patience warning ·
 * heavy only for the case's biggest beats (confirmed, won, verdict). */
export const HAPTIC: Partial<Record<FeelKind, Haptic>> = {
  fact: 'light',
  lab: 'light',
  line: 'light',
  slip: 'sting',
  breakthrough: 'double',
  resist: 'light',
  caught: 'sting',
  patience: 'warning',
  refill: 'light',
  near: 'light',
  confirmed: 'heavy', // big moment 1/4
  wrong: 'warning',
  won: 'heavy', // big moment 2/4
  lost: 'warning',
  retry: 'light',
  verdict: 'heavy', // big moment 3/4 (4/4: the first promotion, src/features/career/Career.tsx)
};

/** Which moments an event carries, strongest first. */
export function feelsFor(e: V2Event): FeelKind[] {
  const out: FeelKind[] = [];
  const o = e.outcome;
  if (e.result) out.push('verdict');
  switch (e.kind) {
    case 'present':
      if (o === 'break') out.push('breakthrough');
      else if (o === 'resist' || o === 'misaimed') out.push('resist');
      else if (o === 'caught') out.push('caught');
      else if (o === 'wrong' || o === 'ended') out.push('patience');
      break;
    case 'press':
      if (e.slip) out.push('slip');
      else if (o === 'detail' || o === 'advance') out.push('line');
      break;
    case 'ask':
      // a firm question that reached nothing costs patience (A3): the same warning as a wrong present
      if ((e.patienceDelta ?? 0) < 0) out.push('patience');
      break;
    case 'probe':
      if (o === 'near') out.push('near');
      break;
    case 'deduce':
      out.push(o === 'confirmed' ? 'confirmed' : 'wrong');
      break;
    case 'end_day':
      out.push('day');
      break;
    case 'finale_answer':
      if (o === 'won' || o === 'lost' || o === 'retry') out.push(o);
      break;
  }
  if ((e.patienceDelta ?? 0) > 0) out.push('refill');
  if (e.newFacts?.length || e.newEvidence?.length) out.push('fact');
  if (e.labReady?.length) out.push('lab');
  if (e.cost > 0) out.push('tick');
  return out;
}

/** Sound for each moment (src/sound/catalog.ts; measured with `ear`, docs/handoff/L.md). The clock tick has no entry
 * here: it would become a metronome under every action. W28-S: it sounds (a soft `tick`, -32 LUFS heard) only when
 * time was spent and nothing else sounded (soundsFor). The lab result comes in on the teleprinter. W37-B: a slip rings
 * the contradiction sting; a refill and a near miss have no sound of their own (the pip and the halo are the cue). */
export const SOUND: Partial<Record<FeelKind, SfxId>> = {
  fact: 'fact',
  lab: 'teleprinter',
  line: 'press',
  slip: 'caught',
  breakthrough: 'breakthrough',
  resist: 'resist',
  caught: 'caught',
  patience: 'patience',
  confirmed: 'confirmed',
  wrong: 'wrong',
  day: 'day',
  won: 'won',
  lost: 'lost',
  retry: 'retry',
  verdict: 'verdict',
};

export function verdictSound(e?: V2Event): SfxId {
  const o = e?.result?.outcome ?? e?.outcome;
  return o === 'weak' || o === 'wrongful' ? 'verdict_bad' : 'verdict';
}

/** W18-J: moments drawn as a stamp sound on the stamp's impact frame, not on the server's reply (ms after it). */
const LAND_DELAY: Partial<Record<FeelKind, number>> = { confirmed: 220, won: 330 };

/**
 * One event → at most one main sound, so a busy action does not stack cues: the strongest moment wins, except that
 * a press which turns up a fact sounds like a find (a slip keeps its sting). A lab result that finished meanwhile
 * follows as its own cue, and a night event follows the day chime once the day overlay has passed.
 */
export function soundsFor(kinds: FeelKind[], e?: V2Event): { id: SfxId; delay: number }[] {
  const out: { id: SfxId; delay: number }[] = [];
  let main = kinds.find((k) => k === 'verdict' || SOUND[k]);
  if (main === 'line' && kinds.includes('fact')) main = 'fact';
  if (main) out.push({ id: main === 'verdict' ? verdictSound(e) : SOUND[main]!, delay: LAND_DELAY[main] ?? 0 });
  if (main !== 'lab' && kinds.includes('lab')) out.push({ id: SOUND.lab!, delay: main ? 450 : 0 });
  // W28-S: time spent and nothing else to hear: the wall clock ticks once, on the strip's bump
  if (!out.length && kinds.includes('tick')) out.push({ id: 'tick', delay: 120 });
  if (main === 'day' && e?.report?.night) out.push({ id: 'night', delay: 1900 });
  return out;
}

// ── W37-B: state-tied feel (DYNAMICS_AUDIT B6) ─────────────────────────────────────────────────────────────────────

/** The interview's tension bed (room tone ducked, a low heartbeat under it) runs only at `breaking`, in the room. */
export function tensionOn(composure: string | undefined, inRoom: boolean): boolean {
  return inRoom && composure === 'breaking';
}

/** The last hour of a day: the interview's clock chip turns red (and breathes, unless motion is reduced). */
export const LAST_HOUR_MIN = 60;
export function lastHour(remainingToday: number, dayOver?: boolean): boolean {
  return !dayOver && remainingToday > 0 && remainingToday <= LAST_HOUR_MIN;
}

/** How one patience pip changed between two renders: lost (it cracks), restored (it refills) or nothing. */
export function pipChange(wasOn: boolean, isOn: boolean): 'crack' | 'refill' | null {
  if (wasOn && !isOn) return 'crack';
  if (!wasOn && isOn) return 'refill';
  return null;
}
