// SERVER-ONLY. Case 007 — "Night Passage" / "Gece Göçü" (a bird observatory on an island off Hallstedt, a warden who
// fell from her own lighthouse on a night of thrush migration, and a notebook in which everyone is a bird). Contains
// the full truth. All people, places and companies are fictional. Content lives in ./skarvoy/*; this file assembles it.
import type { CaseDefinition } from '../engine/types.ts';
import { withDynamics } from './overlay.ts';
import { skarvoyDynamics } from './skarvoy/dynamics.ts';
import { briefing, meta, SKARVOY_ID, people, truth } from './skarvoy/meta.ts';
import { suspects } from './skarvoy/suspects.ts';
import { locations } from './skarvoy/places.ts';
import { accusation, analyses, contradictions, evidence, hints, statements } from './skarvoy/evidence.ts';
import { skarvoyV2Layer } from './skarvoy/v2.ts';

export { SKARVOY_ID };

export const skarvoy: CaseDefinition = withDynamics({
  id: SKARVOY_ID,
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
  v2: skarvoyV2Layer,
}, skarvoyDynamics);
