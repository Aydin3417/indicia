// W25-D: what the daily screen says about days off and the week. Pure (node:test covers it: notice.test.ts).
import type { DailyView, DailyWeekDay, Locale } from '../../../shared/api';

export type DailyNotice =
  | { key: 'daily.covered.today' | 'daily.covered.yesterday' | 'daily.lost' | 'daily.dayoff.earned' }
  | { key: 'daily.covered.days'; n: number };

type NoticeInput = Pick<DailyView, 'day' | 'streak' | 'week'> & { play: Pick<DailyView['play'], 'status'> };

/**
 * One line, or none:
 * - today failed and a day off covered it → "covered today" (on the result);
 * - days off covered the days since the last solve → "covered yesterday" / "covered N days" (before today's file);
 * - the streak ran out while the player was away → "lost", once, before today's file is closed;
 * - today's solve earned a day off → "earned" (on the result).
 */
export function dailyNotice(v: NoticeInput): DailyNotice | null {
  const covered = new Set(v.streak.covered);
  const status = v.play.status;
  if (status === 'failed') return covered.has(v.day) ? { key: 'daily.covered.today' } : null;
  if (status === 'solved') return v.streak.earnedOn === v.day ? { key: 'daily.dayoff.earned' } : null;
  // walk back from yesterday to the last solved day
  const past = v.week.filter((w) => w.day < v.day).reverse();
  let n = 0;
  let gap = false;
  for (const w of past) {
    if (w.status === 'solved' || w.status === 'before') break;
    if (w.covered) n += 1;
    else gap = true;
  }
  if (gap) return v.streak.current === 0 && v.streak.best > 0 ? { key: 'daily.lost' } : null;
  if (n === 1) return past[0]?.covered ? { key: 'daily.covered.yesterday' } : { key: 'daily.covered.days', n };
  if (n > 1) return { key: 'daily.covered.days', n };
  return null;
}

const EN_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const TR_DAYS = ['Pz', 'Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct'];
const DE_DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

/** The weekday of a `YYYY-MM-DD` key, short: "M" / "Pt". Calendar arithmetic only, no time zone. */
export function weekdayShort(day: string, locale: Locale): string {
  const [y, m, d] = day.split('-').map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return (locale === 'tr' ? TR_DAYS : locale === 'de' ? DE_DAYS : EN_DAYS)[wd] ?? '';
}

/** The string key of a week-strip cell's spoken status. */
export function weekStatusKey(w: DailyWeekDay): string {
  if (w.covered) return 'daily.week.covered';
  return `daily.week.${w.status}`;
}

export type DailyStake = { key: 'daily.stake.first' | 'daily.stake.fresh' } | { key: 'daily.stake.next'; n: number };

/**
 * W29-F: what tomorrow's file is worth, under its title on the result. The reason to come back, said once and
 * honestly: the streak it would extend (day one gets its own line), or a fresh start after a lost run. Nothing for a
 * day not closed yet, and nothing when the run stands at zero without a past (that player has no streak to talk about).
 */
export function dailyStake(v: Pick<DailyView, 'streak'> & { play: Pick<DailyView['play'], 'status'> }): DailyStake | null {
  const status = v.play.status;
  if (status !== 'solved' && status !== 'failed') return null;
  const n = v.streak.current;
  if (n <= 0) return v.streak.best > 0 || status === 'failed' ? { key: 'daily.stake.fresh' } : null;
  if (n === 1 && v.streak.best <= 1 && status === 'solved') return { key: 'daily.stake.first' };
  return { key: 'daily.stake.next', n: n + 1 };
}
