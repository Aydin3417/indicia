// SERVER-ONLY. Entitlements are decided here, never by the client.
// Two ways in: (1) the app asks us to re-check after a purchase/restore and we ask RevenueCat
// directly with the secret key; (2) RevenueCat's webhook tells us about renewals and expirations.

export interface BillingConfig {
  /** RevenueCat secret API key (v1). Without it, verification is impossible. */
  revenueCatSecret?: string;
  /** value RevenueCat sends in the Authorization header of webhooks */
  webhookAuth?: string;
  entitlementId: string;
  /** local development only: allow a no-charge "purchase" so the paywall can be exercised */
  allowDevPurchases: boolean;
  /** W29-M: production — a webhook is acted on only through a RevenueCat re-fetch, never on its body alone */
  refuseUnverifiedWebhooks?: boolean;
}

export function billingFromEnv(env: Record<string, string | undefined>, dev: boolean): BillingConfig {
  return {
    revenueCatSecret: env.REVENUECAT_SECRET_KEY || undefined,
    webhookAuth: env.REVENUECAT_WEBHOOK_AUTH || undefined,
    entitlementId: env.REVENUECAT_ENTITLEMENT ?? 'plus',
    allowDevPurchases: dev && env.ALLOW_DEV_PURCHASES !== '0',
    refuseUnverifiedWebhooks: !dev,
  };
}

/** No expiry date (lifetime / promotional) is stored as this far-future timestamp. */
export const FOREVER = 8_640_000_000_000_000;

export interface EntitlementCheck {
  active: boolean;
  until: number | null;
  productId?: string;
}

/** Ask RevenueCat for the subscriber's current entitlement. */
export async function fetchEntitlement(cfg: BillingConfig, appUserId: string, now = Date.now()): Promise<EntitlementCheck> {
  if (!cfg.revenueCatSecret) throw new Error('RevenueCat is not configured');
  const res = await fetch(`https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`, {
    headers: { authorization: `Bearer ${cfg.revenueCatSecret}`, accept: 'application/json' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`revenuecat ${res.status}`);
  const body = (await res.json()) as { subscriber?: { entitlements?: Record<string, RcEntitlement>; subscriptions?: Record<string, RcSubscription> } };
  return entitlementFromSubscriber(body.subscriber?.entitlements ?? {}, cfg.entitlementId, now, body.subscriber?.subscriptions ?? {});
}

/** W29-M: erase the RevenueCat customer (account deletion). A 404 means it is already gone. */
export async function deleteSubscriber(cfg: BillingConfig, appUserId: string): Promise<void> {
  if (!cfg.revenueCatSecret) return;
  const res = await fetch(`https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`, {
    method: 'DELETE',
    headers: { authorization: `Bearer ${cfg.revenueCatSecret}`, accept: 'application/json' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok && res.status !== 404) throw new Error(`revenuecat ${res.status}`);
}

interface RcEntitlement { expires_date: string | null; product_identifier?: string; grace_period_expires_date?: string | null }
interface RcSubscription { expires_date?: string | null; grace_period_expires_date?: string | null; refunded_at?: string | null }

export function entitlementFromSubscriber(
  entitlements: Record<string, RcEntitlement>,
  entitlementId: string,
  now = Date.now(),
  subscriptions: Record<string, RcSubscription> = {},
): EntitlementCheck {
  const e = entitlements[entitlementId];
  if (!e) return { active: false, until: null };
  const sub = e.product_identifier ? subscriptions[e.product_identifier] : undefined;
  // a refunded purchase grants nothing, whatever the expiry says
  if (sub?.refunded_at) return { active: false, until: null, productId: e.product_identifier };
  let until = e.expires_date === null ? FOREVER : Date.parse(e.expires_date);
  // H3.5: a billing grace period keeps access until it ends
  for (const g of [e.grace_period_expires_date, sub?.grace_period_expires_date]) {
    if (g) until = Math.max(until, Date.parse(g));
  }
  return { active: until > now, until, productId: e.product_identifier };
}

export interface WebhookOutcome {
  userId: string;
  /** new expiry; null = entitlement ended now */
  until: number | null;
  type: string;
  productId?: string;
  /** for an ending: the end of the period the event is about (to ignore out-of-order deliveries) */
  expiredAt?: number;
}

const GRANTING = new Set(['INITIAL_PURCHASE', 'RENEWAL', 'UNCANCELLATION', 'PRODUCT_CHANGE', 'NON_RENEWING_PURCHASE', 'SUBSCRIPTION_EXTENDED', 'TEMPORARY_ENTITLEMENT_GRANT']);

/** RevenueCat ids that are not our users (anonymous SDK ids before logIn). */
const isOurUser = (id: unknown): id is string => typeof id === 'string' && id.length > 0 && id.length <= 128 && !id.startsWith('$RCAnonymousID');

/**
 * H3 (production path): which of our users an event is about. The event itself is not trusted for the outcome — the
 * service re-fetches each subscriber from RevenueCat. TRANSFER names both sides; aliases are included.
 */
export function webhookSubject(body: unknown): { type: string; userIds: string[] } | null {
  const event = (body as { event?: Record<string, unknown> })?.event;
  if (!event || typeof event.type !== 'string') return null;
  if (event.type === 'TEST') return null;
  const ids = new Set<string>();
  const add = (v: unknown) => { if (isOurUser(v)) ids.add(v); };
  add(event.app_user_id);
  add(event.original_app_user_id);
  for (const k of ['transferred_from', 'transferred_to', 'aliases']) {
    const list = event[k];
    if (Array.isArray(list)) list.forEach(add);
  }
  return ids.size ? { type: event.type, userIds: [...ids].slice(0, 10) } : null;
}

/**
 * Development / tests only (no RevenueCat secret): interpret the event body. An event must name our entitlement;
 * a refund (CANCELLATION with cancel_reason CUSTOMER_SUPPORT) ends access at once.
 */
export function interpretWebhook(cfg: BillingConfig, body: unknown): WebhookOutcome | null {
  const event = (body as { event?: Record<string, unknown> })?.event;
  if (!event || typeof event.type !== 'string' || typeof event.app_user_id !== 'string') return null;
  const ids = Array.isArray(event.entitlement_ids) ? (event.entitlement_ids as string[]) : [];
  // H3.4: an event without our entitlement never grants anything
  if (!ids.includes(cfg.entitlementId)) return null;
  const exp = typeof event.expiration_at_ms === 'number' ? event.expiration_at_ms : null;
  const grace = typeof event.grace_period_expiration_at_ms === 'number' ? event.grace_period_expiration_at_ms : null;
  const productId = typeof event.product_id === 'string' ? event.product_id : undefined;
  if (GRANTING.has(event.type)) return { userId: event.app_user_id, until: exp ?? FOREVER, type: event.type, productId };
  // billing trouble: access continues through the grace period
  if (event.type === 'BILLING_ISSUE' && grace) return { userId: event.app_user_id, until: grace, type: event.type, productId };
  // a refund ends access now
  if (event.type === 'CANCELLATION' && event.cancel_reason === 'CUSTOMER_SUPPORT') {
    return { userId: event.app_user_id, until: null, type: 'REFUND', productId };
  }
  // a plain cancellation keeps access until the period ends; RevenueCat sends EXPIRATION then
  if (event.type === 'EXPIRATION') return { userId: event.app_user_id, until: null, type: event.type, productId, ...(exp ? { expiredAt: exp } : {}) };
  return null;
}

/** Constant-time-ish comparison for the webhook secret. */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
