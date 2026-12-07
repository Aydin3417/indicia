// SERVER-ONLY. Case editions (wave 10, code review H1).
//
// A session used to be pinned to the SHA of the whole CaseDefinition, so fixing one Turkish typo stranded every open
// investigation. Now a session is pinned to the case's *logic hash*: the definition with every player-facing text
// (LocalText {en, tr}) replaced by its skeleton — the markup tokens that carry game logic ({{f-id|…}} document
// phrases, {blank} slots), in order. Pure text edits keep the hash, so open sessions simply continue with the new
// words. A structural edit (ids, accepts, breaks, clock, a new marked phrase) changes it; then the session loads the
// edition it started on from the store (`case_versions` on Supabase, `.data/editions` locally), saved when the
// first session on that edition began and by `npm run seed:cases` at deploy.
import type { CaseDefinition } from '../engine/types.ts';

const TOKEN = /\{\{\??[a-zA-Z0-9_-]+\||\{[a-zA-Z0-9_-]+\}/g;

const isLocalText = (v: unknown): v is { en: string; tr?: string } => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  // W33: `de` is text as well — adding German to a case must not change its logic skeleton
  return typeof (v as { en?: unknown }).en === 'string' && keys.every((k) => (k === 'en' || k === 'tr' || k === 'de') && typeof (v as Record<string, unknown>)[k] === 'string');
};

/** The definition with text replaced by its logic skeleton (exported for tests). */
export function logicSkeleton(v: unknown): unknown {
  if (isLocalText(v)) return `§${(v.en.match(TOKEN) ?? []).join('')}`;
  if (Array.isArray(v)) return v.map(logicSkeleton);
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(v).sort()) out[k] = logicSkeleton((v as Record<string, unknown>)[k]);
    return out;
  }
  return v;
}

async function sha(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

/** Edition key of a case: changes when its logic changes, not when its words do. Prefixed so it never equals a full hash. */
export async function logicHash(def: CaseDefinition): Promise<string> {
  return `L${(await sha(JSON.stringify(logicSkeleton(def)))).slice(0, 15)}`;
}

function deepFreeze<T>(o: T): T {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    for (const v of Object.values(o as Record<string, unknown>)) deepFreeze(v);
  }
  return o;
}

/** A stored edition comes back as plain JSON: freeze it like the registry does. */
export const freezeEdition = (def: CaseDefinition): CaseDefinition => deepFreeze(def);
