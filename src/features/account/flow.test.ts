// W32-S: "Keep your file" end to end with an in-memory GoTrue, a fake API and a fake store: link, cancel, conflict
// (automatic when this phone's file is empty, the player's choice otherwise), merge failure, offline, not configured.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAuthCore, type AuthCore } from '../../api/authCore';
import { GoTrue } from '../../api/gotrue';
import { FakeGoTrue, fakeHash, idToken, memoryStorage, testPkce } from '../../api/fakeGoTrue.testkit';
import type { MergeResult, Profile } from '../../../shared/api';
import { hasProgress, keepFile, offeredProviders, parseProviders, shouldPrompt, type ChoiceAnswer, type ConflictChoice, type FlowDeps } from './flow';
import strings from './strings';

const REDIRECT = 'indicia://auth-callback';

function profile(userId: string, over: Partial<Profile> = {}): Profile {
  return {
    userId, displayName: 'Investigator', plan: 'free', analyticsOptOut: false,
    billing: { storeVerification: false, devPurchases: true }, rank: 'Detective Constable', rankIndex: 0, stars: 0,
    stats: { casesClosed: 0, correctAccusations: 0, averageScore: 0, bestScore: 0, questionsAsked: 0 },
    usage: { questionsToday: 0, dailyLimit: 80, aiPhrasingToday: false }, history: [], ...over,
  };
}

/** A world: one GoTrue project, this phone's auth, our API's view of each user, the store SDK. */
function world(opts: { appleSub?: string; googleSub?: string; answer?: ChoiceAnswer; mergeFails?: boolean } = {}) {
  const fake = new FakeGoTrue();
  const storage = memoryStorage();
  const auth: AuthCore = createAuthCore({ gotrue: new GoTrue(fake.url, 'anon', fake.fetch), storage, dev: false, randomId: () => 'r' });
  const profiles = new Map<string, Profile>();
  const userOf = (token: string) => token.split('.')[1];
  const log: string[] = [];
  const asked: ConflictChoice[] = [];
  const merges: { into: string; guest: string }[] = [];
  let n = 0;
  const deps: FlowDeps = {
    auth,
    device: {
      async apple(hashed) {
        log.push('apple-sheet');
        return opts.appleSub ? { identityToken: idToken('apple', opts.appleSub, hashed) } : null;
      },
      async browser(url) {
        log.push(url.includes('/auth/v1/authorize') ? 'browser-signin' : 'browser-link');
        if (!opts.googleSub) return null;
        const page = url.includes('/auth/v1/authorize') ? await fake.openSignInPage(url) : url;
        return fake.completeOAuth(page, opts.googleSub);
      },
      redirectUri: () => REDIRECT,
      async nonce() { n += 1; return { raw: `nonce-${n}`, hashed: fakeHash(`nonce-${n}`) }; },
      async pkce() { n += 1; return testPkce(n); },
    },
    api: {
      async me() { const id = (await auth.currentUserId())!; return profiles.get(id) ?? profile(id); },
      async meAs(token) { const id = userOf(token); return profiles.get(id) ?? profile(id); },
      async merge(into, guest) {
        if (opts.mergeFails) throw Object.assign(new Error('Cannot reach headquarters.'), { code: 'network' });
        merges.push({ into: userOf(into), guest: userOf(guest) });
        const g = profiles.get(userOf(guest));
        const r: MergeResult = { moved: g?.history.length ?? 0, skipped: 0, days: 0, profile: profile(userOf(into)) };
        return r;
      },
      async syncEntitlement() { log.push('sync-entitlement'); return {}; },
    },
    store: {
      async configure(id) { log.push(`rc-login:${id}`); },
      async sync() { log.push('rc-sync'); },
    },
    async choose(c) { asked.push(c); return opts.answer ?? 'open_saved'; },
    event(name) { log.push(`event:${name}`); },
  };
  return { fake, auth, deps, profiles, log, asked, merges, storage };
}

