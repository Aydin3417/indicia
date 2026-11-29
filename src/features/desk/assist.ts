// Wave 10: the assist level stream G adds to the view (gameplay.md item 5). "assisted" is today's behaviour (rings on
// hidden details, "N marked" / "N spots left" counts, labelled presses); "detective" shows none of that.
// The field's exact name and place are G's to decide; until the contract lands this reads the likely spots and
// defaults to assisted, so the UI works against both the old and the new server.
import type { InvestigationView } from '../../../shared/api';

export type AssistLevel = 'assisted' | 'detective';

export function assistOf(view: InvestigationView | null | undefined): AssistLevel {
  if (!view) return 'assisted';
  const v = view as unknown as { assist?: unknown; assistLevel?: unknown; case?: { assist?: unknown; assistLevel?: unknown }; settings?: { assist?: unknown } };
  const raw = v.assist ?? v.assistLevel ?? v.case?.assist ?? v.case?.assistLevel ?? v.settings?.assist;
  return raw === 'detective' ? 'detective' : 'assisted';
}

export const isDetective = (view: InvestigationView | null | undefined) => assistOf(view) === 'detective';
