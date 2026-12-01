// The daily cold-case hook on the verdict and on HQ (W17). Pure: node:test covers it (dailyHook.test.ts).
import type { DailyStatus } from '../../shared/api';

export type DailyHook =
  /** today's case is still to do; `keep` = a streak rides on it (0 = none yet) */
  | { done: false; keep: number }
  /** today's case is settled (solved or failed); `msLeft` to tomorrow's, `streak` as it stands */
  | { done: true; msLeft: number; streak: number };

/**
 * `msToNext` is measured when the response was made (`fetchedAt`); `now` moves the countdown on without a refetch.
 */
export function dailyHook(status: DailyStatus, streak: number, msToNext: number, fetchedAt: number, now: number): DailyHook {
  if (status === 'solved' || status === 'failed') return { done: true, msLeft: Math.max(0, msToNext - Math.max(0, now - fetchedAt)), streak };
  return { done: false, keep: Math.max(0, streak) };
}
