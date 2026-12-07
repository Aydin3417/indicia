// SERVER-ONLY. Case 006 — "First Snow" / "İlk Kar" (a winter bathing club, a drowning at the foot of the ladder on the
// night of the first snow, and the snow that remembers who walked where). Contains the full truth. All people, places
// and companies are fictional. Content lives in ./nordbad/*; this file assembles it.
import type { CaseDefinition } from '../engine/types.ts';
import { withDynamics } from './overlay.ts';
import { nordbadDynamics } from './nordbad/dynamics.ts';
import { briefing, meta, NORDBAD_ID, people, truth } from './nordbad/meta.ts';
import { suspects } from './nordbad/suspects.ts';
import { locations } from './nordbad/places.ts';
import { accusation, analyses, contradictions, evidence, hints, statements } from './nordbad/evidence.ts';
import { nordbadV2Layer } from './nordbad/v2.ts';

export { NORDBAD_ID };

export const nordbad: CaseDefinition = withDynamics({
  id: NORDBAD_ID,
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
  v2: nordbadV2Layer,
}, nordbadDynamics);
