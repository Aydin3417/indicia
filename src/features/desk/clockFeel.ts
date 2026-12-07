// W37-D4: the clock as pressure (audit C-4, J-1). React-free (clockFeel.test.ts).

/** The last hour of a working day: from 60 minutes left down to the last minute, while the day is still running. */
export const LAST_HOUR = 60;

export function lastHour(remainingToday: number, running: boolean): boolean {
  return running && remainingToday > 0 && remainingToday <= LAST_HOUR;
}

/**
 * Extra clock ticks after a spend: in the last hour, one per quarter hour of a spend over 15 minutes, minus the one the
 * feel layer already plays (a 30-minute miss ticks twice, an hour's walk four times). `remainingAfter` is the time left
 * once the spend is made. Capped so a long wait never rattles.
 */
export function quarterTicks(cost: number, remainingAfter: number, running: boolean): number {
  if (cost <= 15 || !running) return 0;
  // the spend crossed into (or happened inside) the last hour
  if (remainingAfter > LAST_HOUR) return 0;
  return Math.min(5, Math.ceil(cost / 15) - 1);
}

/** How long the stage must stay free before the Clock-star explainer comes in (never within 3 s of a stamp or break). */
export const STAR_SETTLE_MS = 3000;
