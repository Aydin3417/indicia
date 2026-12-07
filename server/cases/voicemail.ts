// SERVER-ONLY. Case 004 — "The Voicemail" / "Sesli Mesaj" (a murder made to look like a fall). Contains the full truth.
// All people, places and companies are fictional. Content lives in ./voicemail/*; this file assembles it.
import type { CaseDefinition } from '../engine/types.ts';
import { withDynamics } from './overlay.ts';
import { voicemailDynamics } from './voicemail/dynamics.ts';
import { briefing, meta, people, truth, VOICEMAIL_ID } from './voicemail/meta.ts';
import { suspects } from './voicemail/suspects.ts';
import { locations } from './voicemail/places.ts';
import { accusation, analyses, contradictions, evidence, hints, statements } from './voicemail/evidence.ts';
import { voicemailV2Layer } from './voicemail/v2.ts';

export { VOICEMAIL_ID };

export const voicemail: CaseDefinition = withDynamics({
  id: VOICEMAIL_ID,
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
  v2: voicemailV2Layer,
}, voicemailDynamics);
