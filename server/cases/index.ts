// SERVER-ONLY. Case registry: every published case is validated, hashed and deep-frozen at load.
import type { CaseDefinition } from '../engine/types.ts';
import { kessler } from './kessler.ts';
import { FIRST_WATCH_ID, firstWatch } from './first-watch.ts';
import { fennick } from './fennick.ts';
import { voicemail } from './voicemail.ts';
import { meteorite } from './meteorite.ts';
import { nordbad } from './nordbad.ts';
import { skarvoy } from './skarvoy.ts';
import { reperbanen } from './reperbanen.ts';
import { kaigata } from './kaigata.ts';

/**
 * Until W37 Kessler stood first (the case list's default); the tutorial carries meta.tutorial (→ CaseSummary.tutorial).
 * Wave 7: "Ash and Glaze" (fennick-yard, arson) — the first Detective Plus case (meta.tier 'plus').
 * Wave 11: "The Voicemail" (skarnes-point, murder) — the second Plus case, listed after Ash and Glaze.
 * Wave 14: "Nothing Was Stolen" (meteorite-gallery, murder) — the third Plus case, listed after The Voicemail.
 * Wave 20: "First Snow" (nordbad-pier, murder) — the second free case. Listed last, so it is the newest release (the
 *   library's "new" badge) and, as the only unplayed free case after Kessler, a free player's next case (catalog.ts).
 * Wave 22: "Night Passage" (skarvoy-station, murder) — the fourth Plus case, the three-day flagship. Listed last: the
 *   newest release, and the first case offered to a Plus player.
 * Wave 24: "Return to Sender" (reperbanen-post, murder) — the fifth Plus case, two days, a game of chess by post. Listed
 *   last: the newest release, and the first case offered to a Plus player.
 * Wave 33: "The Last Request" (kaigata-radio, murder) — the sixth Plus case, two days, a poisoned flask on a live radio
 *   show. Listed last: the newest release, and the first case offered to a Plus player.
 * W37-C (DYNAMICS_AUDIT K-1): the free path climbs. The tutorial first, then First Snow (two days, the gentlest full
 *   case), then the Kessler Workshop (three days, the biggest); `nextCase()` takes free cases in this order. The Plus
 *   cases follow in release order, the newest last (the "new" badge and a Plus player's first offer).
 */
export const ALL_CASES: CaseDefinition[] = [firstWatch, nordbad, kessler, fennick, voicemail, meteorite, skarvoy, reperbanen, kaigata];

/** The tutorial ("İlk Nöbet / First Watch"); clients read CaseSummary.tutorial instead of this id. */
export const TUTORIAL_CASE_ID = FIRST_WATCH_ID;

function deepFreeze<T>(o: T): T {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o as Record<string, unknown>)) deepFreeze(v);
  }
  return o;
}

export async function hashCase(def: CaseDefinition): Promise<string> {
  const bytes = new TextEncoder().encode(JSON.stringify(def));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

export interface LockedCase {
  def: CaseDefinition;
  hash: string;
}

let registry: Map<string, LockedCase> | null = null;

export async function loadRegistry(validate: (d: CaseDefinition) => { ok: boolean; errors: string[] }): Promise<Map<string, LockedCase>> {
  if (registry) return registry;
  const map = new Map<string, LockedCase>();
  for (const def of ALL_CASES) {
    const report = validate(def);
    if (!report.ok) {
      // an invalid case is never playable
      console.error(`[cases] ${def.id} failed validation and is not published:\n  ${report.errors.join('\n  ')}`);
      continue;
    }
    map.set(def.id, { def: deepFreeze(def), hash: await hashCase(def) });
  }
  registry = map;
  return map;
}
