// W29-M: the money path end to end over HTTP, with RevenueCat mocked: the fair lapse rule, what a client cannot do,
// family sharing / billing retry / grace / refund, the sync budget under retries, reinstall + restore, export, and
// account deletion reaching RevenueCat.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService, type ServiceOptions } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import { MemoryAnalytics } from '../analytics.ts';
import { billingFromEnv, entitlementFromSubscriber, FOREVER } from '../billing.ts';
import { createApp } from './app.ts';
import type { CaseSummary, Profile } from '../../shared/api.ts';

const SECRET = 'whsec_w29';
const PLUS_CASE = 'fennick-yard';
const offline = { provider: null, priceIn: 0, priceOut: 0 };

function harness(billing: ServiceOptions['billing'], extra: Partial<ServiceOptions> = {}) {
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w29m-')));
  const s = new GameService(store, offline, { perMinute: 1000, analytics: new MemoryAnalytics(), billing, ...extra });
  const app = createApp(s, { allowDevAuth: true });
  const call = async <T = unknown>(user: string, method: string, url: string, body?: unknown) => {
    const r = await app.request(url, {
      method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: r.status, json: (await r.json()) as T };
  };
  const hook = (event: Record<string, unknown>) => app.request('/webhooks/revenuecat', {
    method: 'POST', headers: { authorization: `Bearer ${SECRET}`, 'content-type': 'application/json' }, body: JSON.stringify({ event }),
  });
  return { s, store, app, call, hook };
}

/** RevenueCat's REST API, answered per app user id; records every call. */
async function withRevenueCat<T>(answer: (user: string, method: string) => { status?: number; body?: unknown }, fn: (calls: string[]) => Promise<T>): Promise<T> {
  const real = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (url: string, init?: RequestInit) => {
    const m = /subscribers\/([^/?]+)/.exec(String(url));
    const user = m ? decodeURIComponent(m[1]!) : '';
    const method = init?.method ?? 'GET';
    calls.push(`${method} ${user}`);
    const a = answer(user, method);
    return new Response(JSON.stringify(a.body ?? {}), { status: a.status ?? 200 });
  }) as typeof fetch;
  try {
    return await fn(calls);
  } finally {
    globalThis.fetch = real;
  }
}
const sub = (active: boolean, ent: Record<string, unknown> = {}, subscription: Record<string, unknown> = {}) => ({
  subscriber: {
    entitlements: { plus: { expires_date: new Date(Date.now() + (active ? 1 : -1) * 86400_000).toISOString(), product_identifier: 'indicia_plus_annual', ...ent } },
    subscriptions: { indicia_plus_annual: subscription },
  },
});

const devBilling = { entitlementId: 'plus', allowDevPurchases: true, webhookAuth: SECRET };
const prodBilling = billingFromEnv({ REVENUECAT_WEBHOOK_AUTH: SECRET }, false);

test('fair lapse rule: a Plus case opened while subscribed can be finished after Plus ends; nothing new can be started', async () => {
  const { call, hook } = harness(devBilling);
  const U = 'w29-lapse-0001';
  const until = Date.now() + 30 * 86400_000;
  await hook({ type: 'INITIAL_PURCHASE', app_user_id: `dev-${U}`, entitlement_ids: ['plus'], expiration_at_ms: until });
  const started = await call<{ sessionId: string }>(U, 'POST', '/sessions', { caseId: PLUS_CASE });
  assert.equal(started.status, 200);
  const sid = started.json.sessionId;
  assert.equal((await call(U, 'POST', `/sessions/${sid}/v2/assist`, { level: 'guided' })).status, 200);

  // the subscription lapses mid-case
  await hook({ type: 'EXPIRATION', app_user_id: `dev-${U}`, entitlement_ids: ['plus'], expiration_at_ms: until });
  assert.equal((await call<Profile>(U, 'GET', '/me')).json.plan, 'free');

  const cases = (await call<CaseSummary[]>(U, 'GET', '/cases')).json;
  const open = cases.find((c) => c.id === PLUS_CASE)!;
  assert.equal(open.locked, false, 'the open Plus case stays open to its player');
  assert.equal(open.session?.id, sid);
  assert.ok(cases.filter((c) => c.tier === 'plus' && c.id !== PLUS_CASE).every((c) => c.locked), 'every other Plus case is locked');

  // continuing works (progress kept), restarting / a new co-op room / another Plus case do not
  const again = await call<{ sessionId: string }>(U, 'POST', '/sessions', { caseId: PLUS_CASE });
  assert.equal(again.status, 200);
  assert.equal(again.json.sessionId, sid);
  assert.equal((await call(U, 'GET', `/sessions/${sid}/v2`)).status, 200);
  assert.equal((await call(U, 'POST', `/sessions/${sid}/v2/assist`, { level: 'detective' })).status, 200);
  assert.equal((await call(U, 'POST', '/sessions', { caseId: PLUS_CASE, restart: true })).status, 403);
  assert.equal((await call(U, 'POST', '/sessions', { caseId: PLUS_CASE, mode: 'coop' })).status, 403);
  const other = cases.find((c) => c.tier === 'plus' && c.id !== PLUS_CASE)!;
  assert.equal((await call(U, 'POST', '/sessions', { caseId: other.id })).status, 403);
});

