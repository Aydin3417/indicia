// Durations in words, with no React or storage imports (node:test covers them in duration.test.ts).
type Translate = (key: string, vars?: Record<string, string | number>) => string;

/** "1 h 30 min" · "45 min" · "2 h" in the current language. */
export function fmtMinutes(tr_: Translate, minutes: number): string {
  const m = Math.max(0, Math.round(minutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h === 0) return tr_('time.min', { m: r });
  if (r === 0) return tr_('time.h', { h });
  return tr_('time.hm', { h, m: r });
}

/**
 * A countdown in milliseconds as words, rounded up to the minute: "14 h 50 min" / "14 sa 50 dk" (W15-U: "14:50"
 * read like a clock time in English). Never "0 min" while time is still left.
 */
export function fmtCountdown(tr_: Translate, ms: number): string {
  return fmtMinutes(tr_, Math.max(ms > 0 ? 1 : 0, Math.ceil(ms / 60_000)));
}
