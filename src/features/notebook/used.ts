// W37-D1: which notebook items the player has already spent. React-free (used.test.ts).
//
// An item is "used" once it did its work in this case:
//   · it broke or caught a claim in an interview (the player's present line, answered with outcome `break` / `caught`;
//     the engine writes that outcome on the suspect's answer, or on the present line itself when nothing follows), or
//   · it filled a blank of a confirmed deduction (`blanks[].filled` of a fact / evidence blank).
// Used items stay in the notebook (they can be shown again), they only recede, so the eye goes to what is still unspent.
import type { DeductionView, InterviewLineView } from '../../../shared/api';

type Source = {
  suspects: readonly { log: readonly InterviewLineView[] }[];
  deductions: readonly Pick<DeductionView, 'status' | 'blanks'>[];
};

const LANDED = new Set(['break', 'caught']);

/** Ids (facts, evidence, confirmed deductions shown to a suspect) that already broke a claim or proved a deduction. */
export function usedItems(view: Source): Set<string> {
  const out = new Set<string>();
  for (const sus of view.suspects ?? []) {
    let shown: string | undefined;
    for (const line of sus.log ?? []) {
      if (line.from === 'player') {
        shown = line.action === 'present' ? line.itemId : undefined;
        if (shown && line.outcome && LANDED.has(line.outcome)) out.add(shown);
        continue;
      }
      if (shown && line.outcome && LANDED.has(line.outcome)) out.add(shown);
    }
  }
  for (const d of view.deductions ?? []) {
    if (d.status !== 'confirmed') continue;
    for (const b of d.blanks ?? []) if (b.filled && (b.type === 'fact' || b.type === 'evidence')) out.add(b.filled);
  }
  return out;
}

/** Pinned first (in pin order), then the rest in the order given. Stable; never drops or repeats an item. */
export function pinFirst<T>(items: readonly T[], idOf: (x: T) => string, pins: ReadonlySet<string> | readonly string[]): T[] {
  const order = Array.isArray(pins) ? pins : [...(pins as ReadonlySet<string>)];
  if (!order.length) return [...items];
  const rank = new Map(order.map((id, i) => [id, i] as const));
  const pinned = items.filter((x) => rank.has(idOf(x))).sort((a, b) => rank.get(idOf(a))! - rank.get(idOf(b))!);
  return [...pinned, ...items.filter((x) => !rank.has(idOf(x)))];
}
