// SERVER-ONLY. Case 009 — "The Last Request" / "Son İstek" (a stand-in newsreader dies live on Night Requests at Radio
// Hallstedt, drinking the host's honey tea; the poison was ground into her honey at home, and it was meant for her).
// Contains the full truth. All people, places and companies are fictional. Content lives in ./kaigata/*; this file
// assembles it.
import type { CaseDefinition } from '../engine/types.ts';
import { withDynamics } from './overlay.ts';
import { kaigataDynamics } from './kaigata/dynamics.ts';
import { briefing, KAIGATA_ID, meta, people, truth } from './kaigata/meta.ts';
import { suspects } from './kaigata/suspects.ts';
import { locations } from './kaigata/places.ts';
import { accusation, analyses, contradictions, evidence, hints, statements } from './kaigata/evidence.ts';
import { kaigataV2Layer } from './kaigata/v2.ts';

export { KAIGATA_ID };

export const kaigata: CaseDefinition = withDynamics({
  id: KAIGATA_ID,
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
  v2: kaigataV2Layer,
}, kaigataDynamics);
