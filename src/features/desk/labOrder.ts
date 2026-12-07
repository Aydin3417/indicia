/**
 * W26-F (PLAYTEST_V13): the lab's "Can be sent" list keeps its order while the player works. The view lists jobs in
 * notebook order, so a job that a confirmation unlocks used to land between the others and push the row under the
 * finger down (a playtester sent the caddy instead of the phone list). Jobs already on screen keep their order; a
 * newly opened job leads the list, marked new (W37-D3), until it is sent.
 */

export type LabOrder = { order: string[]; fresh: string[] };

/**
 * `prev` is what was shown before (undefined on the first look: everything is taken as it comes, nothing is new).
 * Ids no longer available drop out; their neighbours close ranks but do not swap.
 */
export function stableLabOrder(prev: LabOrder | undefined, ids: readonly string[]): LabOrder {
  if (!prev) return { order: [...ids], fresh: [] };
  const now = new Set(ids);
  const kept = prev.order.filter((id) => now.has(id));
  const added = ids.filter((id) => !prev.order.includes(id));
  const fresh = [...prev.fresh.filter((id) => now.has(id)), ...added];
  // W37-D3 (V13, L-2): a job opened since the last look leads the list with its NEW mark (newest first), so the one a
  // confirmation just unlocked is the first row, not one more row among the others; the rest keep their places
  const lead = [...fresh].reverse();
  return { order: [...lead, ...kept.filter((id) => !fresh.includes(id))], fresh };
}

/** Per session, for this app run, so leaving the desk and coming back keeps the same order and the same marks. */
const memo = new Map<string, LabOrder>();

export function labOrderFor(sessionId: string, ids: readonly string[]): LabOrder {
  const next = stableLabOrder(memo.get(sessionId), ids);
  memo.set(sessionId, next);
  return next;
}
