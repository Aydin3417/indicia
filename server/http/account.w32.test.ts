// W32-S: keeping the file (Sign in with Apple / Google on the anonymous user). Server half: /me says how the file is
// kept, POST /me/merge folds a guest file into a kept one, DELETE /me takes the linked identity (and Apple's tokens).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService, type ServiceOptions } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import type { DailyPlay, Store } from '../store/store.ts';
import { MemoryAnalytics } from '../analytics.ts';
import { createApp } from './app.ts';
import { authenticate, resetJwksCache, verifySupabaseIdentity, type AuthConfig, type JsonWebKeySet } from './auth.ts';
import { appleClientSecret, appleRevokerFromEnv, appleTokenRevoker } from './apple.ts';
import { TUTORIAL_CASE_ID } from '../cases/index.ts';
import type { GatewayConfig } from '../ai/gateway.ts';
import type { MergeResult, Profile } from '../../shared/api.ts';

const offline: GatewayConfig = { provider: null, priceIn: 0, priceOut: 0 };
const tmpStore = () => new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-acct-')));
const make = (store: Store = tmpStore(), opts: Partial<ServiceOptions> = {}) => {
  const analytics = new MemoryAnalytics();
  return { s: new GameService(store, offline, { perMinute: 1000, analytics, ...opts }), analytics, store };
};

const b64url = (b: ArrayBuffer | Uint8Array | string) =>
  Buffer.from(typeof b === 'string' ? b : b instanceof Uint8Array ? b : new Uint8Array(b)).toString('base64url');

async function es256() {
  const kp = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  const jwk = { ...(await crypto.subtle.exportKey('jwk', kp.publicKey)), kid: 'k1', alg: 'ES256', use: 'sig' };
  const sign = async (claims: Record<string, unknown>) => {
    const head = `${b64url(JSON.stringify({ alg: 'ES256', kid: 'k1', typ: 'JWT' }))}.${b64url(JSON.stringify(claims))}`;
    const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, kp.privateKey, new TextEncoder().encode(head));
    return `${head}.${b64url(sig)}`;
  };
  return { jwks: { keys: [jwk] } as JsonWebKeySet, sign };
}

const URL_ = 'https://proj.supabase.co';
const KEPT = '11111111-2222-4333-8444-555555555555';
const GUEST = '99999999-8888-4777-8666-555555555555';
const claims = (sub: string, over: Record<string, unknown> = {}) => ({
  sub, aud: 'authenticated', role: 'authenticated', iss: `${URL_}/auth/v1`, exp: Math.floor(Date.now() / 1000) + 3600, ...over,
});

// ───────────────────────────── who is calling

test('W32-S: a token says whether the file is a guest file and which sign-ins are linked', async () => {
  resetJwksCache();
  const { jwks, sign } = await es256();
  const cfg: AuthConfig = { allowDevAuth: false, supabaseUrl: URL_, jwks };
  assert.deepEqual(await verifySupabaseIdentity(await sign(claims(GUEST, { is_anonymous: true, app_metadata: {} })), cfg),
    { userId: GUEST, anonymous: true, providers: [] });
  // after linking: GoTrue drops is_anonymous and lists the provider
  assert.deepEqual(await verifySupabaseIdentity(await sign(claims(KEPT, { is_anonymous: false, app_metadata: { provider: 'anonymous', providers: ['anonymous', 'apple'] } })), cfg),
    { userId: KEPT, anonymous: false, providers: ['apple'] });
  assert.deepEqual(await verifySupabaseIdentity(await sign(claims(KEPT, { is_anonymous: false, app_metadata: { provider: 'google', providers: ['google', 'apple', 'email'] } })), cfg),
    { userId: KEPT, anonymous: false, providers: ['apple', 'google'] }, 'only Apple and Google are shown; sorted; no duplicates');
  // a token without the claim: a guest only when nothing is linked
  assert.equal((await verifySupabaseIdentity(await sign(claims(KEPT, { app_metadata: { providers: ['google'] } })), cfg))?.anonymous, false);
  assert.equal((await verifySupabaseIdentity(await sign(claims(KEPT)), cfg))?.anonymous, true);
  assert.deepEqual(await authenticate('Bearer dev.abcdefgh-1234', { allowDevAuth: true }), { userId: 'dev-abcdefgh-1234', anonymous: true, providers: [] });
});

