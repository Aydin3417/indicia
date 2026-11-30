// SERVER-ONLY. Judging a cold case, streaks and the share line. Pure functions over a DailyPlay; no I/O.
import type { DailyEvent, DailyStreak, Locale } from '../../shared/api.ts';
import type { DailyPlay } from '../store/store.ts';
import { dayIndex, shiftDay } from './calendar.ts';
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

/**
 * Streak rules: a day counts when its cold case was solved (the right item found within the attempts). A missed day
 * or a failed day ends the run. Today still open does not break it: the run then ends at yesterday. One row per day,
 * so replays never count twice.
 */
export function streakOf(plays: DailyPlay[], today: string): DailyStreak {
  const solved = new Set(plays.filter((p) => p.solved).map((p) => p.day));
  const failedToday = plays.some((p) => p.day === today && p.failed);
  let current = 0;
  if (!failedToday) {
    let d = solved.has(today) ? today : shiftDay(today, -1);
    while (solved.has(d)) {
      current += 1;
      d = shiftDay(d, -1);
    }
  }
  const idx = [...solved].map(dayIndex).sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  for (let i = 0; i < idx.length; i++) {
    run = i > 0 && idx[i] === idx[i - 1] + 1 ? run + 1 : 1;
    best = Math.max(best, run);
  }
  return {
    current,
    best: Math.max(best, current),
    solvedTotal: solved.size,
    played: plays.filter((p) => p.solved || p.failed).length,
  };
}

export const playSeconds = (p: DailyPlay): number | undefined =>
  p.endedAt === undefined ? undefined : Math.max(0, Math.round((p.endedAt - p.startedAt) / 1000));

/** "2 min" / "2 dk": whole minutes, at least 1, capped at 99+. */
export function minutesLabel(seconds: number, locale: Locale): string {
  const m = Math.max(1, Math.round(seconds / 60));
  const n = m > 99 ? '99+' : String(m);
  return locale === 'tr' ? `${n} dk` : `${n} min`;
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
