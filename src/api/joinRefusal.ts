import { ApiFailure } from './retry';

/**
 * W31 (RC1-15): the server's refusal to a join is English ("This case requires Detective Plus."); this picks the
 * player's-language line for it, and says whether the paywall is the way through. null = not a refusal we know
 * (a dead line, a server error): the caller keeps its own fallback.
 */
export function joinRefusal(e: unknown): { key: string; vars?: Record<string, string | number>; paywall: boolean } | null {
  if (!(e instanceof ApiFailure)) return null;
  if (e.code === 'not_found') return { key: 'join.notFound', paywall: false };
  switch (e.reason) {
    case 'plus': return { key: 'join.plus', paywall: true };
    case 'locked': return { key: 'join.roomLocked', paywall: false };
    case 'full': return { key: 'join.full', vars: { n: 6 }, paywall: false };
    case 'not_open': return { key: 'join.closed', paywall: false };
    case 'edition': return { key: 'join.edition', paywall: false };
    default: return null;
  }
}
