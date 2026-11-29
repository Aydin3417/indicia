// Wave 10 (platform): concurrency across instances, no writes on GET, editions, webhook re-fetch, JWT verification,
// account deletion, limits, the AI call outside the lock.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService, type ServiceOptions } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import type { SessionRecord, Store } from '../store/store.ts';
import { MemoryAnalytics } from '../analytics.ts';
import { createApp } from './app.ts';
import { authenticateToken, resetJwksCache, supabaseUserDeleter, verifySupabaseJwt, type AuthConfig, type JsonWebKeySet } from './auth.ts';
import { kessler } from '../cases/kessler.ts';
import type { GatewayConfig, Provider } from '../ai/gateway.ts';
import type { InvestigationView, Profile, V2Response } from '../../shared/api.ts';

const offline: GatewayConfig = { provider: null, priceIn: 0, priceOut: 0 };
const tmpStore = () => new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-plat-')));
const make = (store: Store = tmpStore(), opts: Partial<ServiceOptions> = {}, ai: GatewayConfig = offline) => {
  const analytics = new MemoryAnalytics();
  return { s: new GameService(store, ai, { perMinute: 1000, analytics, ...opts }), analytics, store };
};

const HOST = 'dev-plat-host-01';
const GUEST = 'dev-plat-guest-1';

/** Counts writes and can slow every read down (a wide race window, like PostgREST round-trips). */
function instrument(store: Store, readDelayMs = 0) {
  const counts = { saveSession: 0, conflicts: 0 };
  const proxy = new Proxy(store, {
    get(target, prop, recv) {
      const v = Reflect.get(target, prop, recv);
      if (typeof v !== 'function') return v;
      if (prop === 'saveSession') {
        return async (rec: SessionRecord) => {
          counts.saveSession += 1;
          try {
            return await v.call(target, rec);
          } catch (e) {
            counts.conflicts += 1;
            throw e;
          }
        };
      }
      if (prop === 'getSession' && readDelayMs) {
        return async (id: string) => { const r = await v.call(target, id); await new Promise((ok) => setTimeout(ok, readDelayMs)); return r; };
      }
      return v.bind(target);
    },
  });
  return { store: proxy as Store, counts };
}

// ───────────────────────────── C4

test('C4: two instances acting on one co-op session at once lose nothing (rev conflicts are retried)', async () => {
  const shared = tmpStore();
  const { store: slow, counts } = instrument(shared, 25);
  // two GameService instances = two Edge isolates: separate mutexes, one database
  const a = make(slow).s;
  const b = make(slow).s;
  const { sessionId, roomCode } = await a.startSession(HOST, 'kessler-workshop', false, 'coop');
  await b.joinRoom(GUEST, roomCode!);
  await a.travel(HOST, sessionId, 'loc-workshop');
  await b.travel(GUEST, sessionId, 'loc-workshop');
  const before = (await shared.getSession(sessionId))!.state.version;
  await Promise.all([
    a.inspectZone(HOST, sessionId, 'z-toolwall'),
    b.inspectZone(GUEST, sessionId, 'z-bench'),
    a.viewV2(GUEST, sessionId), // a GET racing both
    b.viewV2(HOST, sessionId),
  ]);
  const after = (await shared.getSession(sessionId))!;
  assert.equal(after.state.version, before + 2, 'both actions landed');
  assert.ok(counts.conflicts >= 1, 'the race really happened (and was retried)');
  const v = await a.viewV2(HOST, sessionId);
  assert.equal(v.clock.spent, 100, 'two journeys (30 each) and both inspections (20 each) are on the team clock');
  assert.ok(v.notebook.evidence.some((e) => e.id === 'ev-mallet'), "the host's find from the tool wall is in the shared notebook");
});

