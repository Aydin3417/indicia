// SERVER-ONLY. Judging a cold case, streaks and the share line. Pure functions over a DailyPlay; no I/O.
import type { DailyEvent, DailyStreak, Locale } from '../../shared/api.ts';
import type { DailyPlay } from '../store/store.ts';
import { dayFromIndex, dayIndex } from './calendar.ts';
import type { ColdCase } from './types.ts';

export const MAX_ATTEMPTS = 3;

export type Outcome = DailyEvent['kind'];

/** A refused move (nothing changed, nothing charged). */
export class JudgeError extends Error {
  constructor(message: string, public why: 'already' | 'unknown' | 'order') {
    super(message);
    this.name = 'JudgeError';
  }
}

export function newPlay(userId: string, day: string, number: number, caseId: string, now: number): DailyPlay {
  return { userId, day, number, caseId, picks: [], solved: false, failed: false, startedAt: now };
}

/** Every pickable id of a case: document lines, then records. */
export const pickIds = (c: ColdCase): string[] => [...c.document.lines.map((l) => l.id), ...c.records.map((r) => r.id)];

/** Closed: out of attempts, or solved and (when there is one) the second step answered. */
export const isClosed = (p: DailyPlay, c: ColdCase): boolean => p.failed || (p.solved && (!c.proof || p.proof !== undefined));

/** Wrong picks so far. */
export const misses = (p: DailyPlay, c: ColdCase): number => p.picks.filter((id) => id !== c.answer).length;

/** Pick an item. Mutates the play; returns what happened. */
export function applyPick(p: DailyPlay, c: ColdCase, pickId: string, now: number): Outcome {
  if (p.solved || p.failed) throw new JudgeError('This cold case is already closed.', 'already');
  if (!pickIds(c).includes(pickId)) throw new JudgeError('No such line in this file.', 'unknown');
  if (p.picks.includes(pickId)) throw new JudgeError('You already tried that one.', 'already');
  p.picks.push(pickId);
  if (pickId === c.answer) {
    p.solved = true;
    if (!c.proof) p.endedAt = now;
    return 'right';
  }
  if (misses(p, c) >= MAX_ATTEMPTS) {
    p.failed = true;
    p.endedAt = now;
    return 'failed';
  }
  return 'wrong';
}

/** The second step: what the contradiction proves. One answer, right or wrong; it closes the case. */
export function applyProof(p: DailyPlay, c: ColdCase, optionId: string, now: number): Outcome {
  if (!c.proof) throw new JudgeError('This cold case has no second question.', 'unknown');
  if (!p.solved) throw new JudgeError('Find the line first.', 'order');
  if (p.proof !== undefined) throw new JudgeError('This cold case is already closed.', 'already');
  if (!c.proof.options.some((o) => o.id === optionId)) throw new JudgeError('No such answer.', 'unknown');
  p.proof = optionId;
  p.endedAt = now;
  return optionId === c.proof.answer ? 'proved' : 'disproved';
}

/** W25-D: days off. A new detective starts with one banked; every DAYS_OFF_EVERY solved days earn another; at most DAYS_OFF_MAX. */
export const DAYS_OFF_START = 1;
export const DAYS_OFF_MAX = 2;
export const DAYS_OFF_EVERY = 5;

/** The full walk behind a streak (career commendations read `reached`). */
export interface StreakWalk extends DailyStreak {
  /** `reached[k - 1]` = the first day the running streak reached k */
  reached: string[];
}

/**
 * Streak rules (W25-D, forgiving): a day counts when its cold case was solved (the right item found within the
 * attempts). A missed day or a failed day uses a banked day off when the streak is running and one is in the bank:
 * the streak carries over (it does not grow that day). With no day off left, it resets. Today still open (or not
 * started) never breaks anything: the run then ends at yesterday. One row per day, so replays never count twice.
 * Nothing is stored: the bank is replayed from the player's history every time, from their first play to today.
 */
export function streakWalk(plays: DailyPlay[], today: string): StreakWalk {
  const solved = new Set(plays.filter((p) => p.solved).map((p) => p.day));
  const failed = new Set(plays.filter((p) => p.failed && !p.solved).map((p) => p.day));
  const played = new Set(plays.filter((p) => p.solved || p.failed).map((p) => p.day)).size;
  const days = plays.map((p) => p.day).filter((d) => d <= today).sort();
  const out: StreakWalk = {
    current: 0, best: 0, solvedTotal: solved.size, played,
    daysOff: 0, daysOffMax: DAYS_OFF_MAX, nextDayOffIn: DAYS_OFF_EVERY, covered: [], reached: [],
  };
  if (!days.length) return out;
  let bank = DAYS_OFF_START;
  let since = 0;
  const end = dayIndex(today);
  for (let i = dayIndex(days[0]); i <= end; i++) {
    const d = dayFromIndex(i);
    if (solved.has(d)) {
      out.current += 1;
      if (out.reached.length < out.current) out.reached.push(d);
      if (bank < DAYS_OFF_MAX && ++since >= DAYS_OFF_EVERY) {
        bank += 1;
        since = 0;
        out.earnedOn = d;
      }
    } else if (d === today && !failed.has(d)) {
      break; // today still to play: nothing is decided yet
    } else if (out.current > 0 && bank > 0) {
      bank -= 1; // missed or failed, covered: the streak carries over
      out.covered.push(d);
    } else {
      out.current = 0;
      since = 0;
    }
    out.best = Math.max(out.best, out.current);
  }
  out.daysOff = bank;
  out.nextDayOffIn = bank >= DAYS_OFF_MAX ? 0 : DAYS_OFF_EVERY - since;
  out.covered = out.covered.filter((d) => d >= dayFromIndex(end - 13)).reverse();
  return out;
}

export function streakOf(plays: DailyPlay[], today: string): DailyStreak {
  const { reached: _reached, ...streak } = streakWalk(plays, today);
  return streak;
}

export const playSeconds = (p: DailyPlay): number | undefined =>
  p.endedAt === undefined ? undefined : Math.max(0, Math.round((p.endedAt - p.startedAt) / 1000));

/** "2 min" / "2 dk": whole minutes, at least 1, capped at 99+. */
export function minutesLabel(seconds: number, locale: Locale): string {
  const m = Math.max(1, Math.round(seconds / 60));
  const n = m > 99 ? '99+' : String(m);
  return locale === 'tr' ? `${n} dk` : locale === 'de' ? `${n} Min.` : `${n} min`;
}

/**
 * The spoiler-free share line: `Indicia #41 🔎🔎🟩⭐ · 2 dk · 🔥5`.
 * 🔎 a wrong pick · 🟩 the right pick · ⭐ the second step right · 🟥 out of attempts · 🔥 the streak (solved days only).
 */
export function shareText(p: DailyPlay, c: ColdCase, streak: number, locale: Locale): string {
  const trail = p.picks.map((id) => (id === c.answer ? '🟩' : '🔎')).join('')
    + (p.failed ? '🟥' : '')
    + (c.proof && p.proof !== undefined && p.proof === c.proof.answer ? '⭐' : '');
  const parts = [`Indicia #${p.number} ${trail}`];
  const secs = playSeconds(p);
  if (secs !== undefined) parts.push(minutesLabel(secs, locale));
  if (p.solved && streak > 0) parts.push(`🔥${streak}`);
  return parts.join(' · ');
}
