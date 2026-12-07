// W22-M: what a rank means. Pure (no React): node:test covers it (career.test.ts).
//
// Every promotion unlocks one small, visible, purely cosmetic perk. Nothing here touches the plan, the paywall or the
// game: inks colour the detective's own name, the stamp marks closed files in the dossier, the plate and the laurel
// dress the desk and the insignia.
import type { CaseRecordView, CommendationView, StarKey, VerdictOutcome } from '../../../shared/api';

export type InkId = 'graphite' | 'blueblack' | 'oxblood' | 'gold';
export type PerkId = 'graphite' | 'blueblack' | 'stamp' | 'plate' | 'oxblood' | 'laurel';

/** Index = Profile.rankIndex: the perk that rank unlocks. */
export const RANK_PERKS: PerkId[] = ['graphite', 'blueblack', 'stamp', 'plate', 'oxblood', 'laurel'];

/** The inks a pen can hold (dark ground readable). */
export const INKS: Record<InkId, { color: string; rank: number }> = {
  graphite: { color: '#E8E5DE', rank: 0 },
  blueblack: { color: '#9DB2D3', rank: 1 },
  oxblood: { color: '#C66E73', rank: 4 },
  gold: { color: '#C9AA6B', rank: 5 },
};

export const INK_ORDER: InkId[] = ['graphite', 'blueblack', 'oxblood', 'gold'];

/** Perks unlocked at a rank (all lower ranks' too). */
export const perksAt = (rankIndex: number): PerkId[] => RANK_PERKS.slice(0, Math.max(0, Math.min(RANK_PERKS.length - 1, rankIndex)) + 1);
export const hasPerk = (rankIndex: number, perk: PerkId) => perksAt(rankIndex).includes(perk);
export const inkUnlocked = (rankIndex: number, ink: InkId) => rankIndex >= INKS[ink].rank;
/** The perk a promotion to this rank brought (undefined for the first rank). */
export const perkFor = (rankIndex: number): PerkId | undefined => (rankIndex > 0 ? RANK_PERKS[rankIndex] : undefined);

/** The ink to write with: the chosen one if this rank has it, else the best one unlocked. */
export function inkFor(rankIndex: number, chosen: InkId | null | undefined): InkId {
  if (chosen && INKS[chosen] && inkUnlocked(rankIndex, chosen)) return chosen;
  return [...INK_ORDER].reverse().find((i) => inkUnlocked(rankIndex, i)) ?? 'graphite';
}

/** The stars the best run of a case left behind, in verdict order. Unknown detail (old saves): none named. */
export function missingStars(r: Pick<CaseRecordView, 'flags' | 'bestStars'>): StarKey[] {
  if (!r.flags) return [];
  return (['truth', 'proof', 'clock'] as StarKey[]).filter((k) => !r.flags![k]);
}

/** Pieces of the spoiler-free closing note: "Confession on day 2 · 4 lies on record". */
export function closingNote(r: Pick<CaseRecordView, 'outcome' | 'fewestDays' | 'lies'>): { outcome?: VerdictOutcome; day?: number; lies?: number } {
  return {
    ...(r.outcome ? { outcome: r.outcome } : {}),
    ...(r.fewestDays !== undefined ? { day: r.fewestDays } : {}),
    ...(r.lies ? { lies: r.lies } : {}),
  };
}

/**
 * Commendations earned by this investigation (the verdict's medal moment), in ladder order, except that the case's
 * sealed secret comes first: it is the rarest, and the moment shows only the first few (W23: it used to be cut).
 */
export const earnedBy = (list: readonly CommendationView[] | undefined, sessionId: string): CommendationView[] => {
  const mine = (list ?? []).filter((c) => c.earned && c.sessionId === sessionId);
  return [...mine.filter((c) => c.group === 'secret'), ...mine.filter((c) => c.group !== 'secret')];
};

/** The dossier's order: earned first (newest first), then the open ones, sealed secrets last. */
export function trophyOrder(list: readonly CommendationView[]): CommendationView[] {
  const earned = list.filter((c) => c.earned).sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
  const open = list.filter((c) => !c.earned && !c.sealed);
  const sealed = list.filter((c) => !c.earned && c.sealed);
  return [...earned, ...open, ...sealed];
}

/**
 * W37-D6 (A7): the best run's clue and lie tally, Obra Dinn's "fates" counter for a case ("Clues 13/27 · Lies 1/7").
 * Absent on servers that do not send it yet, and for a case with nothing to count. `complete` when both are full.
 */
export function replayTally(r: Pick<CaseRecordView, 'clues' | 'liesOf'>): { clues?: { found: number; total: number }; lies?: { found: number; total: number }; complete: boolean } | null {
  const ok = (x?: { found: number; total: number }) => (x && x.total > 0 ? { found: Math.min(x.found, x.total), total: x.total } : undefined);
  const clues = ok(r.clues);
  const lies = ok(r.liesOf);
  if (!clues && !lies) return null;
  const full = (x?: { found: number; total: number }) => !x || x.found >= x.total;
  return { ...(clues ? { clues } : {}), ...(lies ? { lies } : {}), complete: full(clues) && full(lies) };
}

/** Whether a "Reopen in Detective mode" challenge makes sense: closed, never won in Detective, nothing open. */
export const offerDetective = (r: Pick<CaseRecordView, 'detective' | 'openSessionId'>) => !r.detective && !r.openSessionId;