const withProgress = (id: string) => profile(id, {
  stars: 2, rank: 'Detective', rankIndex: 1, displayName: 'Aksoy',
  stats: { casesClosed: 1, correctAccusations: 1, averageScore: 80, bestScore: 80, questionsAsked: 3 },
  history: [{ sessionId: 's1', caseId: 'kessler-workshop', title: 'Kessler', status: 'closed', stars: 2, at: 1 }],
});

test('Apple: sealing the guest file keeps the same id; RevenueCat is left alone (same customer)', async () => {
  const w = world({ appleSub: 'a1' });
  await w.auth.accessToken();
  const id = await w.auth.currentUserId();
  const out = await keepFile('apple', w.deps);
  assert.deepEqual(out, { kind: 'linked', provider: 'apple' });
  assert.equal(await w.auth.currentUserId(), id);
  assert.deepEqual(await w.auth.account(), { anonymous: false, providers: ['apple'] });
  assert.ok(!w.log.some((l) => l.startsWith('rc-login')), 'no identity change for the store');
  assert.deepEqual(w.log.filter((l) => l.startsWith('event:')), ['event:keep_file_started', 'event:keep_file_linked']);
});

test('Apple: cancelling the sheet changes nothing and asks nothing of Supabase', async () => {
  const w = world();
  await w.auth.accessToken();
  const calls = w.fake.calls.length;
  assert.deepEqual(await keepFile('apple', w.deps), { kind: 'cancelled' });
  assert.equal(w.fake.calls.length, calls);
  assert.deepEqual(await w.auth.account(), { anonymous: true, providers: [] });
});

test('reinstall, empty phone file: the sealed file simply opens (guest folded in and erased), Plus follows the id', async () => {
  const w = world({ appleSub: 'a1' });
  const keptId = w.fake.seedUser('apple:a1');
  w.profiles.set(keptId, withProgress(keptId));
  await w.auth.accessToken();
  const guestId = (await w.auth.currentUserId())!;
  const out = await keepFile('apple', w.deps);
  assert.deepEqual(out, { kind: 'opened', provider: 'apple', moved: 0, skipped: 0, days: 0 });
  assert.equal(w.asked.length, 0, 'nothing to choose between');
  assert.deepEqual(w.merges, [{ into: keptId, guest: guestId }]);
  assert.equal(await w.auth.currentUserId(), keptId);
  assert.deepEqual(w.log.filter((l) => l.startsWith('rc-') || l === 'sync-entitlement'), [`rc-login:${keptId}`, 'rc-sync', 'sync-entitlement']);
  assert.equal(w.log.filter((l) => l === 'apple-sheet').length, 1, 'one Apple sheet, not two');
});

test('two files with progress: the player sees both and chooses; "keep this phone\'s file" changes nothing', async () => {
  const w = world({ appleSub: 'a1', answer: 'keep_here' });
  const keptId = w.fake.seedUser('apple:a1');
  w.profiles.set(keptId, profile(keptId, { displayName: 'Old phone', stars: 9, rankIndex: 4, rank: 'Inspector', stats: { casesClosed: 6, correctAccusations: 6, averageScore: 90, bestScore: 99, questionsAsked: 40 } }));
  await w.auth.accessToken();
  const guestId = (await w.auth.currentUserId())!;
  w.profiles.set(guestId, withProgress(guestId));
  const out = await keepFile('apple', w.deps);
  assert.deepEqual(out, { kind: 'kept_here', provider: 'apple' });
  assert.equal(w.asked.length, 1);
  assert.deepEqual(w.asked[0].here, { name: 'Aksoy', rank: 'Detective', rankIndex: 1, casesClosed: 1, stars: 2, plus: false });
  assert.deepEqual(w.asked[0].saved, { name: 'Old phone', rank: 'Inspector', rankIndex: 4, casesClosed: 6, stars: 9, plus: false });
  assert.equal(await w.auth.currentUserId(), guestId);
  assert.deepEqual(await w.auth.account(), { anonymous: true, providers: [] });
  assert.equal(w.merges.length, 0);
  assert.ok(!w.log.some((l) => l.startsWith('rc-login')));
  assert.ok(w.fake.calls.some((c) => c.startsWith('POST logout')), 'the sealed file\'s session on this phone was ended');
});

