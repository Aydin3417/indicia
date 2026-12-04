// W32-S: every identity state change, against an in-memory GoTrue (fakeGoTrue.testkit.ts): guest → kept (ID token and
// OAuth/PKCE), conflict → candidate → adopt / discard, expiry and refresh after a link, a lost kept sign-in, sign out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAuthCore, LOST_KEY, SESSION_KEY } from './authCore';
import { AuthError, GoTrue, errorCode, parseCallback } from './gotrue';
import { FakeGoTrue, fakeHash, idToken, memoryStorage, testPkce } from './fakeGoTrue.testkit';

function setup(opts: { expiresIn?: number } = {}) {
  let clock = 1_800_000_000_000;
  const now = () => clock;
  const fake = new FakeGoTrue('https://proj.supabase.co', { expiresIn: opts.expiresIn, now });
  const storage = memoryStorage();
  const make = () => createAuthCore({ gotrue: new GoTrue(fake.url, 'anon', fake.fetch, now), storage, dev: false, randomId: () => 'r', now });
  const core = make();
  return { fake, storage, core, make, tick: (ms: number) => { clock += ms; } };
}

const REDIRECT = 'indicia://auth-callback';

test('first use makes a guest file, kept across restarts; the token is reused until it nears expiry', async () => {
  const { fake, core, make, storage, tick } = setup({ expiresIn: 3600 });
  const t1 = await core.accessToken();
  assert.equal(fake.users.size, 1);
  assert.deepEqual(await core.account(), { anonymous: true, providers: [] });
  assert.equal(await core.accessToken(), t1, 'no new sign-in on the second call');
  assert.ok(storage.data.has(SESSION_KEY));
  // a restart reads the stored session (no second guest)
  const again = make();
  assert.equal(await again.accessToken(), t1);
  assert.equal(fake.users.size, 1);
  // close to expiry: refreshed, same user
  tick(3600_000 - 60_000);
  const t2 = await again.accessToken();
  assert.notEqual(t2, t1);
  assert.equal(await again.currentUserId(), await core.currentUserId());
  assert.equal(fake.calls.filter((c) => c.includes('refresh_token')).length, 1);
});

test('Apple: linking the ID token keeps the user id; the file is kept; refresh after the link stays kept', async () => {
  const { core, tick } = setup({ expiresIn: 3600 });
  await core.accessToken();
  const guestId = await core.currentUserId();
  const seen: (string | null)[] = [];
  core.onChange((s) => seen.push(s ? `${s.userId}:${s.anonymous}:${(s.providers ?? []).join()}` : null));
  const r = await core.linkIdToken('apple', idToken('apple', 'apple-sub-1', fakeHash('raw-nonce')), 'raw-nonce');
  assert.equal(r.kind, 'linked');
  assert.equal(await core.currentUserId(), guestId, 'same user id: progress and the store customer stay');
  assert.deepEqual(await core.account(), { anonymous: false, providers: ['apple'] });
  assert.deepEqual(seen, [`${guestId}:false:apple`]);
  // token expiry after the link: refreshed into the same kept user
  tick(3600_000);
  await core.accessToken();
  assert.deepEqual(await core.account(), { anonymous: false, providers: ['apple'] });
  assert.equal(await core.currentUserId(), guestId);
  // a 401 forces a refresh too
  const before = await core.accessToken();
  const forced = await core.accessToken(true);
  assert.notEqual(forced, before);
});

test('Apple: a wrong nonce is refused (no link, still a guest)', async () => {
  const { core } = setup();
  await core.accessToken();
  await assert.rejects(() => core.linkIdToken('apple', idToken('apple', 'apple-sub-1', fakeHash('raw-nonce')), 'other-nonce'), (e: unknown) => e instanceof AuthError && !e.network);
  assert.deepEqual(await core.account(), { anonymous: true, providers: [] });
});