test('C4: a GET never writes the session state', async () => {
  const { store, counts } = instrument(tmpStore());
  const { s } = make(store);
  const { sessionId } = await s.startSession(HOST, 'kessler-workshop', false);
  await s.travel(HOST, sessionId, 'loc-workshop');
  const n = counts.saveSession;
  await s.viewV2(HOST, sessionId);
  await s.viewV2(HOST, sessionId);
  await s.pulse(HOST, sessionId);
  await s.listCases(HOST);
  await s.profile(HOST);
  assert.equal(counts.saveSession, n, 'no saves on reads');
});

test('C4: "new" marks still move per viewer without writing the state', async () => {
  const { s } = make();
  const { sessionId } = await s.startSession(HOST, 'kessler-workshop', false);
  await s.travel(HOST, sessionId, 'loc-workshop');
  const r = await s.inspectZone(HOST, sessionId, 'z-body');
  const id = r.event.newEvidence?.[0] ?? r.view.notebook.evidence[0]?.id;
  assert.ok(id);
  assert.ok((await s.viewV2(HOST, sessionId)).notebook.evidence.find((e) => e.id === id)?.isNew, 'new on the first look');
  assert.ok(!(await s.viewV2(HOST, sessionId)).notebook.evidence.find((e) => e.id === id)?.isNew, 'seen after it');
});

// ───────────────────────────── H1

test('H1: a session opened on an older edition keeps running on that edition; a lost edition is refused clearly', async () => {
  const { s, store } = make();
  const { sessionId } = await s.startSession(HOST, 'kessler-workshop', false);
  const rec = (await store.getSession(sessionId))!;
  // pretend the case changed after this session began: pin it to an edition that is only in the store
  const old = JSON.parse(JSON.stringify(kessler));
  old.meta.title = { en: 'The Kessler Workshop (first edition)', tr: 'Kessler Atölyesi (ilk baskı)' };
  await store.putEdition(old, 'Lold-edition-01');
  rec.state.caseHash = 'Lold-edition-01';
  await store.saveSession(rec);
  const v = await s.travel(HOST, sessionId, 'loc-workshop');
  assert.equal(v.event.ok, true, 'the old edition still plays');
  assert.equal((await s.listCases(HOST)).find((c) => c.id === 'kessler-workshop')?.session?.id, sessionId, 'and is offered for resuming');

  const lost = (await store.getSession(sessionId))!;
  lost.state.caseHash = 'Lgone';
  await store.saveSession(lost);
  await assert.rejects(() => s.travel(HOST, sessionId, 'loc-office'), (e: { code?: string }) => e.code === 'conflict');
  assert.ok(!(await s.profile(HOST)).history.some((h) => h.sessionId === sessionId), 'an unplayable session is not listed');
});

test('C2/H1: the first session on an edition stores it (and the case row)', async () => {
  const { s, store } = make();
  await s.startSession(HOST, 'first-watch', false);
  const editions = (await import('node:fs')).readdirSync(path.join((store as unknown as { root: string }).root, 'editions', 'first-watch'));
  assert.equal(editions.length, 1);
  assert.match(editions[0], /^L[0-9a-f]{15}\.json$/);
});

// ───────────────────────────── M2 / M3

test('M2: parallel free questions cannot slip past the daily allowance', async () => {
  const { s, store } = make();
  const { sessionId } = await s.startSession(HOST, 'kessler-workshop', false);
  await s.interviewStart(HOST, sessionId, 'jonas');
  const day = new Date().toISOString().slice(0, 10);
  for (let i = 0; i < 77; i++) await store.incrementQuestions(HOST, day);
  const out = await Promise.allSettled(Array.from({ length: 6 }, (_, i) => s.ask(HOST, sessionId, 'jonas', `Where were you at ${i}?`)));
  assert.equal(out.filter((o) => o.status === 'fulfilled').length, 3, 'exactly the 3 left');
  assert.equal(await store.countQuestions(HOST, day), 80);
});