test('two files with progress: "open the sealed file" merges this phone\'s work into it', async () => {
  const w = world({ appleSub: 'a1', answer: 'open_saved' });
  const keptId = w.fake.seedUser('apple:a1');
  await w.auth.accessToken();
  const guestId = (await w.auth.currentUserId())!;
  w.profiles.set(guestId, withProgress(guestId));
  const out = await keepFile('apple', w.deps);
  assert.deepEqual(out, { kind: 'opened', provider: 'apple', moved: 1, skipped: 0, days: 0 });
  assert.deepEqual(w.merges, [{ into: keptId, guest: guestId }]);
  assert.equal(await w.auth.currentUserId(), keptId);
});

test('closing the two-files card is a cancel: nothing changes', async () => {
  const w = world({ appleSub: 'a1', answer: 'cancel' });
  w.fake.seedUser('apple:a1');
  await w.auth.accessToken();
  const guestId = (await w.auth.currentUserId())!;
  w.profiles.set(guestId, withProgress(guestId));
  assert.deepEqual(await keepFile('apple', w.deps), { kind: 'cancelled' });
  assert.equal(await w.auth.currentUserId(), guestId);
});

test('the merge fails (offline): this phone keeps its file, the sealed file\'s session is ended, a retry works', async () => {
  const w = world({ appleSub: 'a1', mergeFails: true });
  const keptId = w.fake.seedUser('apple:a1');
  await w.auth.accessToken();
  const guestId = (await w.auth.currentUserId())!;
  assert.deepEqual(await keepFile('apple', w.deps), { kind: 'failed', reason: 'network' });
  assert.equal(await w.auth.currentUserId(), guestId);
  assert.ok(w.log.includes('event:keep_file_failed'));
  // back online
  const again = world({ appleSub: 'a1' });
  again.fake.users = w.fake.users;
  const retry = await keepFile('apple', { ...w.deps, api: { ...w.deps.api, merge: again.deps.api.merge } });
  assert.equal(retry.kind, 'opened');
  assert.equal(await w.auth.currentUserId(), keptId);
});

test('Google: link through the browser keeps the id; closing the browser cancels', async () => {
  const w = world({ googleSub: 'g1' });
  await w.auth.accessToken();
  const id = await w.auth.currentUserId();
  assert.deepEqual(await keepFile('google', w.deps), { kind: 'linked', provider: 'google' });
  assert.equal(await w.auth.currentUserId(), id);
  assert.deepEqual(await w.auth.account(), { anonymous: false, providers: ['google'] });

  const c = world();
  await c.auth.accessToken();
  assert.deepEqual(await keepFile('google', c.deps), { kind: 'cancelled' });
  assert.deepEqual(c.log.filter((l) => l.startsWith('browser')), ['browser-link']);
});

test('Google conflict: a second browser trip signs in to the sealed file, then the same choice', async () => {
  const w = world({ googleSub: 'g1', answer: 'open_saved' });
  const keptId = w.fake.seedUser('google:g1');
  await w.auth.accessToken();
  const guestId = (await w.auth.currentUserId())!;
  w.profiles.set(guestId, withProgress(guestId));
  const out = await keepFile('google', w.deps);
  assert.equal(out.kind, 'opened');
  assert.deepEqual(w.log.filter((l) => l.startsWith('browser')), ['browser-link', 'browser-signin']);
  assert.equal(w.asked.length, 1);
  assert.equal(await w.auth.currentUserId(), keptId);
  assert.deepEqual(w.log.filter((l) => l.startsWith('rc-')), [`rc-login:${keptId}`, 'rc-sync']);
});