test('the client cannot grant itself Plus (production configuration)', async () => {
  assert.equal(prodBilling.allowDevPurchases, false);
  assert.equal(prodBilling.refuseUnverifiedWebhooks, true);
  const { call, hook, store } = harness(prodBilling);
  const U = 'w29-cheat-0001';
  assert.equal((await call(U, 'POST', '/me/entitlement/sync', { devGrant: true })).status, 400);
  assert.equal((await call(U, 'POST', '/me/entitlement/dev-reset')).status, 404);
  // extra fields on the profile write are dropped
  await call(U, 'PUT', '/me', { displayName: 'Cheat', plan: 'plus', plusUntil: FOREVER });
  assert.equal((await call<Profile>(U, 'GET', '/me')).json.plan, 'free');
  assert.equal((await call(U, 'POST', '/sessions', { caseId: PLUS_CASE })).status, 403);
  // a correctly signed webhook body is not enough without the RevenueCat secret: 5xx, so RevenueCat retries later
  const r = await hook({ type: 'INITIAL_PURCHASE', app_user_id: `dev-${U}`, entitlement_ids: ['plus'], expiration_at_ms: Date.now() + 86400_000 });
  assert.equal(r.status, 500);
  assert.equal((await call<Profile>(U, 'GET', '/me')).json.plan, 'free');
  // a forged webhook is refused outright
  const forged = await harness(prodBilling).app.request('/webhooks/revenuecat', { method: 'POST', headers: { authorization: 'Bearer guess' }, body: '{}' });
  assert.equal(forged.status, 401);

  // joining a Plus room needs Plus too
  const H = 'w29-host-00001';
  await store.saveProfile({ userId: `dev-${H}`, displayName: 'Host', plan: 'plus', plusUntil: Date.now() + 86400_000, createdAt: Date.now() });
  const room = await call<{ roomCode: string }>(H, 'POST', '/sessions', { caseId: PLUS_CASE, mode: 'coop' });
  assert.equal(room.status, 200);
  assert.equal((await call(U, 'POST', '/rooms/join', { code: room.json.roomCode })).status, 403);
});

test('store states: family sharing, billing retry, grace period, expired, refund, lifetime', () => {
  const now = Date.now();
  const day = 86400_000;
  const iso = (ms: number) => new Date(ms).toISOString();
  // a subscription shared through Family Sharing is an active entitlement like any other
  assert.equal(entitlementFromSubscriber({ plus: { expires_date: iso(now + day), product_identifier: 'p', ownership_type: 'FAMILY_SHARED' } as never }, 'plus', now).active, true);
  // billing retry without a grace period: the period has ended → free (RevenueCat restores it on a successful retry)
  assert.equal(entitlementFromSubscriber({ plus: { expires_date: iso(now - 1000), product_identifier: 'p' } }, 'plus', now, { p: { billing_issues_detected_at: iso(now - day) } as never }).active, false);
  // billing retry inside the grace period → still Plus until the grace ends
  const g = entitlementFromSubscriber({ plus: { expires_date: iso(now - 1000), product_identifier: 'p' } }, 'plus', now, { p: { grace_period_expires_date: iso(now + 3 * day) } });
  assert.equal(g.active, true);
  assert.equal(g.until, Date.parse(iso(now + 3 * day)));
  assert.equal(entitlementFromSubscriber({ plus: { expires_date: iso(now - 1), product_identifier: 'p' } }, 'plus', now).active, false);
  assert.equal(entitlementFromSubscriber({ plus: { expires_date: iso(now + day), product_identifier: 'p' } }, 'plus', now, { p: { refunded_at: iso(now) } }).active, false);
  assert.deepEqual(entitlementFromSubscriber({ plus: { expires_date: null } }, 'plus', now), { active: true, until: FOREVER, productId: undefined });
  assert.equal(entitlementFromSubscriber({ other: { expires_date: iso(now + day) } }, 'plus', now).active, false);
});

test('the sync budget holds under a burst of retries: RevenueCat is asked at most 6 times a minute', async () => {
  const { call } = harness({ entitlementId: 'plus', allowDevPurchases: false, webhookAuth: SECRET, revenueCatSecret: 'sk_test' }, { limits: { syncsPerMinute: 6 } });
  const U = 'w29-burst-0001';
  await withRevenueCat(() => ({ body: sub(true) }), async (calls) => {
    const out = await Promise.all(Array.from({ length: 15 }, () => call(U, 'POST', '/me/entitlement/sync', {})));
    const ok = out.filter((r) => r.status === 200).length;
    assert.equal(ok, 6);
    assert.equal(out.filter((r) => r.status === 429).length, 9);
    assert.equal(calls.length, 6);
  });
});