test('M2: room joins are limited per player', async () => {
  const { s } = make(tmpStore(), { limits: { joinsPerMinute: 3 } });
  const app = createApp(s, { allowDevAuth: true });
  const codes: number[] = [];
  for (let i = 0; i < 5; i++) {
    const r = await app.request('/rooms/join', { method: 'POST', headers: { authorization: 'Bearer dev.plat-joiner-01', 'content-type': 'application/json' }, body: JSON.stringify({ code: 'ABCDEF' }) });
    codes.push(r.status);
  }
  assert.deepEqual(codes, [404, 404, 404, 429, 429]);
});

test('M3: a slow model call does not hold the session lock', async () => {
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  const provider: Provider = {
    name: 'slow', model: 'slow-1',
    async json() {
      await gate;
      return { data: { topicIds: [], tone: 'neutral' }, inputTokens: 1, outputTokens: 1 };
    },
  };
  const { s } = make(tmpStore(), {}, { provider, priceIn: 0, priceOut: 0 });
  const { sessionId, roomCode } = await s.startSession(HOST, 'kessler-workshop', false, 'coop');
  await s.joinRoom(GUEST, roomCode!);
  await s.interviewStart(HOST, sessionId, 'jonas');
  const asking = s.ask(HOST, sessionId, 'jonas', 'Where were you?');
  await new Promise((r) => setTimeout(r, 20));
  const travel = await Promise.race([s.travel(GUEST, sessionId, 'loc-workshop'), new Promise((r) => setTimeout(() => r('blocked'), 2000))]);
  assert.notEqual(travel, 'blocked', "a teammate's action is not stuck behind the model");
  release();
  const asked = await asking;
  assert.equal(asked.event.ok, true);
});

// ───────────────────────────── H3

const SECRET = 'whsec_platform';
const rcAnswer = (active: boolean, extra: Record<string, unknown> = {}) => ({
  subscriber: {
    entitlements: { plus: { expires_date: new Date(Date.now() + (active ? 1 : -1) * 86400_000).toISOString(), product_identifier: 'indicia_plus_monthly' } },
    subscriptions: { indicia_plus_monthly: { ...extra } },
  },
});

async function withRevenueCat<T>(answers: Record<string, unknown>, fn: (asked: string[]) => Promise<T>, status = 200): Promise<T> {
  const real = globalThis.fetch;
  const asked: string[] = [];
  globalThis.fetch = (async (url: string) => {
    const m = /subscribers\/([^?]+)/.exec(String(url));
    const user = m ? decodeURIComponent(m[1]) : '';
    asked.push(user);
    return new Response(JSON.stringify(answers[user] ?? { subscriber: { entitlements: {} } }), { status });
  }) as typeof fetch;
  try {
    return await fn(asked);
  } finally {
    globalThis.fetch = real;
  }
}

test('H3: the webhook re-fetches the subscriber; a late EXPIRATION cannot undo a renewal', async () => {
  const { s } = make(tmpStore(), { billing: { entitlementId: 'plus', allowDevPurchases: false, webhookAuth: SECRET, revenueCatSecret: 'sk_test' } });
  const app = createApp(s, { allowDevAuth: true });
  const hook = (event: Record<string, unknown>) => app.request('/webhooks/revenuecat', {
    method: 'POST', headers: { authorization: `Bearer ${SECRET}`, 'content-type': 'application/json' }, body: JSON.stringify({ event }),
  });
  const U = 'dev-rc-user-0001';
  await withRevenueCat({ [U]: rcAnswer(true) }, async (asked) => {
    // the body says it expired; RevenueCat says it is active (a renewal arrived first)
    assert.equal((await hook({ type: 'EXPIRATION', app_user_id: U, entitlement_ids: ['plus'] })).status, 200);
    assert.deepEqual(asked, [U]);
    assert.equal((await s.profile(U)).plan, 'plus');
  });
  // a refund: RevenueCat reports the purchase refunded → Plus ends at once, whatever the event says
  await withRevenueCat({ [U]: rcAnswer(true, { refunded_at: new Date().toISOString() }) }, async () => {
    await hook({ type: 'CANCELLATION', cancel_reason: 'CUSTOMER_SUPPORT', app_user_id: U, entitlement_ids: ['plus'], expiration_at_ms: Date.now() + 86400_000 });
    assert.equal((await s.profile(U)).plan, 'free');
  });
  // a grace period keeps access
  await withRevenueCat({ [U]: { subscriber: { entitlements: { plus: { expires_date: new Date(Date.now() - 1000).toISOString(), grace_period_expires_date: new Date(Date.now() + 3 * 86400_000).toISOString(), product_identifier: 'indicia_plus_monthly' } } } } }, async () => {
    await hook({ type: 'BILLING_ISSUE', app_user_id: U });
    assert.equal((await s.profile(U)).plan, 'plus');
  });
});

