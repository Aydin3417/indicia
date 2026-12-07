// SERVER-ONLY. Small authoring helpers for bilingual case content.
import type { LocalText } from '../engine/types.ts';

/** A player-facing string in each language. Write each side natively; never translate word for word. `de` (W33) may be
 *  missing in a case that is not yet German: such a case is shown in English as a whole. */
export const L = (en: string, tr: string, de?: string): LocalText => (de === undefined ? { en, tr } : { en, tr, de });
