// Wave 10: the viewer's assist level in this session (view.assistLevel, set with POST /v2/assist). "assisted" is the
// guided desk (rings on hidden details, "N marked" / "N spots left" counts, labelled presses); "detective" shows none.
import type { InvestigationView } from '../../../shared/api';

export type AssistLevel = 'assisted' | 'detective';

export function assistOf(view: InvestigationView | null | undefined): AssistLevel {
  return view?.assistLevel === 'detective' ? 'detective' : 'assisted';
}

export const isDetective = (view: InvestigationView | null | undefined) => assistOf(view) === 'detective';