test('H3: TRANSFER re-checks both sides; anonymous RevenueCat ids are skipped; RevenueCat down → 5xx (retried later)', async () => {
  const { s } = make(tmpStore(), { billing: { entitlementId: 'plus', allowDevPurchases: false, webhookAuth: SECRET, revenueCatSecret: 'sk_test' } });
  const app = createApp(s, { allowDevAuth: true });
  const hook = (event: Record<string, unknown>) => app.request('/webhooks/revenuecat', {
    method: 'POST', headers: { authorization: SECRET, 'content-type': 'application/json' }, body: JSON.stringify({ event }),
  });
  const FROM = 'dev-rc-from-0001';
  const TO = 'dev-rc-to-000001';
  await withRevenueCat({ [FROM]: rcAnswer(true) }, async () => { await hook({ type: 'RENEWAL', app_user_id: FROM }); });
  assert.equal((await s.profile(FROM)).plan, 'plus');
  await withRevenueCat({ [TO]: rcAnswer(true) }, async (asked) => {
    await hook({ type: 'TRANSFER', transferred_from: [FROM, '$RCAnonymousID:abc'], transferred_to: [TO] });
    assert.deepEqual(asked.sort(), [FROM, TO].sort());
  });
  assert.equal((await s.profile(FROM)).plan, 'free');
  assert.equal((await s.profile(TO)).plan, 'plus');
  await withRevenueCat({}, async () => {
    const r = await hook({ type: 'RENEWAL', app_user_id: TO });
    assert.equal(r.status, 500);
  }, 503);
  assert.equal((await s.profile(TO)).plan, 'plus', 'nothing changed when RevenueCat was unreachable');
  const forged = await app.request('/webhooks/revenuecat', { method: 'POST', headers: { authorization: 'nope' }, body: '{}' });
  assert.equal(forged.status, 401);
});

test('H3 (no secret, development): refunds end Plus, events without our entitlement grant nothing', async () => {
  const { s } = make(tmpStore(), { billing: { entitlementId: 'plus', allowDevPurchases: false, webhookAuth: SECRET } });
  const U = 'dev-rc-local-001';
  await s.handleRevenueCatWebhook(SECRET, { event: { type: 'INITIAL_PURCHASE', app_user_id: U, product_id: 'x', expiration_at_ms: Date.now() + 86400_000 } });
  assert.equal((await s.profile(U)).plan, 'free', 'no entitlement_ids → nothing');
  await s.handleRevenueCatWebhook(SECRET, { event: { type: 'INITIAL_PURCHASE', app_user_id: U, entitlement_ids: ['plus'], expiration_at_ms: Date.now() + 30 * 86400_000 } });
  assert.equal((await s.profile(U)).plan, 'plus');
  // an expiry about an earlier period, delivered late, changes nothing
  await s.handleRevenueCatWebhook(SECRET, { event: { type: 'EXPIRATION', app_user_id: U, entitlement_ids: ['plus'], expiration_at_ms: Date.now() - 86400_000 } });
  assert.equal((await s.profile(U)).plan, 'plus');
  await s.handleRevenueCatWebhook(SECRET, { event: { type: 'CANCELLATION', cancel_reason: 'CUSTOMER_SUPPORT', app_user_id: U, entitlement_ids: ['plus'] } });
  assert.equal((await s.profile(U)).plan, 'free');
});

// ───────────────────────────── C1: JWT verification

