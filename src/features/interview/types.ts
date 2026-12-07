import type { InvestigationView, V2Event } from '../../../shared/api';
import type { Act, ActFailure, ActResult } from '../act';

export type { Act } from '../act';
export { isFailure } from '../act';
/** A refused action: the server's `{ error, code, reason }` (see src/features/act.ts). */
export type ActionFailure = ActFailure;
export type ActionResult = ActResult;

export interface InterviewScreenProps {
  view: InvestigationView;
  suspectId: string;
  act: Act;
  onExit: () => void;
  t: (key: string) => string;
  /**
   * W37-QA: the `interview_start` event when the desk opened the room just before navigating here (People tab, desk
   * chip). The screen replays its feedback once (an `openingIf` greeting moved patience: "braced" / "ready to talk").
   */
  startEvent?: V2Event | null;
}
