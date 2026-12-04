// W29-M: the money path as plain functions — store purchase/restore, then the server's verdict — with the store and
// the API injected, so every edge case runs under Node (flow.test.ts). The app never decides it is Plus: a store
// "success" only makes us ask the server, which asks RevenueCat with the secret key (server/billing.ts).
import type { Plan, Store, StoreFailure } from './types';

export interface FlowDeps<P extends { plan: 'free' | 'plus' }> {
  store: Pick<Store, 'kind' | 'purchase' | 'restore'>;
  api: { syncEntitlement(devGrant?: boolean): Promise<P>; me(): Promise<P> };
  sleep?: (ms: number) => Promise<void>;
  /**
   * Waits between server checks after the store said yes. RevenueCat has normally seen the receipt by the time the
   * SDK resolves, but its API can lag a moment, and our server may be briefly unreachable. Kept short and few: the
   * sync budget is 6 a minute per player (server/service.ts Limits.syncsPerMinute).
   */
  confirmDelays?: number[];
}

export type BuyResult<P> =
  | { kind: 'active'; profile: P }
  /** the player closed the store sheet: say nothing */
  | { kind: 'cancelled' }
  /** Ask to Buy / deferred payment: nothing to confirm yet; Plus arrives by itself (webhook + SDK listener) */
  | { kind: 'pending' }
  | { kind: 'failed'; failure: StoreFailure }
  /** the store took the payment but the server has not confirmed it yet; keep checking (watchEntitlement) */
  | { kind: 'unconfirmed'; profile?: P };

export type RestoreResult<P> =
  | { kind: 'restored'; profile: P }
  | { kind: 'none'; profile: P }
  | { kind: 'failed'; failure?: StoreFailure; message?: string };

const realSleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const CONFIRM_DELAYS = [0, 1500, 4000];

/** Ask the server until it says Plus, a few times. Returns the last profile seen (undefined if every call failed). */
async function confirm<P extends { plan: 'free' | 'plus' }>(deps: FlowDeps<P>, devGrant: boolean): Promise<P | 'refused' | undefined> {
  const sleep = deps.sleep ?? realSleep;
  let last: P | undefined;
  for (const wait of deps.confirmDelays ?? CONFIRM_DELAYS) {
    if (wait) await sleep(wait);
    try {
      last = await deps.api.syncEntitlement(devGrant);
      if (last.plan === 'plus') return last;
    } catch (e) {
      const status = (e as { status?: number }).status ?? 0;
      // rate limited: stop asking; the listener / webhook path will finish the job
      if (status === 429) break;
      // the server will not take this kind of purchase at all (a test purchase against a production server)
      if (status >= 400 && status < 500) return 'refused';
    }
  }
  return last;
}

export async function buyPlan<P extends { plan: 'free' | 'plus' }>(deps: FlowDeps<P>, plan: Plan): Promise<BuyResult<P>> {
  let out;
  try {
    out = await deps.store.purchase(plan);
  } catch {
    out = { ok: false as const, failure: 'unknown' as const };
  }
  if (!out.ok) {
    if (out.failure === 'cancelled') return { kind: 'cancelled' };
    if (out.failure === 'pending') return { kind: 'pending' };
    return { kind: 'failed', failure: out.failure };
  }
  // the test store (development) asks for a no-charge grant, which only a development server accepts
  const profile = await confirm(deps, deps.store.kind === 'test');
  if (profile === 'refused') return { kind: 'failed', failure: 'unavailable' };
  if (profile?.plan === 'plus') return { kind: 'active', profile };
  return { kind: 'unconfirmed', ...(profile ? { profile } : {}) };
}

/**
 * Restore: the store re-sends this store account's receipts to RevenueCat under the *current* player id (RevenueCat
 * transfers an active subscription from an older id — a reinstall, a new phone, a deleted account — and sends a
 * TRANSFER webhook). Then the server re-checks. "Nothing to restore" is an answer, not an error.
 */
export async function restorePlan<P extends { plan: 'free' | 'plus' }>(deps: FlowDeps<P>): Promise<RestoreResult<P>> {
  let out;
  try {
    out = await deps.store.restore();
  } catch {
    out = { ok: false as const, failure: 'unknown' as const };
  }
  if (!out.ok) return { kind: 'failed', failure: out.failure };
  try {
    const profile = await deps.api.syncEntitlement(false);
    return profile.plan === 'plus' ? { kind: 'restored', profile } : { kind: 'none', profile };
  } catch (e) {
    return { kind: 'failed', message: e instanceof Error ? e.message : undefined };
  }
}

/**
 * After 'pending' or 'unconfirmed': look again a few times (cheap GET /me; the webhook is what flips the server).
 * Calls onPlus once Plus shows up. Returns a cancel function (the paywall closes → stop).
 */
export function watchEntitlement<P extends { plan: 'free' | 'plus' }>(
  api: { me(): Promise<P> },
  onPlus: (p: P) => void,
  opts: { delays?: number[]; sleep?: (ms: number) => Promise<void> } = {},
): () => void {
  let stopped = false;
  const sleep = opts.sleep ?? realSleep;
  (async () => {
    for (const wait of opts.delays ?? [5_000, 15_000, 30_000, 60_000, 120_000]) {
      await sleep(wait);
      if (stopped) return;
      try {
        const p = await api.me();
        if (stopped) return;
        if (p.plan === 'plus') { onPlus(p); return; }
      } catch {
        // offline for now: try at the next step
      }
    }
  })();
  return () => { stopped = true; };
}
