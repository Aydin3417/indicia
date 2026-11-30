// SERVER-ONLY. Which cold case is on the desk today. Everyone shares one calendar: the Europe/Istanbul day
// (UTC+3, no daylight saving since 2016). A day is a `YYYY-MM-DD` key; case #1 falls on the launch epoch and the
// cases rotate in authored order after that. Pure and deterministic: the same instant gives the same case on every
// server, whatever the machine's own time zone.

export const COLD_TZ = 'Europe/Istanbul';
/** Case #1. Set to the launch date; days before it all show #1 (pre-launch testing). */
export const COLD_EPOCH = '2026-12-01';

const DAY_MS = 86_400_000;
const KEY = /^(\d{4})-(\d{2})-(\d{2})$/;

let formatter: Intl.DateTimeFormat | null | undefined;
function istanbulFormatter(): Intl.DateTimeFormat | null {
  if (formatter === undefined) {
    try {
      formatter = new Intl.DateTimeFormat('en-CA', { timeZone: COLD_TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' });
    } catch {
      formatter = null; // a runtime without time-zone data: fall back to the fixed +03:00 offset
    }
  }
  return formatter;
}

/** Wall-clock parts in Istanbul at `now`. */
function wall(now: number): { y: number; m: number; d: number; h: number; min: number; s: number } {
  const f = istanbulFormatter();
  if (f) {
    const p = Object.fromEntries(f.formatToParts(new Date(now)).map((x) => [x.type, x.value]));
    return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, s: +p.second };
  }
  const t = new Date(now + 3 * 3_600_000);
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), min: t.getUTCMinutes(), s: t.getUTCSeconds() };
}

const pad = (n: number) => String(n).padStart(2, '0');

/** The Istanbul calendar day at `now`, as `YYYY-MM-DD`. */
export function coldDay(now: number): string {
  const w = wall(now);
  return `${w.y}-${pad(w.m)}-${pad(w.d)}`;
}

/** Days since 1970-01-01 of a day key (a plain calendar count, no time zone). */
export function dayIndex(day: string): number {
  const m = KEY.exec(day);
  if (!m) throw new Error(`bad day key ${day}`);
  return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3]) / DAY_MS);
}

export function dayFromIndex(i: number): string {
  const t = new Date(i * DAY_MS);
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

/** The day before / after a key. */
export const shiftDay = (day: string, by: number) => dayFromIndex(dayIndex(day) + by);

export const isDayKey = (s: string) => KEY.test(s) && dayFromIndex(dayIndex(s)) === s;

/** The public case number of a day: #1 on the epoch, +1 a day; never below 1. */
export function coldNumber(day: string, epoch = COLD_EPOCH): number {
  return Math.max(1, dayIndex(day) - dayIndex(epoch) + 1);
}

/** Index into the authored list for a case number (rotates in authored order). */
export function caseIndex(number: number, count: number): number {
  if (count <= 0) throw new Error('no cold cases');
  return (((number - 1) % count) + count) % count;
}

/** Milliseconds until the next Istanbul midnight (when the next cold case opens). */
export function msToNextDay(now: number): number {
  const w = wall(now);
  const intoDay = ((w.h * 60 + w.min) * 60 + w.s) * 1000 + (now % 1000 + 1000) % 1000;
  return Math.max(1, DAY_MS - intoDay);
}
