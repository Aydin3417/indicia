// W41-C1: what the finale remembers and how the accused answers a miss. React-free (memory.test.ts).
import type { Composure, FinaleRoundView, SuspectV2View } from '../../../shared/api';

const STAGES: Composure[] = ['composed', 'uneasy', 'strained', 'breaking'];

/**
 * W41-C1 (P1#3): where the accused's face starts in the finale: how far the interview took them (their composure at
 * the end of it, or one stage per claim broken, the more of the two), held at "strained" until the last round.
 */
export function finaleFloor(sus: Pick<SuspectV2View, 'composure' | 'topics'> | undefined, lastRound: boolean): Composure {
  if (!sus) return 'composed';
  const broken = sus.topics.reduce((n, tp) => n + tp.claims.filter((c) => c.status === 'broken').length, 0);
  const byClaims = Math.min(STAGES.length - 1, broken);
  const i = Math.max(STAGES.indexOf(sus.composure), byClaims);
  return STAGES[Math.min(i, lastRound ? STAGES.length - 1 : STAGES.length - 2)];
}

/**
 * W41-C1 (P1#3): a round whose lie the interview already broke (engine W41-E `onRecord`): the claim as it was struck
 * and the piece that answers it (`answer`, else `itemId`). Absent on an older server, or `used`: nothing is shown.
 */
export function onRecordOf(round: FinaleRoundView): { claim: string; itemId: string; label?: string } | null {
  // W41-E: { claimId, claim, answer, itemId?, itemLabel?, caught?, used? }; `answer` is what wins the round
  const r = (round as FinaleRoundView & { onRecord?: { claim?: string; answer?: string; itemId?: string; itemLabel?: string; used?: boolean } | null }).onRecord;
  const id = r?.answer ?? r?.itemId;
  return r && r.claim && id && !r.used ? { claim: r.claim, itemId: id, label: r.itemLabel } : null;
}

/**
 * W41-C1 (P1#8, P2#14): what the accused says to a wrong answer. The engine's line for this miss when it sends one
 * (the event's `line` when it is not the defence again, or the round's optional `miss` / `missLine`), otherwise a short line from the client's pool,
 * fixed per round and try so a retry does not repeat the first.
 */
export function missLineOf(round: FinaleRoundView | null, defence: string, eventLine: string | undefined, pool: readonly string[], n: number, triesLeft: number, eventMiss?: string): string {
  const r = (round ?? {}) as Partial<FinaleRoundView> & { miss?: string; missLine?: string };
  // an engine that has no miss line repeats the defence as the event's line: that is not a reaction
  const said = eventLine?.trim() && eventLine.trim() !== defence.trim() ? eventLine.trim() : undefined;
  // W41-E: `V2Event.missLine` / `FinaleRoundView.missLine` come first
  const own = eventMiss?.trim() || r.missLine?.trim() || said || r.miss?.trim();
  if (own) return own;
  return pool.length ? pool[(n * 3 + (2 - triesLeft)) % pool.length] : '';
}
