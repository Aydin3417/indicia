// Pure picks over the case catalogue (W15-U). The server lists cases in registration order (server/cases/index.ts
// ALL_CASES), so the last entry is the newest release. No React here: node:test covers it (catalog.test.ts).
import type { CaseSummary } from '../../shared/api';

type Entry = Pick<CaseSummary, 'id' | 'tier' | 'tutorial' | 'session'> & Partial<Pick<CaseSummary, 'locked' | 'bestStars' | 'difficulty' | 'durationMinutes'>>;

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
 * catalogue order it sat last, below the fold on a phone, and the badge was the one thing nobody saw.
 * W41 (P1#23): a free player's list opened on "The Last Request · PLUS · Advanced", a case they cannot play. Now the
 * cases the player can open come first (the tutorial, then gentlest first: difficulty, then length), the locked ones
 * after them in the same order. The "new" case leads its own group, so for a Plus player it still tops the list.
 */
export function libraryOrder<T extends Entry>(cases: readonly T[]): T[] {
  const fresh = newCaseId(cases);
  const playable = (c: T) => c.locked !== true;
  const group = (list: T[]) => {
    const tut = list.filter((c) => c.tutorial);
    const rest = curveOrder(list.filter((c) => !c.tutorial && c.id !== fresh));
    const lead = list.filter((c) => c.id === fresh && !c.tutorial);
    return [...tut, ...lead, ...rest];
  };
  return [...group(cases.filter(playable)), ...group(cases.filter((c) => !playable(c)))];
}

/**
 * W41 (P1#23): the server's file already has a career (a real case started, or the tutorial closed), so this is a
 * returning player even when this device has never seen them (the `onboarded` pref is local).
 */
export function returningPlayer(cases: readonly Pick<CaseSummary, 'tutorial' | 'session'>[]): boolean {
  return cases.some((c) => !!c.session && (!c.tutorial || c.session.status === 'closed'));
}

/** A title that never breaks inside itself in a run-on list ("Kül ve / Sır" on the paywall). */
export function keepTogether(title: string): string {
  return title.replace(/ /g, '\u00a0');
}

/**
 * What the player should do next (W17, PLAYTEST_V8 friction 3). One answer for the verdict's "what next" and the HQ
 * "on your desk" card, so the two never disagree.
 *
 * * `resume` — an investigation still open (the most recently touched one).
 * * `case` — an unplayed case the player can open. A brand-new player gets the tutorial; after that, a Plus player
 *   gets the newest unplayed Plus case first (what they paid for), then unplayed free cases in catalogue order; a free
 *   player gets the next unplayed free case. W37-D6 (audit K-1): while the player has closed fewer than
 *   `CURVE_CASES` real cases, the gentlest case comes first instead (lowest `difficulty`, then the shortest, then the
 *   order above), so the step after the tutorial is never the biggest case in the catalogue.
 * * `teaser` — a free player who has played every free case: the newest unplayed Plus case, behind the paywall.
 * * `cold` — nothing new is left and today's cold case is still open.
 * * `replay` — nothing new is left: the case with the fewest best stars under three (catalogue order on a tie).
 * * `null` — every case at three stars and the cold case done.
 *
 * `after` is the case just closed (never suggested; its catalogue entry may still read "active" until refreshed).
 * Ownership is read from `locked` (the server's entitlement check), with `plus` as the fallback for old entries.
 */
/** W37-D6: how many closed real cases (the tutorial not counted) the difficulty curve guides. */
export const CURVE_CASES = 3;
const RANK: Record<NonNullable<Entry['difficulty']>, number> = { beginner: 0, intermediate: 1, advanced: 2, expert: 3 };

/** Gentlest first: difficulty, then the shorter case, then the order given (stable). Unknown difficulty goes last. */
export function curveOrder<T extends Entry>(list: readonly T[]): T[] {
  const rank = (c: T) => (c.difficulty ? RANK[c.difficulty] ?? 9 : 9);
  const len = (c: T) => c.durationMinutes?.[0] ?? Number.MAX_SAFE_INTEGER;
  return list.map((c, i) => ({ c, i })).sort((a, b) => rank(a.c) - rank(b.c) || len(a.c) - len(b.c) || a.i - b.i).map((x) => x.c);
}

export type NextPick =
  | { kind: 'resume' | 'case' | 'teaser' | 'replay'; id: string }
  | { kind: 'cold' };

export function nextCase(
  cases: readonly Entry[] | null | undefined,
  opts: { plus: boolean; after?: string; coldOpen?: boolean },
): NextPick | null {
  const all = (cases ?? []).filter((c) => c.id !== opts.after);
  const owned = (c: Entry) => (c.locked !== undefined ? !c.locked : c.tier === 'free' || opts.plus);
  // W41 (P2#22): a tutorial left open never outranks a real case. Once the player has started any real case the old
  // tutorial session is not offered again ("YARIM KALAN DOSYA · İlk Nöbet" after closing a Plus case).
  const movedOn = all.some((c) => !c.tutorial && c.session) || (!!opts.after && !cases?.find((c) => c.id === opts.after)?.tutorial);
  const open = all.filter((c) => c.session?.status === 'active' && owned(c) && !(c.tutorial && movedOn))
    .sort((a, b) => (b.session?.updatedAt ?? 0) - (a.session?.updatedAt ?? 0))[0];
  if (open) return { kind: 'resume', id: open.id };
  const tutorial = all.find((c) => c.tutorial);
  if (tutorial && !tutorial.session && !opts.after && !all.some((c) => c.session)) return { kind: 'case', id: tutorial.id };
  const fresh = all.filter((c) => !c.session && !c.tutorial);
  const newestFirst = (list: Entry[]) => [...list].reverse();
  // today's order of the unplayed cases the player owns: (Plus: newest Plus first), then catalogue order
  const plusFirst = opts.plus ? newestFirst(fresh.filter((c) => c.tier === 'plus' && owned(c))) : [];
  const ownedFresh = [...plusFirst, ...fresh.filter((c) => owned(c) && !plusFirst.includes(c))];
  const closedReal = all.filter((c) => !c.tutorial && c.session?.status === 'closed').length + (opts.after && !cases?.find((c) => c.id === opts.after)?.tutorial ? 1 : 0);
  // W41 (P2#22): a Plus player who has closed a Plus case is past the gentle curve: offer the newest unplayed Plus case,
  // not the next free one ("NÄCHSTER FALL · Erster Schnee" right after Reperbanen)
  const tierOf = (id?: string) => (id ? cases?.find((c) => c.id === id)?.tier : undefined);
  const playedPlus = tierOf(opts.after) === 'plus' || all.some((c) => c.tier === 'plus' && c.session?.status === 'closed');
  if (closedReal < CURVE_CASES && !(opts.plus && playedPlus && plusFirst.length) && ownedFresh.some((c) => c.difficulty)) {
    const gentle = curveOrder(ownedFresh)[0];
    if (gentle) return { kind: 'case', id: gentle.id };
  }
  const next = ownedFresh[0];
  if (next) return { kind: 'case', id: next.id };
  const teaser = newestFirst(fresh.filter((c) => !owned(c)))[0];
  if (teaser) return { kind: 'teaser', id: teaser.id };
  if (opts.coldOpen) return { kind: 'cold' };
  const stars = (c: Entry) => c.bestStars ?? c.session?.stars ?? 0;
  const replay = all.filter((c) => !c.tutorial && owned(c) && c.session?.status === 'closed' && stars(c) < 3)
    .reduce<Entry | undefined>((best, c) => (!best || stars(c) < stars(best) ? c : best), undefined);
  return replay ? { kind: 'replay', id: replay.id } : null;
}