test('offline at the link, or no Supabase in the build: a clear failure, nothing changed', async () => {
  const w = world({ appleSub: 'a1' });
  await w.auth.accessToken();
  w.fake.offline = 1;
  assert.deepEqual(await keepFile('apple', w.deps), { kind: 'failed', reason: 'network' });
  assert.deepEqual(await w.auth.account(), { anonymous: true, providers: [] });

  const bare = world({ appleSub: 'a1' });
  const noAuth = createAuthCore({ gotrue: null, storage: memoryStorage(), dev: true, randomId: () => 'abcdefgh' });
  assert.deepEqual(await keepFile('apple', { ...bare.deps, auth: noAuth }), { kind: 'failed', reason: 'not_configured' });
});

test('after sealing, signing out gives a fresh guest; signing in again (a conflict for that guest) reopens the file', async () => {
  const w = world({ appleSub: 'a1' });
  await w.auth.accessToken();
  const keptId = await w.auth.currentUserId();
  await keepFile('apple', w.deps);
  await w.auth.signOut();
  await w.auth.accessToken();
  assert.notEqual(await w.auth.currentUserId(), keptId);
  const out = await keepFile('apple', w.deps);
  assert.equal(out.kind, 'opened', 'a blank guest needs no choice');
  assert.equal(await w.auth.currentUserId(), keptId);
});

test('which buttons: Apple only on iOS where available; Google on Android, and on iOS only beside Apple (4.8); none on web', () => {
  const both = parseProviders('apple, Google,unknown');
  assert.deepEqual(both, ['apple', 'google']);
  assert.deepEqual(offeredProviders({ os: 'ios', enabled: both, appleAvailable: true }), ['apple', 'google']);
  assert.deepEqual(offeredProviders({ os: 'ios', enabled: ['google'], appleAvailable: true }), []);
  assert.deepEqual(offeredProviders({ os: 'ios', enabled: both, appleAvailable: false }), []);
  assert.deepEqual(offeredProviders({ os: 'android', enabled: both, appleAvailable: false }), ['google']);
  assert.deepEqual(offeredProviders({ os: 'web', enabled: both, appleAvailable: false }), []);
  assert.deepEqual(parseProviders(undefined), []);
});

test('the gentle prompt: once, after a real (non-tutorial) case closes, for a guest file only', () => {
  const closed = (caseId: string) => ({ sessionId: caseId, caseId, title: '', status: 'closed' as const, at: 1 });
  const base = { tutorialIds: ['first-watch'], answered: false, available: true };
  assert.equal(shouldPrompt({ ...base, profile: { history: [] } }), false);
  assert.equal(shouldPrompt({ ...base, profile: { history: [closed('first-watch')] } }), false, 'not for the tutorial');
  assert.equal(shouldPrompt({ ...base, profile: { history: [{ ...closed('kessler'), status: 'active' as const }] } }), false, 'not mid-case');
  assert.equal(shouldPrompt({ ...base, profile: { history: [closed('first-watch'), closed('kessler')] } }), true);
  assert.equal(shouldPrompt({ ...base, answered: true, profile: { history: [closed('kessler')] } }), false, 'dismissed forever');
  assert.equal(shouldPrompt({ ...base, available: false, profile: { history: [closed('kessler')] } }), false, 'web / not configured');
  assert.equal(shouldPrompt({ ...base, profile: { history: [closed('kessler')], account: { anonymous: false } } }), false, 'already sealed');
  assert.equal(hasProgress(profile('x')), false);
  assert.equal(hasProgress(withProgress('x')), true);
});

test('strings: EN and TR have the same keys and the same {placeholders}; Turkish says Komiser', () => {
  const en = strings.en as Record<string, string>;
  const tr = strings.tr as Record<string, string>;
  assert.deepEqual(Object.keys(tr).sort(), Object.keys(en).sort());
  const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();
  for (const k of Object.keys(en)) if (!k.endsWith('_one')) assert.equal(ph(tr[k]), ph(en[k]), k);
  assert.ok(tr['w32s.prompt.text'].includes('Komiser'));
  assert.ok(en['w32s.prompt.text'].includes('Detective'));
});