test('W32-S: GET /me carries the account (guest / kept under Apple)', async () => {
  resetJwksCache();
  const { jwks, sign } = await es256();
  const { s } = make();
  const app = createApp(s, { allowDevAuth: false, supabaseUrl: URL_, jwks });
  const me = async (t: string) => (await (await app.request('/me', { headers: { authorization: `Bearer ${t}` } })).json()) as Profile;
  assert.deepEqual((await me(await sign(claims(GUEST, { is_anonymous: true })))).account, { anonymous: true, providers: [] });
  // same user id after linking: the profile is the same file, only the account changes
  const linked = await me(await sign(claims(GUEST, { is_anonymous: false, app_metadata: { providers: ['anonymous', 'apple'] } })));
  assert.equal(linked.userId, GUEST);
  assert.deepEqual(linked.account, { anonymous: false, providers: ['apple'] });
});

// ───────────────────────────── a guest file folded into a kept one

const day = (userId: string, d: string, solved = true): DailyPlay => ({
  userId, day: d, number: 1, caseId: 'cc-wrong-wrist', picks: ['d1'], solved, failed: !solved, startedAt: Date.parse(`${d}T08:00:00Z`), endedAt: Date.parse(`${d}T08:05:00Z`),
});

/** A closed run of `caseId` for `userId` (stars on the record), written straight to the store. */
async function closedRun(s: GameService, store: Store, userId: string, caseId: string) {
  const { sessionId } = await s.startSession(userId, caseId, false, 'solo');
  const rec = (await store.getSession(sessionId))!;
  rec.state.status = 'closed';
  rec.state.closedAt = Date.now();
  rec.state.result = { score: 80, rating: 'B', culpritCorrect: true } as typeof rec.state.result;
  if (rec.state.v2) (rec.state.v2 as { finale?: unknown }).finale = { ...(rec.state.v2.finale ?? {}), stars: { truth: true, proof: true, clock: false } };
  await store.saveSession(rec);
  return sessionId;
}

