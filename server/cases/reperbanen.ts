// SERVER-ONLY. Case 008 — "Return to Sender" / "Göndericiye İade" (a retired schoolmaster on Reperbanen who played chess
// by post with Gdańsk for forty-one years, found dead by his stove, and a card to Gdańsk that answers a move he never
// read). Contains the full truth. All people, places and companies are fictional. Content lives in ./reperbanen/*; this
// file assembles it.
import type { CaseDefinition } from '../engine/types.ts';
import { withDynamics } from './overlay.ts';
import { reperbanenDynamics } from './reperbanen/dynamics.ts';
import { briefing, meta, people, REPERBANEN_ID, truth } from './reperbanen/meta.ts';
import { suspects } from './reperbanen/suspects.ts';
import { locations } from './reperbanen/places.ts';
import { accusation, analyses, contradictions, evidence, hints, statements } from './reperbanen/evidence.ts';
import { reperbanenV2Layer } from './reperbanen/v2.ts';

export { REPERBANEN_ID };

export const reperbanen: CaseDefinition = withDynamics({
  id: REPERBANEN_ID,
  version: 1,
  meta,
  briefing,
  truth,
  people,
  suspects,
  locations,
  evidence,
  analyses,
  statements,
  contradictions,
  accusation,
  hints,
  v2: reperbanenV2Layer,
}, reperbanenDynamics);