const b64url = (b: ArrayBuffer | Uint8Array | string) =>
  Buffer.from(typeof b === 'string' ? b : b instanceof Uint8Array ? b : new Uint8Array(b)).toString('base64url');

async function es256() {
  const kp = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  const jwk = { ...(await crypto.subtle.exportKey('jwk', kp.publicKey)), kid: 'k1', alg: 'ES256', use: 'sig' };
  const sign = async (claims: Record<string, unknown>, header: Record<string, unknown> = { alg: 'ES256', kid: 'k1', typ: 'JWT' }) => {
    const head = `${b64url(JSON.stringify(header))}.${b64url(JSON.stringify(claims))}`;
    const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, kp.privateKey, new TextEncoder().encode(head));
    return `${head}.${b64url(sig)}`;
  };
  return { jwks: { keys: [jwk] } as JsonWebKeySet, sign };
}

const URL_ = 'https://proj.supabase.co';
const SUB = '6f1c2a34-9d1e-4b6a-8c3f-0a1b2c3d4e5f';
const good = (over: Record<string, unknown> = {}) => ({
  sub: SUB, aud: 'authenticated', role: 'authenticated', iss: `${URL_}/auth/v1`, exp: Math.floor(Date.now() / 1000) + 3600, is_anonymous: true, ...over,
});

test('C1: Supabase access tokens are verified locally (ES256 via JWKS)', async () => {
  resetJwksCache();
  const { jwks, sign } = await es256();
  const cfg: AuthConfig = { allowDevAuth: false, supabaseUrl: URL_, jwks };
  assert.equal(await verifySupabaseJwt(await sign(good()), cfg), SUB);
  assert.equal(await verifySupabaseJwt(await sign(good({ exp: Math.floor(Date.now() / 1000) - 120 })), cfg), null, 'expired');
  assert.equal(await verifySupabaseJwt(await sign(good({ aud: 'anon' })), cfg), null, 'wrong audience');
  assert.equal(await verifySupabaseJwt(await sign(good({ iss: 'https://evil.example/auth/v1' })), cfg), null, 'wrong issuer');
  assert.equal(await verifySupabaseJwt(await sign(good({ role: 'service_role' })), cfg), null, 'not a player token');
  assert.equal(await verifySupabaseJwt(await sign(good(), { alg: 'ES256', kid: 'other' }), cfg), null, 'unknown key');
  const t = await sign(good());
  const [h, , sig] = t.split('.');
  assert.equal(await verifySupabaseJwt(`${h}.${b64url(JSON.stringify(good({ sub: '00000000-0000-4000-8000-000000000000' })))}.${sig}`, cfg), null, 'tampered claims');
  assert.equal(await verifySupabaseJwt(`${b64url(JSON.stringify({ alg: 'none' }))}.${b64url(JSON.stringify(good()))}.`, cfg), null, 'alg none');
  const other = await es256();
  assert.equal(await verifySupabaseJwt(await other.sign(good()), cfg), null, 'signed by another key');
});

test('C1: JWKS is fetched once and cached; HS256 needs the project secret', async () => {
  resetJwksCache();
  const { jwks, sign } = await es256();
  let fetches = 0;
  const fetchImpl = (async (url: string) => {
    fetches += 1;
    assert.equal(String(url), `${URL_}/auth/v1/.well-known/jwks.json`);
    return new Response(JSON.stringify(jwks), { status: 200 });
  }) as typeof fetch;
  const cfg: AuthConfig = { allowDevAuth: false, supabaseUrl: URL_, fetchImpl };
  for (let i = 0; i < 3; i++) assert.equal(await verifySupabaseJwt(await sign(good()), cfg), SUB);
  assert.equal(fetches, 1);

  const secret = 'super-secret-jwt-token-with-at-least-32-characters';
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const head = `${b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))}.${b64url(JSON.stringify(good()))}`;
  const hs = `${head}.${b64url(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(head)))}`;
  assert.equal(await verifySupabaseJwt(hs, { allowDevAuth: false, supabaseUrl: URL_, jwtSecret: secret }), SUB);
  assert.equal(await verifySupabaseJwt(hs, { allowDevAuth: false, supabaseUrl: URL_, jwks }), null, 'HS256 without the secret is refused');
});