test('conflict: the identity is another file\'s → a candidate that is not stored until adopted; discard keeps this one', async () => {
  const { fake, core, storage } = setup();
  const keptId = fake.seedUser('apple:apple-sub-1'); // the file from before the reinstall
  await core.accessToken();
  const guestId = (await core.currentUserId())!;
  const tok = idToken('apple', 'apple-sub-1', fakeHash('n1'));
  assert.deepEqual(await core.linkIdToken('apple', tok, 'n1'), { kind: 'conflict' });
  assert.equal(await core.currentUserId(), guestId, 'nothing changed on a conflict');

  // the same Apple token signs in to the kept file, as a candidate
  const cand = await core.signInIdToken('apple', tok, 'n1');
  assert.equal(cand.userId, keptId);
  assert.equal(cand.anonymous, false);
  assert.equal(await core.currentUserId(), guestId, 'a candidate is not stored');
  assert.ok(!storage.data.get(SESSION_KEY)!.includes(keptId));

  // keep this phone's file: the candidate's session ends, ours stays
  await core.discard(cand);
  await new Promise((r) => setImmediate(r));
  assert.ok(fake.calls.some((c) => c.startsWith('POST logout?scope=local')));
  assert.equal(await core.currentUserId(), guestId);

  // open the kept file: stored, the guest's session ended
  const cand2 = await core.signInIdToken('apple', tok, 'n1');
  const logoutsBefore = fake.calls.filter((c) => c.startsWith('POST logout')).length;
  await core.adopt(cand2);
  await new Promise((r) => setImmediate(r));
  assert.equal(await core.currentUserId(), keptId);
  assert.deepEqual(await core.account(), { anonymous: false, providers: ['apple'] });
  assert.equal(fake.calls.filter((c) => c.startsWith('POST logout')).length, logoutsBefore + 1, 'the guest token was revoked');
  assert.ok(storage.data.get(SESSION_KEY)!.includes(keptId));
});

test('a request during the switch waits and goes out as the new file', async () => {
  const { fake, core } = setup();
  const keptId = fake.seedUser('apple:s');
  await core.accessToken();
  const cand = await core.signInIdToken('apple', idToken('apple', 's'));
  const switching = core.adopt(cand);
  const during = core.accessToken();
  await switching;
  assert.equal(await during, cand.accessToken);
  assert.equal(await core.currentUserId(), keptId);
});

test('Google (OAuth + PKCE): link keeps the id; a conflict comes back on the redirect; sign-in returns a candidate', async () => {
  const { fake, core } = setup();
  await core.accessToken();
  const guestId = (await core.currentUserId())!;
  const p1 = testPkce(1);
  const page = await core.oauthUrl('google', 'link', REDIRECT, p1);
  assert.ok(fake.calls.some((c) => c.startsWith('GET user/identities/authorize?provider=google') && c.includes('code_challenge_method=s256') && c.includes('skip_http_redirect=true')));
  const back = fake.completeOAuth(page, 'g-sub-1');
  const r = await core.oauthFinish('link', back, p1);
  assert.equal(r.kind, 'linked');
  assert.equal(await core.currentUserId(), guestId);
  assert.deepEqual(await core.account(), { anonymous: false, providers: ['google'] });

  // a second phone: its guest tries the same Google account
  const other = setup();
  other.fake.users = fake.users; // same project
  const second = createAuthCore({ gotrue: new GoTrue(fake.url, 'anon', fake.fetch), storage: memoryStorage(), dev: false, randomId: () => 'r' });
  await second.accessToken();
  const p2 = testPkce(2);
  const conflictBack = fake.completeOAuth(await second.oauthUrl('google', 'link', REDIRECT, p2), 'g-sub-1');
  assert.deepEqual(await second.oauthFinish('link', conflictBack, p2), { kind: 'conflict' });
  // second trip, sign-in mode
  const p3 = testPkce(3);
  const signinUrl = await second.oauthUrl('google', 'signin', REDIRECT, p3);
  assert.ok(signinUrl.startsWith(`${fake.url}/auth/v1/authorize?provider=google`));
  const signedBack = fake.completeOAuth(await fake.openSignInPage(signinUrl), 'g-sub-1');
  const cand = await second.oauthFinish('signin', signedBack, p3);
  assert.equal(cand.kind, 'candidate');
  assert.equal(cand.kind === 'candidate' && cand.session.userId, guestId, 'the first phone\'s file');
  // a wrong verifier is refused
  const p4 = testPkce(4);
  const back4 = fake.completeOAuth(await fake.openSignInPage(await second.oauthUrl('google', 'signin', REDIRECT, p4)), 'g-sub-1');
  await assert.rejects(() => second.oauthFinish('signin', back4, testPkce(5)), (e: unknown) => e instanceof AuthError && e.code === 'bad_code_verifier');
  // a callback with an error other than a conflict
  await assert.rejects(() => second.oauthFinish('link', `${REDIRECT}?error=access_denied&error_description=denied`, p2), (e: unknown) => e instanceof AuthError && e.code === 'access_denied');
});