test('reinstall / new phone: a fresh anonymous id gets Plus back through Restore (RevenueCat TRANSFER)', async () => {
  const { call, hook } = harness({ entitlementId: 'plus', allowDevPurchases: false, webhookAuth: SECRET, revenueCatSecret: 'sk_test' });
  const OLD = 'w29-old-device1';
  const NEW = 'w29-new-device1';
  // before: the old id has Plus
  await withRevenueCat((u) => ({ body: sub(u === `dev-${OLD}`) }), async () => {
    await hook({ type: 'INITIAL_PURCHASE', app_user_id: `dev-${OLD}` });
  });
  assert.equal((await call<Profile>(OLD, 'GET', '/me')).json.plan, 'plus');
  assert.equal((await call<Profile>(NEW, 'GET', '/me')).json.plan, 'free');
  // the player reinstalls: Restore re-sends the receipt under the new id and RevenueCat moves the subscription
  await withRevenueCat((u) => ({ body: sub(u === `dev-${NEW}`) }), async (calls) => {
    const restored = await call<Profile>(NEW, 'POST', '/me/entitlement/sync', {});
    assert.equal(restored.json.plan, 'plus', 'the app sees Plus straight after Restore');
    await hook({ type: 'TRANSFER', transferred_from: [`dev-${OLD}`], transferred_to: [`dev-${NEW}`] });
    assert.ok(calls.includes(`GET dev-${OLD}`));
  });
  assert.equal((await call<Profile>(OLD, 'GET', '/me')).json.plan, 'free', 'the abandoned id loses it');
  assert.equal((await call<Profile>(NEW, 'GET', '/me')).json.plan, 'plus');
  // Restore on an account that never bought anything: a plain "free", not an error
  await withRevenueCat(() => ({ body: { subscriber: { entitlements: {} } } }), async () => {
    const none = await call<Profile>('w29-never-bought', 'POST', '/me/entitlement/sync', {});
    assert.equal(none.status, 200);
    assert.equal(none.json.plan, 'free');
  });
});

test('development: Restore without a purchase reports the plan instead of failing', async () => {
  const { call } = harness(devBilling);
  const U = 'w29-devrestore1';
  const r = await call<Profile>(U, 'POST', '/me/entitlement/sync', {});
  assert.equal(r.status, 200);
  assert.equal(r.json.plan, 'free');
  assert.equal((await call<Profile>(U, 'POST', '/me/entitlement/sync', { devGrant: true })).json.plan, 'plus');
  assert.equal((await call<Profile>(U, 'POST', '/me/entitlement/sync', {})).json.plan, 'plus', 'a later re-check keeps the dev grant');
});

test('GET /me/export: everything kept under the id; shared rooms only as a summary', async () => {
  const { call, app } = harness(devBilling);
  const U = 'w29-export-0001';
  await call(U, 'PUT', '/me', { displayName: 'Aksoy' });
  const solo = (await call<{ sessionId: string }>(U, 'POST', '/sessions', { caseId: 'kessler-workshop' })).json.sessionId;
  await call(U, 'POST', `/sessions/${solo}/v2/travel`, { locationId: 'loc-workshop' });
  const room = (await call<{ sessionId: string }>(U, 'POST', '/sessions', { caseId: 'kessler-workshop', mode: 'coop' })).json.sessionId;
  const r = await call<{ userId: string; profile: { displayName: string; plan: string }; sessions: { id: string; state?: unknown }[]; dailyPlays: unknown[] }>(U, 'GET', '/me/export');
  assert.equal(r.status, 200);
  assert.equal(r.json.userId, `dev-${U}`);
  assert.equal(r.json.profile.displayName, 'Aksoy');
  assert.ok(r.json.sessions.find((x) => x.id === solo)?.state, 'a solo case comes with its full record');
  const shared = r.json.sessions.find((x) => x.id === room);
  assert.ok(shared && !('state' in shared), 'a shared room is other people’s data too: summary only');
  assert.ok(Array.isArray(r.json.dailyPlays));
  assert.equal((await app.request('/me/export')).status, 401);
});

test('account deletion also erases the RevenueCat customer; a RevenueCat outage does not block it', async () => {
  const { call, store } = harness({ entitlementId: 'plus', allowDevPurchases: false, webhookAuth: SECRET, revenueCatSecret: 'sk_test' });
  const U = 'w29-delete-0001';
  await call(U, 'PUT', '/me', { displayName: 'Gone' });
  await withRevenueCat(() => ({ status: 200 }), async (calls) => {
    assert.equal((await call(U, 'DELETE', '/me')).status, 200);
    assert.deepEqual(calls, [`DELETE dev-${U}`]);
  });
  assert.equal(await store.getProfile(`dev-${U}`), null);
  const V = 'w29-delete-0002';
  await call(V, 'PUT', '/me', { displayName: 'Also gone' });
  const warn = console.warn;
  console.warn = () => {};
  try {
    await withRevenueCat(() => ({ status: 503 }), async () => {
      assert.equal((await call(V, 'DELETE', '/me')).status, 200);
    });
  } finally {
    console.warn = warn;
  }
  assert.equal(await store.getProfile(`dev-${V}`), null);
});