test('C1: the production app accepts Supabase tokens and refuses dev tokens', async () => {
  resetJwksCache();
  const { jwks, sign } = await es256();
  const { s } = make();
  const app = createApp(s, { allowDevAuth: false, supabaseUrl: URL_, jwks });
  const me = await app.request('/me', { headers: { authorization: `Bearer ${await sign(good())}` } });
  assert.equal(me.status, 200);
  assert.equal(((await me.json()) as Profile).userId, SUB);
  assert.equal((await app.request('/me', { headers: { authorization: 'Bearer dev.abcdefgh-1234' } })).status, 401);
  assert.equal(await authenticateToken('Bearer dev.abcdefgh-1234', { allowDevAuth: true }), 'dev-abcdefgh-1234');
});

// ───────────────────────────── H6

test('H6: DELETE /me erases the player; a shared room carries on under the next investigator', async () => {
  const deleted: string[] = [];
  const { s, store, analytics } = make(tmpStore(), { deleteAuthUser: async (id) => { deleted.push(id); } });
  const app = createApp(s, { allowDevAuth: true });
  const call = async <T>(user: string, method: string, url: string, body?: unknown) => {
    const r = await app.request(url, { method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: r.status, json: (await r.json()) as T };
  };
  const H = 'plat-del-host-01';
  const G = 'plat-del-guest-1';
  const solo = (await call<{ sessionId: string }>(H, 'POST', '/sessions', { caseId: 'kessler-workshop' })).json.sessionId;
  const room = (await call<{ sessionId: string; roomCode: string }>(H, 'POST', '/sessions', { caseId: 'kessler-workshop', mode: 'coop' })).json;
  await call(G, 'POST', '/rooms/join', { code: room.roomCode });
  await call(H, 'POST', `/sessions/${room.sessionId}/v2/travel`, { locationId: 'loc-workshop' });
  await call(H, 'PUT', '/me', { displayName: 'Aksoy' });

  const r = await call<{ ok: boolean }>(H, 'DELETE', '/me');
  assert.equal(r.status, 200);
  assert.deepEqual(deleted, [`dev-${H}`]);
  assert.equal(await store.getSession(solo), null, 'the solo case is gone');
  assert.equal(await store.getProfile(`dev-${H}`), null, 'the profile is gone');
  assert.ok(analytics.forgotten.includes(`dev-${H}`));
  assert.ok(!analytics.events.some((e) => e.distinctId === `dev-${H}`), 'nothing queued for them');

  const shared = (await store.getSession(room.sessionId))!;
  assert.equal(shared.userId, `dev-${G}`, 'the guest owns the room now');
  assert.equal(shared.state.hostId, `dev-${G}`);
  assert.ok(!shared.members.includes(`dev-${H}`));
  const v = await call<InvestigationView>(G, 'GET', `/sessions/${room.sessionId}/v2`);
  assert.equal(v.status, 200);
  // the deleted player starts from nothing if they come back
  const again = await call<Profile>(H, 'GET', '/me');
  assert.equal(again.json.history.length, 0);
  assert.equal(again.json.displayName, 'Investigator');
});

test('supabaseUserDeleter calls the Auth admin API and ignores dev ids', async () => {
  const calls: string[] = [];
  const del = supabaseUserDeleter(URL_, 'svc', (async (url: string, init?: RequestInit) => {
    calls.push(`${init?.method} ${url}`);
    return new Response('{}', { status: 200 });
  }) as typeof fetch);
  await del('dev-someone-0001');
  await del(SUB);
  assert.deepEqual(calls, [`DELETE ${URL_}/auth/v1/admin/users/${SUB}`]);
});

// keep V2Response referenced for the type import (used by readers of this file as the action response shape)
export type _V2 = V2Response;