test('a kept file whose sign-in was revoked: the phone carries on as a guest and remembers to offer the sign-in back', async () => {
  const { fake, core, tick } = setup({ expiresIn: 3600 });
  await core.accessToken();
  const keptId = (await core.currentUserId())!;
  await core.linkIdToken('apple', idToken('apple', 'a1'));
  fake.revokeAll(keptId);
  tick(3600_000);
  await core.accessToken(); // refresh rejected → a new guest
  assert.notEqual(await core.currentUserId(), keptId);
  assert.deepEqual(await core.account(), { anonymous: true, providers: [] });
  assert.deepEqual(await core.lostProviders(), ['apple']);
  // signing in again finds the kept file (conflict for the new guest), and opening it clears the note
  assert.deepEqual(await core.linkIdToken('apple', idToken('apple', 'a1')), { kind: 'conflict' });
  const cand = await core.signInIdToken('apple', idToken('apple', 'a1'));
  await core.adopt(cand);
  assert.equal(await core.currentUserId(), keptId);
  assert.equal(await core.lostProviders(), null);
});

test('a guest whose refresh token is rejected just starts over (nothing to offer back)', async () => {
  const { fake, core, storage, tick } = setup({ expiresIn: 60 });
  await core.accessToken();
  fake.revokeAll((await core.currentUserId())!);
  tick(60_000);
  await core.accessToken();
  assert.equal(storage.data.get(LOST_KEY), undefined);
});

test('sign out: back to a fresh guest file on the next request; the old session is revoked', async () => {
  const { fake, core } = setup();
  await core.accessToken();
  await core.linkIdToken('google', idToken('google', 'g1'));
  const keptId = await core.currentUserId();
  await core.signOut();
  await new Promise((r) => setImmediate(r));
  assert.ok(fake.calls.some((c) => c.startsWith('POST logout?scope=local')));
  assert.equal(await core.account(), null);
  await core.accessToken();
  assert.notEqual(await core.currentUserId(), keptId);
  assert.deepEqual(await core.account(), { anonymous: true, providers: [] });
  assert.equal(fake.users.get(keptId!)!.identities.length, 1, 'the kept file is still on the server, reachable by signing in');
});

test('offline: a link fails as a network error and changes nothing', async () => {
  const { fake, core } = setup();
  await core.accessToken();
  const id = await core.currentUserId();
  fake.offline = 1;
  await assert.rejects(() => core.linkIdToken('apple', idToken('apple', 'x')), (e: unknown) => e instanceof AuthError && e.network);
  assert.equal(await core.currentUserId(), id);
  assert.deepEqual(await core.account(), { anonymous: true, providers: [] });
});

test('no Supabase in the build: dev token in development, a clear error in a release; linking is "not configured"', async () => {
  const storage = memoryStorage();
  const dev = createAuthCore({ gotrue: null, storage, dev: true, randomId: () => 'abc-123' });
  assert.equal(await dev.accessToken(), 'dev.abc-123');
  assert.equal(await dev.account(), null);
  await assert.rejects(() => dev.linkIdToken('apple', 't'), (e: unknown) => e instanceof AuthError && e.code === 'not_configured');
  await dev.signOut();
  assert.equal(storage.data.size, 0);
  const rel = createAuthCore({ gotrue: null, storage, dev: false, randomId: () => 'x' });
  await assert.rejects(() => rel.accessToken(), (e: unknown) => e instanceof AuthError && !e.network);
});

test('GoTrue error codes: JSON bodies old and new, and OAuth redirect errors in the query or the fragment', () => {
  assert.equal(errorCode({ code: 422, error_code: 'identity_already_exists', msg: 'Identity is already linked to another user' }), 'identity_already_exists');
  assert.equal(errorCode({ code: 422, msg: 'Identity is already linked to another user' }), 'identity_already_exists');
  assert.equal(errorCode({ error: 'invalid_request', error_description: 'Manual linking is disabled' }), 'manual_linking_disabled');
  assert.equal(errorCode({ msg: 'Unsupported provider: provider is not enabled' }), 'provider_disabled');
  assert.deepEqual(parseCallback('indicia://auth-callback?code=abc'), { code: 'abc', error: undefined, description: undefined });
  assert.equal(parseCallback('indicia://auth-callback#error=server_error&error_code=identity_already_exists&error_description=x').error, 'identity_already_exists');
  assert.equal(parseCallback('indicia://auth-callback?error=invalid_request&error_description=Identity+is+already+linked+to+another+user').error, 'identity_already_exists');
});
