// W24-F: pure picks for the first session and the free → Plus path (PLAYTEST_V12). No React here, so node:test
// covers every rule (ftue.test.ts). The screens that use them: the title screen, the tutorial's verdict, the
// debrief's next-case card, HQ's Plus shelf and the paywall's case list.
import type { CaseSummary, Profile } from '../../../shared/api';

type Entry = Pick<CaseSummary, 'id' | 'tier' | 'title'> & Partial<Pick<CaseSummary, 'locked' | 'tutorial' | 'session' | 'tagline' | 'durationMinutes'>>;

/** Plus cases this player does not own yet, newest release first (the server lists cases oldest first). */
export function plusShelf<T extends Entry>(cases: readonly T[] | null | undefined): T[] {
  return (cases ?? []).filter((c) => c.tier === 'plus' && c.locked !== false).reverse();
}

/**
 * HQ's Plus shelf shows only once a free player has closed a case: the first session is never framed as a sale
 * (product.md F3), and a player who has just felt clever is the one who wants more. Never when the "on your desk"
 * card is already a Plus teaser (one offer per screen), never to a Plus player, never with nothing to show.
 */
export function showPlusShelf(
  profile: Pick<Profile, 'plan'> & { stats: Pick<Profile['stats'], 'casesClosed'> } | null | undefined,
  cases: readonly Entry[] | null | undefined,
  featuredIsTeaser = false,
): boolean {
  if (!profile || profile.plan === 'plus' || featuredIsTeaser) return false;
  if ((profile.stats?.casesClosed ?? 0) < 1) return false;
  return plusShelf(cases).length > 0;
}

/** The free cases, in catalogue order with the tutorial first: what the paywall promises stays free. */
export function freeCaseTitles(cases: readonly Entry[] | null | undefined): string[] {
  const free = (cases ?? []).filter((c) => c.tier === 'free');
  return [...free.filter((c) => c.tutorial), ...free.filter((c) => !c.tutorial)].map((c) => c.title);
}

/** "A", "A and B", "A, B and C" (EN) / "A ve B", "A, B ve C" (TR). */
export function joinList(items: readonly string[], locale: 'en' | 'tr'): string {
  const and = locale === 'tr' ? ' ve ' : ' and ';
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
