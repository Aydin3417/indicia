// SERVER-ONLY. Case 005 — "Nothing Was Stolen" / "Hiçbir Şey Çalınmadı" (a staged break-in, a forged meteorite, then a
// murder made to look like an accident). Contains the full truth. All people, places and companies are fictional.
// Content lives in ./meteorite/*; this file assembles it.
import type { CaseDefinition } from '../engine/types.ts';
import { withDynamics } from './overlay.ts';
import { meteoriteDynamics } from './meteorite/dynamics.ts';
import { briefing, meta, METEORITE_ID, people, truth } from './meteorite/meta.ts';
import { suspects } from './meteorite/suspects.ts';
import { locations } from './meteorite/places.ts';
import { accusation, analyses, contradictions, evidence, hints, statements } from './meteorite/evidence.ts';
import { meteoriteV2Layer } from './meteorite/v2.ts';

export { METEORITE_ID };

export const meteorite: CaseDefinition = withDynamics({
  id: METEORITE_ID,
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
  v2: meteoriteV2Layer,
}, meteoriteDynamics);
