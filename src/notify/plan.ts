// Wave 13 (W13-N): the "next cold case is ready" local reminder — the pure part. No React Native, no Expo: this file
// decides *whether* and *when* to remind, and how to talk to a scheduler; src/notify/reminder(.native).ts owns the
// real expo-notifications calls. Tested with node's test runner (src/notify/plan.test.ts, part of `npm test`).
//
// Rules:
// - One reminder, ever: a fixed identifier, cancel-then-schedule. Re-running with the same input changes nothing.
// - It fires at REMINDER_HOUR:REMINDER_MINUTE device-local time, on the first such moment at or after the start of
//   the next Europe/Istanbul day (now + msToNext from GET /v2/daily). A device far west of Istanbul gets it the same
//   local morning; one far east, where Istanbul midnight is mid-morning, gets it the morning after. Either way it lands
//   inside the next case's day, so the number in it is today's number + 1.
// - Off (setting off, or no permission) = cancel. A case in progress = cancel (the reminder is about it). Closed
//   (solved or failed) = schedule the next one. W29-F: unopened = schedule the next one too, without a streak in it.
//   The ask now also comes on HQ after the first closed case (before any cold case was played); with "keep" that
//   player said yes and got nothing until they happened to finish a cold case. A player in the app this morning has
//   no use for today's 9:00 note either, so replacing it with tomorrow's is never worse. Still one note per visit:
//   nothing is scheduled again until the app is opened again.

export const REMINDER_ID = 'indicia.daily-cold-case';
export const REMINDER_HOUR = 9;
export const REMINDER_MINUTE = 0;
/** what a tapped reminder opens */
export const REMINDER_ROUTE = '/daily';

const DAY_MS = 86_400_000;
const MIN_MS = 60_000;

/** Minutes east of UTC at instant `t` on this device (Istanbul = 180, New York in winter = -300). */
export type OffsetAt = (t: number) => number;

/** The device's own offset, from the JS runtime's time zone (DST included). */
export const deviceOffset: OffsetAt = (t) => -new Date(t).getTimezoneOffset();

/** The UTC instant of `hour:minute` local time on the local calendar day that contains instant `t`. */
function localTimeOnDayOf(t: number, hour: number, minute: number, offsetAt: OffsetAt): number {
  const localDay = Math.floor((t + offsetAt(t) * MIN_MS) / DAY_MS) * DAY_MS;
  const wall = localDay + hour * 3_600_000 + minute * MIN_MS;
  // first guess with the offset at `t`, then correct with the offset at the guess (a DST change overnight)
  const guess = wall - offsetAt(t) * MIN_MS;
  return wall - offsetAt(guess) * MIN_MS;
}

/**
 * When to remind: the first device-local `hour:minute` at or after the start of the next Istanbul day.
 * `msToNext` = ms from `now` to the next Istanbul midnight (the server's `DailyView.msToNext`); a bad value is treated
 * as "the next day starts now". Never returns a moment at or before `now`.
 */
export function nextReminderAt(
  now: number,
  msToNext: number,
  offsetAt: OffsetAt = deviceOffset,
  hour = REMINDER_HOUR,
  minute = REMINDER_MINUTE,
): number {
  const ms = Number.isFinite(msToNext) && msToNext > 0 ? Math.min(msToNext, DAY_MS + 3_600_000) : 0;
  const dayStarts = now + ms;
  let at = localTimeOnDayOf(dayStarts, hour, minute, offsetAt);
  if (at < dayStarts) at = localTimeOnDayOf(dayStarts + DAY_MS, hour, minute, offsetAt);
  if (at <= now) at = localTimeOnDayOf(now + DAY_MS, hour, minute, offsetAt);
  return at;
}

/** The slice of the daily view the reminder needs (shared/api.ts `DailyView`). */
export interface ReminderInput {
  number: number;
  msToNext: number;
  status: 'unopened' | 'open' | 'proving' | 'solved' | 'failed';
  streak: number;
  /** W25-D: the next case's title (DailyView.tomorrow), so the note says what is waiting, not just a number */
  nextTitle?: string;
}

export type ReminderPlan =
  | { kind: 'cancel' }
  | { kind: 'keep' }
  | { kind: 'schedule'; at: number; number: number; streak: number; title?: string };

/**
 * What to do with the pending reminder. `enabled` = the setting is on AND the OS allows notifications.
 * The streak shown is the one the player will be protecting tomorrow. W25-D: a failed day a day off covered keeps the
 * streak, so the server's `current` is used as it is (zero when the run is gone).
 */
export function planReminder(input: ReminderInput, enabled: boolean, now: number, offsetAt: OffsetAt = deviceOffset): ReminderPlan {
  if (!enabled) return { kind: 'cancel' };
  if (input.status === 'open' || input.status === 'proving') return { kind: 'cancel' };
  return {
    kind: 'schedule',
    at: nextReminderAt(now, input.msToNext, offsetAt),
    number: input.number + 1,
    // W29-F: today still unplayed, so tomorrow's streak is not promised (it may be gone, or saved by a day off)
    streak: input.status === 'unopened' ? 0 : Math.max(0, input.streak),
    ...(input.nextTitle ? { title: input.nextTitle } : {}),
  };
}

export interface ReminderContent {
  title: string;
  body: string;
  data: { url: string; kind: 'cold_case'; number: number };
}

/** What the native module does; a fake one in the tests. */
export interface ReminderScheduler {
  cancel(id: string): Promise<void>;
  schedule(id: string, at: number, content: ReminderContent): Promise<void>;
}

/** Applies a plan: always cancels first, so whatever was pending is replaced and at most one is ever waiting. */
export async function applyReminderPlan(
  scheduler: ReminderScheduler,
  plan: ReminderPlan,
  content: (number: number, streak: number, title?: string) => Omit<ReminderContent, 'data'>,
): Promise<void> {
  if (plan.kind === 'keep') return;
  await scheduler.cancel(REMINDER_ID);
  if (plan.kind === 'cancel') return;
  const c = content(plan.number, plan.streak, plan.title);
  await scheduler.schedule(REMINDER_ID, plan.at, { ...c, data: { url: REMINDER_ROUTE, kind: 'cold_case', number: plan.number } });
}

/**
 * W29-F: which words the morning note uses (string keys in src/features/daily/strings.ts, EN + TR). The file's own
 * title when the view knew it (curiosity beats a number); the streak as the next day it would make, not as a threat.
 * The public number stays out of the text: it means nothing on a lock screen.
 */
export function reminderCopy(streak: number, title?: string): { title: string; body: string; vars: Record<string, string | number> } {
  const vars = { title: title ?? '', streak, next: streak + 1 };
  const body = title
    ? (streak > 0 ? 'daily.notify.titledStreak' : 'daily.notify.titled')
    : (streak > 0 ? 'daily.notify.streak' : 'daily.notify.plain');
  return { title: 'daily.notify.title', body, vars };
}
