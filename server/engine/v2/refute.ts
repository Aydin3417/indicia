// SERVER-ONLY. Wave 10 (gameplay review §3): which items disprove a claim, by the case's own data.
// Being right must never be punished: an item that the case says refutes a claim either breaks it (a `breaks` route)
// or, at worst, is "caught" — a zero-cost, patience-free resist that notes the lie for the confrontation.
import type { CaseDefinition } from '../types.ts';
import { indexOf, type ClaimRef } from './state.ts';

const cache = new WeakMap<CaseDefinition, Map<string, Set<string>>>();

/**
 * Items (fact / evidence / deduction ids) that disprove a claim, from:
 *  · the claim's own `breaks` (any route) and its explicit `refutedBy`;
 *  · `def.contradictions` whose statement is recorded by the claim's tier (the evidence named there);
 *  · finale rounds whose `refutes` names a statement of the claim's tier (every item the round accepts).
 */
export function refutersOf(def: CaseDefinition, claimId: string): Set<string> {
  let all = cache.get(def);
  if (!all) {
    all = build(def);
    if (Object.isFrozen(def)) cache.set(def, all);
  }
  return all.get(claimId) ?? new Set();
}

function build(def: CaseDefinition): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  const byStatement = new Map<string, Set<string>>();
  const add = (st: string, ids: string[]) => {
    const set = byStatement.get(st) ?? new Set<string>();
    ids.forEach((i) => set.add(i));
    byStatement.set(st, set);
  };
  for (const c of def.contradictions) add(c.statementId, [c.evidenceId]);
  for (const r of def.v2?.finale.rounds ?? []) for (const st of r.refutes ?? []) add(st, [...r.accept, ...(r.pair?.accept ?? [])]);
  for (const [id, ref] of indexOf(def).claims) {
    const set = new Set<string>();
    for (const b of ref.claim.breaks ?? []) b.by.forEach((i) => set.add(i));
    ref.claim.refutedBy?.forEach((i) => set.add(i));
    for (const st of ref.topic.tiers[ref.tier]?.statements ?? []) byStatement.get(st)?.forEach((i) => set.add(i));
    out.set(id, set);
  }
  return out;
}

/** The claim can be broken with this item (some `breaks` route names it), requirements aside. */
export const breaksWith = (ref: ClaimRef, itemId: string) => (ref.claim.breaks ?? []).some((b) => b.by.includes(itemId));

/** No later tier to break to: a lie kept for the confrontation (a refuting item is "caught", never dismissed). */
export const lastTier = (ref: ClaimRef) => ref.tier >= ref.topic.tiers.length - 1;
