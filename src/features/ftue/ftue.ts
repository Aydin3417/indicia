// W24-F: pure picks for the first session and the free → Plus path (PLAYTEST_V12). No React here, so node:test
// covers every rule (ftue.test.ts). The screens that use them: the title screen, the tutorial's verdict, the
// debrief's next-case card, HQ's Plus shelf and the paywall's case list.
import type { CaseSummary, Profile } from '../../../shared/api';

type Entry = Pick<CaseSummary, 'id' | 'tier' | 'title'> & Partial<Pick<CaseSummary, 'locked' | 'tutorial' | 'session' | 'tagline' | 'durationMinutes' | 'bestStars'>>;

/** Plus cases this player does not own yet, newest release first (the server lists cases oldest first). */
export function plusShelf<T extends Entry>(cases: readonly T[] | null | undefined): T[] {
  return (cases ?? []).filter((c) => c.tier === 'plus' && c.locked !== false).reverse();
}

/** Has the player closed a case that is not the tutorial (a real file, start to finish)? */
export function closedRealCase(cases: readonly Entry[] | null | undefined): boolean {
  return (cases ?? []).some((c) => !c.tutorial && (c.session?.status === 'closed' || c.bestStars !== undefined));
}

/**
 * HQ's Plus shelf shows only once a free player has closed a real case. W29-F: the tutorial no longer counts. An
 * eight-minute teaching case is not yet a reason to pay; the shelf on the HQ the player lands on straight from it was
 * the first sale of the game, ten minutes in, next to a free case they had not even opened. After Kessler (or any
 * other real file) the player knows what a case is, and that is when "five more like this" is an offer, not a toll.
 * Never when the "on your desk" card is already a Plus teaser (one offer per screen), never to a Plus player, never
 * with nothing to show.
 */
export function showPlusShelf(
  profile: Pick<Profile, 'plan'> & { stats: Pick<Profile['stats'], 'casesClosed'> } | null | undefined,
  cases: readonly Entry[] | null | undefined,
  featuredIsTeaser = false,
): boolean {
  if (!profile || profile.plan === 'plus' || featuredIsTeaser) return false;
  if ((profile.stats?.casesClosed ?? 0) < 1) return false;
  if (!closedRealCase(cases)) return false;
  return plusShelf(cases).length > 0;
}

/**
 * W29-F: the first night's orders on HQ. From the moment the tutorial is closed until the player opens a real case,
 * HQ says what to do next instead of laying three equal cards on the desk: the tutorial ticked off, today's cold case
 * (short, ticked once played), the next real case (by name). Null when it does not apply.
 */
export interface FirstNight {
  /** today's cold case is already closed (or one was played before): its line is ticked */
  dailyDone: boolean;
  /** the case the "next" line opens (the first free, unlocked, non-tutorial case in catalogue order) */
  next: { id: string; title: string; durationMinutes?: [number, number] } | null;
}

export function firstNight(
  cases: readonly Entry[] | null | undefined,
  daily: { status: string; played: number } | null | undefined,
): FirstNight | null {
  const list = cases ?? [];
  const tut = list.find((c) => c.tutorial);
  if (!tut || tut.session?.status !== 'closed') return null;
  // a real case opened (or closed) ends the first night: the desk's own cards take over
  if (list.some((c) => !c.tutorial && c.session)) return null;
  const nextCase = list.find((c) => !c.tutorial && c.tier === 'free' && c.locked !== true) ?? null;
  const dailyDone = !!daily && (daily.status === 'solved' || daily.status === 'failed');
  return { dailyDone, next: nextCase ? { id: nextCase.id, title: nextCase.title, durationMinutes: nextCase.durationMinutes } : null };
}

/**
 * W29-F: when HQ offers the morning note (the in-world pre-prompt before the OS asks). Only where reminders exist, only
 * once (either answer closes it), never before the player has closed a case: the first ask comes after a win, with
 * tomorrow's file as the reason.
 */
export function offerReminder(o: { supported: boolean; asked: boolean; on: boolean; casesClosed: number }): boolean {
  return o.supported && !o.asked && !o.on && o.casesClosed > 0;
}

/** The free cases, in catalogue order with the tutorial first: what the paywall promises stays free. */
export function freeCaseTitles(cases: readonly Entry[] | null | undefined): string[] {
  const free = (cases ?? []).filter((c) => c.tier === 'free');
  return [...free.filter((c) => c.tutorial), ...free.filter((c) => !c.tutorial)].map((c) => c.title);
}

/** "A", "A and B", "A, B and C" (EN) / "A ve B", "A, B ve C" (TR). */
export function joinList(items: readonly string[], locale: 'en' | 'tr' | 'de'): string {
  const and = locale === 'tr' ? ' ve ' : locale === 'de' ? ' und ' : ' and ';
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')}${and}${items[items.length - 1]}`;
}

/** What the player did in the first case, in the order the tutorial teaches it. Only what actually happened. */
export type FirstSkill = 'scene' | 'lie' | 'deduction' | 'defence';

export function firstCaseSkills(r: {
  culpritCorrect: boolean;
  roundsWon: number;
  deductionsConfirmed: number;
  debrief: { decisiveFound: readonly unknown[]; liesUncovered: readonly unknown[] };
}): FirstSkill[] {
  if (!r.culpritCorrect) return [];
  const out: FirstSkill[] = [];
  if (r.debrief.decisiveFound.length > 0) out.push('scene');
  if (r.debrief.liesUncovered.length > 0) out.push('lie');
  if (r.deductionsConfirmed > 0) out.push('deduction');
  if (r.roundsWon > 0) out.push('defence');
  return out;
}

/**
 * The next-case card's small print: whether it is free and how long it runs. A player coming off an 8-minute
 * tutorial should know the next file is a real case (an hour or more, in short days) and that it costs nothing.
 */
export function nextCaseMeta(c: Pick<Entry, 'tier' | 'durationMinutes'> & { locked?: boolean }): { key: 'free' | 'plus' | 'owned'; from: number; to: number } | null {
  if (!c.durationMinutes) return null;
  const [from, to] = c.durationMinutes;
  const key = c.tier === 'free' ? 'free' : c.locked === false ? 'owned' : 'plus';
  return { key, from, to };
}

/** After a deduction is confirmed: is every other question already confirmed (the book has nothing left to do)? */
export function nothingElseOpen(deductions: readonly { id: string; status: string }[], justFiled: string): boolean {
  return deductions.every((d) => d.id === justFiled || d.status === 'confirmed');
}