test('W32-S: POST /me/merge brings the guest file along, keeps the kept file\'s own work, erases the guest', async () => {
  const deleted: string[] = [];
  const { s, store, analytics } = make(tmpStore(), { deleteAuthUser: async (id) => { deleted.push(id); } });
  const app = createApp(s, { allowDevAuth: true });
  const call = async <T>(token: string, method: string, url: string, body?: unknown) => {
    const r = await app.request(url, { method, headers: { authorization: `Bearer dev.${token}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: r.status, json: (await r.json()) as T };
  };
  const K = 'acct-kept-0001'; // dev tokens: `dev.<id>` → user `dev-<id>`
  const G = 'acct-guest-001';
  // the kept file: kessler open, one daily day
  const keptOpen = (await s.startSession(`dev-${K}`, 'kessler-workshop', false, 'solo')).sessionId;
  await store.saveDailyPlay(day(`dev-${K}`, '2026-12-01'));
  // the guest file (a reinstall): the tutorial closed, kessler open too (conflict), two daily days (one overlapping)
  const guestClosed = await closedRun(s, store, `dev-${G}`, TUTORIAL_CASE_ID);
  const guestOpen = (await s.startSession(`dev-${G}`, 'kessler-workshop', false, 'solo')).sessionId;
  await store.saveDailyPlay(day(`dev-${G}`, '2026-12-01', false));
  await store.saveDailyPlay(day(`dev-${G}`, '2026-12-02'));
  await call(G, 'PUT', '/me', { displayName: 'Aksoy' });

  const r = await call<MergeResult>(K, 'POST', '/me/merge', { from: `dev.${G}` });
  assert.equal(r.status, 200);
  assert.equal(r.json.moved, 1, 'the closed tutorial moved');
  assert.equal(r.json.skipped, 1, 'the guest\'s open Kessler run stays out: the kept file has its own open');
  assert.equal(r.json.days, 1, 'only the day the kept file had not played');
  assert.equal(r.json.profile.displayName, 'Aksoy', 'the kept file had no name of its own, so it takes the guest\'s');

  const moved = (await store.getSession(guestClosed))!;
  assert.equal(moved.userId, `dev-${K}`);
  assert.deepEqual(moved.members, [`dev-${K}`]);
  assert.ok(!JSON.stringify(moved).includes(`"dev-${G}"`), 'no trace of the guest id is left in the record');
  assert.equal((await store.getSession(keptOpen))!.userId, `dev-${K}`, 'the kept file\'s open run is untouched');
  assert.equal(await store.getSession(guestOpen), null, 'the skipped run went with the guest (it was counted, not hidden)');
  const history = r.json.profile.history.map((h) => h.sessionId).sort();
  assert.deepEqual(history, [guestClosed, keptOpen].sort());
  assert.equal(r.json.profile.stats.casesClosed, 1);
  const days = await store.listDailyPlays(`dev-${K}`, 10);
  assert.deepEqual(days.map((d) => [d.day, d.solved]), [['2026-12-02', true], ['2026-12-01', true]], 'a day both played keeps the kept file\'s answer');

  // the guest is gone, like DELETE /me
  assert.deepEqual(deleted, [`dev-${G}`]);
  assert.equal(await store.getProfile(`dev-${G}`), null);
  assert.equal((await store.listDailyPlays(`dev-${G}`, 10)).length, 0);
  assert.ok(analytics.forgotten.includes(`dev-${G}`));
  assert.ok(analytics.events.some((e) => e.event === 'account_merged' && e.distinctId === `dev-${K}`));
});

test('W32-S: a merge moves a shared room seat too, and refuses what is not a guest file of the caller', async () => {
  resetJwksCache();
  const { jwks, sign } = await es256();
  const { s, store } = make();
  const app = createApp(s, { allowDevAuth: false, supabaseUrl: URL_, jwks });
  const keptTok = await sign(claims(KEPT, { is_anonymous: false, app_metadata: { providers: ['apple'] } }));
  const guestTok = await sign(claims(GUEST, { is_anonymous: true }));
  const merge = async (from: string, as = keptTok) => app.request('/me/merge', { method: 'POST', headers: { authorization: `Bearer ${as}`, 'content-type': 'application/json' }, body: JSON.stringify({ from }) });

  assert.equal((await merge('not-a-token-at-all')).status, 401, 'an unverifiable token');
  assert.equal((await merge(await sign(claims(GUEST, { is_anonymous: true, exp: 1 })))).status, 401, 'an expired guest token');
  assert.equal((await merge(keptTok, guestTok)).status, 400, 'a kept file is never erased by a merge');
  assert.equal((await merge(guestTok, guestTok)).status, 400, 'the same file');

  // the guest hosts a co-op room with a friend: after the merge the kept file holds the seat (and the lead)
  const FRIEND = '44444444-3333-4222-8111-000000000000';
  const room = await s.startSession(GUEST, 'kessler-workshop', false, 'coop');
  await s.joinRoom(FRIEND, room.roomCode!);
  const r = await merge(guestTok);
  assert.equal(r.status, 200);
  const rec = (await store.getSession(room.sessionId))!;
  assert.equal(rec.userId, KEPT);
  assert.equal(rec.state.hostId, KEPT);
  assert.deepEqual([...rec.members].sort(), [FRIEND, KEPT].sort());
  assert.ok(rec.state.players?.[KEPT] && !rec.state.players?.[GUEST], 'the seat is re-keyed');
  const v = await s.viewV2(FRIEND, room.sessionId);
  assert.ok(v, 'the friend plays on');
});

// ───────────────────────────── deletion takes the linked identity (and Apple's tokens)

test('W32-S: DELETE /me deletes the auth user (with its identities) and revokes Apple tokens when given a code', async () => {
  const deleted: string[] = [];
  const revoked: string[] = [];
  const { s } = make(tmpStore(), { deleteAuthUser: async (id) => { deleted.push(id); }, revokeApple: async (code) => { revoked.push(code); } });
  const app = createApp(s, { allowDevAuth: true });
  const del = (u: string, body?: unknown) => app.request('/me', { method: 'DELETE', headers: { authorization: `Bearer dev.${u}`, 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
  assert.equal((await del('acct-del-00001', { appleAuthorizationCode: 'c.apple-code-1' })).status, 200);
  assert.deepEqual(revoked, ['c.apple-code-1']);
  assert.equal((await del('acct-del-00002')).status, 200, 'without a code: no revoke, still erased');
  assert.deepEqual(revoked, ['c.apple-code-1']);
  assert.deepEqual(deleted, ['dev-acct-del-00001', 'dev-acct-del-00002']);
  // Apple down: the erasure still happens
  const { s: s2 } = make(tmpStore(), { deleteAuthUser: async (id) => { deleted.push(id); }, revokeApple: async () => { throw new Error('apple 503'); } });
  const app2 = createApp(s2, { allowDevAuth: true });
  const r = await app2.request('/me', { method: 'DELETE', headers: { authorization: 'Bearer dev.acct-del-00003', 'content-type': 'application/json' }, body: JSON.stringify({ appleAuthorizationCode: 'c.apple-code-2' }) });
  assert.equal(r.status, 200);
  assert.ok(deleted.includes('dev-acct-del-00003'));
});

test('W32-S: Apple token revocation: a signed client secret, code → refresh token → revoke', async () => {
  const kp = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])) as CryptoKeyPair;
  const pkcs8 = Buffer.from(await crypto.subtle.exportKey('pkcs8', kp.privateKey)).toString('base64');
  const pem = `-----BEGIN PRIVATE KEY-----\n${pkcs8.match(/.{1,64}/g)!.join('\n')}\n-----END PRIVATE KEY-----`;
  const cfgBase = { teamId: 'TEAM123456', keyId: 'KEY1234567', privateKey: pem, clientId: 'com.hellocotidie.indicia', now: () => 1_800_000_000_000 };
  const secret = await appleClientSecret(cfgBase);
  const [h, c, sig] = secret.split('.');
  assert.deepEqual(JSON.parse(Buffer.from(h, 'base64url').toString()), { alg: 'ES256', kid: 'KEY1234567', typ: 'JWT' });
  assert.deepEqual(JSON.parse(Buffer.from(c, 'base64url').toString()), { iss: 'TEAM123456', iat: 1_800_000_000, exp: 1_800_000_300, aud: 'https://appleid.apple.com', sub: 'com.hellocotidie.indicia' });
  assert.ok(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, kp.publicKey, Buffer.from(sig, 'base64url'), new TextEncoder().encode(`${h}.${c}`)), 'the secret verifies with the key');

  const calls: { url: string; form: URLSearchParams }[] = [];
  const fetchImpl = (async (url: string, init?: RequestInit) => {
    const form = new URLSearchParams(String(init?.body));
    calls.push({ url, form });
    if (url.endsWith('/auth/token')) return new Response(JSON.stringify({ access_token: 'a', refresh_token: 'r.refresh', id_token: 'x' }), { status: 200 });
    return new Response('', { status: 200 });
  }) as typeof fetch;
  // an escaped one-line PEM (as `supabase secrets set` often stores it) works too
  await appleTokenRevoker({ ...cfgBase, privateKey: pem.replace(/\n/g, '\\n'), fetchImpl })('c.code');
  assert.deepEqual(calls.map((x) => x.url), ['https://appleid.apple.com/auth/token', 'https://appleid.apple.com/auth/revoke']);
  assert.equal(calls[0].form.get('grant_type'), 'authorization_code');
  assert.equal(calls[0].form.get('code'), 'c.code');
  assert.equal(calls[1].form.get('token'), 'r.refresh');
  assert.equal(calls[1].form.get('token_type_hint'), 'refresh_token');
  assert.equal(calls[1].form.get('client_id'), 'com.hellocotidie.indicia');

  const failing = (async () => new Response('{"error":"invalid_grant"}', { status: 400 })) as unknown as typeof fetch;
  await assert.rejects(() => appleTokenRevoker({ ...cfgBase, fetchImpl: failing })('c.used'), /invalid_grant/);
  assert.equal(appleRevokerFromEnv({ APPLE_TEAM_ID: 'T' }), null, 'not configured → no revoker');
});
