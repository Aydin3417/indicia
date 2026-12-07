// W37-B (DYNAMICS_AUDIT B7, I-5): how the present sheet lays out the notebook's facts.
//
// Guided keeps the notebook's own drawer, grouped by person (a lie about yourself is usually broken by a fact filed
// under your own name, which is a fair help for a newcomer). Detective lays the facts out by the clock instead, with no
// person groups, so the right item is found by reasoning about time rather than by reading the suspect's own page.
// Facts the player pinned (D1, `src/state/notes.ts` once package D lands) always come first.

export type PresentSort = 'person' | 'time';

/** Which layout the present sheet opens on for this assist level. */
export function presentSort(assistLevel: 'guided' | 'detective' | undefined): PresentSort {
  return assistLevel === 'detective' ? 'time' : 'person';
}

export interface FactLike {
  id: string;
  time?: string;
  private?: boolean;
  found?: { day: number; minute: number };
}

export interface FactGroup<T> {
  key: 'pinned' | 'timed' | 'untimed';
  facts: T[];
}

/**
 * The Detective layout: pinned facts first (in pin order), then every timed fact on the clock, then the ones with no
 * time attached (in the order they were found). Private co-op notes are never presentable. Empty groups are left out.
 */
export function byTime<T extends FactLike>(facts: readonly T[], pins?: readonly string[]): FactGroup<T>[] {
  const open = facts.filter((f) => !f.private);
  const pinSet = new Set(pins ?? []);
  const pinned = (pins ?? []).map((id) => open.find((f) => f.id === id)).filter((f): f is T => !!f);
  const rest = open.filter((f) => !pinSet.has(f.id));
  const timed = rest.filter((f) => !!f.time).sort((a, b) => a.time!.localeCompare(b.time!) || foundOrder(a, b));
  const untimed = rest.filter((f) => !f.time).sort(foundOrder);
  const out: FactGroup<T>[] = [];
  if (pinned.length) out.push({ key: 'pinned', facts: pinned });
  if (timed.length) out.push({ key: 'timed', facts: timed });
  if (untimed.length) out.push({ key: 'untimed', facts: untimed });
  return out;
}

function foundOrder(a: FactLike, b: FactLike): number {
  if (!a.found || !b.found) return 0;
  return a.found.day - b.found.day || a.found.minute - b.found.minute;
}
