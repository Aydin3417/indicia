// W37-D1: the player's own marks on the notebook, for every screen that lists notebook items.
//
// Pins are the player's (long-press a finding or an evidence bag); they are kept per session in prefs and float to the
// top of the notebook, the deduction book's hand of cards and (package B) the interview's present sheet. "Used" is
// derived from the view (src/features/notebook/used.ts). Package B only imports from here:
//
//   import { usePins, pinFirst, usedItems } from '../../state/notes';
//   const pins = usePins(view.sessionId);              // ReadonlySet<string>
//   const list = pinFirst(facts, (f) => f.id, pins);   // pinned first, the rest as they were
//   const spent = usedItems(view);                     // Set<string>
import { useMemo } from 'react';
import { usePrefs } from './prefs';

export { pinFirst, usedItems } from '../features/notebook/used';

const NONE: readonly string[] = [];

/** The ids pinned in this session, in the order they were pinned (outside React). */
export function pinsOf(sessionId: string): readonly string[] {
  return usePrefs.getState().pins?.[sessionId] ?? NONE;
}

/** The pinned ids of a session as a set; re-renders when a pin changes. Empty until prefs have hydrated. */
export function usePins(sessionId: string | undefined): ReadonlySet<string> {
  const list = usePrefs((p) => (sessionId ? p.pins?.[sessionId] : undefined) ?? NONE);
  return useMemo(() => new Set(list), [list]);
}

/** The pinned ids of a session in pin order (for `pinFirst`); re-renders when a pin changes. */
export function usePinList(sessionId: string | undefined): readonly string[] {
  return usePrefs((p) => (sessionId ? p.pins?.[sessionId] : undefined) ?? NONE);
}

/** Pin or unpin one item. */
export function togglePin(sessionId: string, id: string): void {
  usePrefs.getState().togglePin(sessionId, id);
}
