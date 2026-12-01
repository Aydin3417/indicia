// Pure picks over the case catalogue (W15-U). The server lists cases in registration order (server/cases/index.ts
// ALL_CASES), so the last entry is the newest release. No React here: node:test covers it (catalog.test.ts).
import type { CaseSummary } from '../../shared/api';

type Entry = Pick<CaseSummary, 'id' | 'tier' | 'tutorial' | 'session'>;

/**
 * The paywall's hero: the case the player tapped (if it has a cover), else the newest Plus case that has a cover,
 * else the fallback. PLAYTEST_V7 change 4: the paywall used to sell the oldest Plus case (the first in the list).
 */
export function paywallHero(cases: readonly Entry[] | null | undefined, hasCover: (id: string) => boolean, fromCase?: string, fallback?: string): string | undefined {
  if (fromCase && hasCover(fromCase)) return fromCase;
  const plus = (cases ?? []).filter((c) => c.tier === 'plus' && hasCover(c.id));
  return plus.length ? plus[plus.length - 1].id : fallback;
}

/** The case that wears a "new" badge in the library: the newest non-tutorial case, until the player opens it. */
export function newCaseId(cases: readonly Entry[] | null | undefined): string | undefined {
  const list = (cases ?? []).filter((c) => !c.tutorial);
  const newest = list[list.length - 1];
  return newest && !newest.session ? newest.id : undefined;
}

/**
 * The HQ heading (PLAYTEST_V7 friction 7): a player who never set a name gets the default title ("Komiser"), which
 * sat over a rank of the same word ("Başkomiser", "Komiser Yardımcısı"). A default name is not a name, so the rank
 * becomes the heading and the separate rank line goes.
 */
export function hqHeading(displayName: string, defaults: readonly string[], localDefault: string, rank: string): { title: string; rankLine: boolean } {
  const isDefault = !displayName.trim() || defaults.includes(displayName.trim());
  if (isDefault) return { title: rank || localDefault, rankLine: false };
  return { title: displayName, rankLine: true };
}

/**
 * The library order (PLAYTEST_V8): the case wearing the "new" badge comes first. It is the newest release, so in
 * catalogue order it sat last, below the fold on a phone, and the badge was the one thing nobody saw. Everything else
 * keeps catalogue order.
 */
export function libraryOrder<T extends Entry>(cases: readonly T[]): T[] {
  const fresh = newCaseId(cases);
  if (!fresh) return [...cases];
  return [...cases.filter((c) => c.id === fresh), ...cases.filter((c) => c.id !== fresh)];
}

/** A title that never breaks inside itself in a run-on list ("Kül ve / Sır" on the paywall). */
export function keepTogether(title: string): string {
  return title.replace(/ /g, '\u00a0');
}
