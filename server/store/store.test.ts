// Wave 10 (platform): store contract — optimistic concurrency, editions, the Supabase store against a mocked PostgREST.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { FileStore } from './fileStore.ts';
import { SupabaseStore } from './supabaseStore.ts';
import { KeyedMutex, MemoryRateLimiter, RevConflict, isRevConflict, summarize, type SessionRecord } from './store.ts';
import { logicHash, logicSkeleton } from './editions.ts';
import { newSessionState } from '../engine/state.ts';
import { kessler } from '../cases/kessler.ts';
import { firstWatch } from '../cases/first-watch.ts';
import type { CaseDefinition } from '../engine/types.ts';

const tmp = () => new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-store-')));
const record = (id: string = crypto.randomUUID(), owner = 'dev-owner-0001'): SessionRecord => {
  const now = Date.now();
  return { id, userId: owner, members: [owner], caseId: firstWatch.id, updatedAt: now, lastSeen: now, state: newSessionState(firstWatch, 'Lx', now, { id: owner, name: 'A' }) };
};
const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

test('file store: a save names the rev it read; a stale save is refused with RevConflict', async () => {
  const store = tmp();
  const rec = record();
  await store.saveSession(rec);
  assert.equal(rec.rev, 1);
  // a second create of the same id is a conflict
  await assert.rejects(() => store.saveSession({ ...record(rec.id), rev: 0 }), isRevConflict);

  const a = (await store.getSession(rec.id))!;
  const b = (await store.getSession(rec.id))!;
  assert.equal(a.rev, 1);
  a.state.version += 1;
  await store.saveSession(a);
  assert.equal(a.rev, 2);
  b.state.version += 5;
  await assert.rejects(() => store.saveSession(b), (e) => e instanceof RevConflict && e.expected === 1);
  assert.equal((await store.getSession(rec.id))!.state.version, a.state.version, 'the stale write did not land');
});

test('file store: of two parallel saves from the same rev exactly one wins', async () => {
  const store = tmp();
  const rec = record();
  await store.saveSession(rec);
  const copies = await Promise.all([store.getSession(rec.id), store.getSession(rec.id), store.getSession(rec.id)]);
  const results = await Promise.allSettled(copies.map((c, i) => { c!.state.version = 10 + i; return store.saveSession(c!); }));
  assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1);
  assert.ok(results.filter((r) => r.status === 'rejected').every((r) => isRevConflict((r as PromiseRejectedResult).reason)));
});

test('file store: legacy records without rev load as rev 0 and can still be saved', async () => {
  const store = tmp();
  const rec = record();
  await store.saveSession(rec);
  // simulate a file written before wave 10
  const raw = (await store.getSession(rec.id))!;
  delete raw.rev;
  const { promises: fs } = await import('node:fs');
  const root = (store as unknown as { root: string }).root;
  await fs.writeFile(path.join(root, 'sessions', `${rec.id}.json`), JSON.stringify(raw));
  const legacy = (await store.getSession(rec.id))!;
  assert.equal(legacy.rev, 0);
  await store.saveSession(legacy);
  assert.equal(legacy.rev, 1);
});

test('file store: the question quota is taken atomically', async () => {
  const store = tmp();
  const day = '2026-11-30';
  const out = await Promise.all(Array.from({ length: 12 }, () => store.consumeQuestion('dev-q-0001', day, 5)));
  assert.equal(out.filter((o) => o.allowed).length, 5);
  assert.equal(await store.countQuestions('dev-q-0001', day), 5);
  assert.equal(await store.incrementQuestions('dev-q-0001', day, -1), 4, 'a refused question is given back');
});

test('presence keeps the "seen" marker outside the session state', async () => {
  const store = tmp();
  await store.touch('s1', 'u1', 7);
  await store.touch('s1', 'u1');
  const rows = await store.presenceRows('s1');
  assert.equal(rows.u1.seen, 7, 'a plain touch does not lower the marker');
  assert.ok(Date.now() - rows.u1.at < 1000);
});

test('summaries carry what the lists need, without the state', () => {
  const rec = record();
  rec.state.v2!.log.push({ from: 'player', action: 'ask', actorId: 'dev-owner-0001' } as never, { from: 'player', action: 'ask', actorId: 'dev-guest-0001' } as never);
  const s = summarize(rec);
  assert.equal(s.caseHash, 'Lx');
  assert.deepEqual(s.asked, { 'dev-owner-0001': 1, 'dev-guest-0001': 1 });
  assert.ok(!('state' in s));
});

test('KeyedMutex and the memory limiter forget idle keys (L2)', async () => {
  const m = new KeyedMutex();
  await Promise.all([m.run('a', async () => 1), m.run('a', async () => 2), m.run('b', async () => 3)]);
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(m.size, 0);
  const l = new MemoryRateLimiter();
  assert.equal(l.hit('k', 2, 60_000, 0), true);
  assert.equal(l.hit('k', 2, 60_000, 1), true);
  assert.equal(l.hit('k', 2, 60_000, 2), false);
  assert.equal(l.hit('k', 2, 60_000, 60_001), true, 'a new window');
  l.hit('other', 1, 60_000, 11 * 60_000 + 60_002);
  assert.equal(l.size, 1, 'old windows are pruned');
});

// ───────────────────────────── editions (H1)

test('the logic hash ignores wording but not structure', async () => {
  const base = await logicHash(kessler);
  const typo = clone(kessler) as CaseDefinition & { meta: { title: { en: string; tr: string } } };
  typo.meta.title = { en: `${typo.meta.title.en} `, tr: 'Kessler Atölyesi (düzeltilmiş)' };
  assert.equal(await logicHash(typo), base, 'a title fix keeps the edition');

  // a document line keeps its marked phrases → same edition; adding a marked phrase changes it
  const doc = clone(kessler);
  const ev = doc.evidence.find((e) => e.body?.some((l) => typeof l === 'object' && /\{\{/.test(l.en)))!;
  const i = ev.body!.findIndex((l) => typeof l === 'object' && /\{\{/.test(l.en));
  const line = ev.body![i] as { en: string; tr?: string };
  ev.body![i] = { en: line.en.replace(/\|([^}]*)\}\}/, '|$1 (reworded)}}'), tr: line.tr };
  assert.equal(await logicHash(doc), base, 'rewording a marked phrase keeps the edition');
  ev.body![i] = { en: `${line.en} {{f-extra|new}}`, tr: line.tr };
  assert.notEqual(await logicHash(doc), base, 'a new marked phrase is a new edition');

  const logic = clone(kessler);
  logic.v2!.clock.minutesPerDay += 30;
  assert.notEqual(await logicHash(logic), base, 'a clock change is a new edition');
  assert.equal(logicSkeleton({ en: 'Who was at {where} at {time}?', tr: '{where} … {time}' }), '§{where}{time}');
});

test('file store keeps editions by hash, frozen on the way back', async () => {
  const store = tmp();
  const h = await logicHash(firstWatch);
  assert.equal(await store.hasEdition(firstWatch.id, h), false);
  await store.putEdition(firstWatch, h);
  await store.putEdition(firstWatch, h); // idempotent
  const back = (await store.getEdition(firstWatch.id, h))!;
  assert.equal(back.id, firstWatch.id);
  assert.ok(Object.isFrozen(back) && Object.isFrozen(back.suspects));
  assert.equal(await store.getEdition(firstWatch.id, 'Lnope'), null);
});

// ───────────────────────────── Supabase store over a mocked PostgREST

function mockRest(handler: (method: string, url: URL, body: unknown) => { status?: number; json?: unknown }) {
  const calls: { method: string; url: URL; body: unknown; prefer?: string }[] = [];
  const f = (async (input: string | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    const body = init?.body ? JSON.parse(String(init.body)) : undefined;
    const method = init?.method ?? 'GET';
    calls.push({ method, url, body, prefer: (init?.headers as Record<string, string>)?.prefer });
    const r = handler(method, url, body);
    return new Response(r.json === undefined ? '' : JSON.stringify(r.json), { status: r.status ?? 200 });
  }) as typeof fetch;
  return { f, calls };
}

test('supabase store: saves go through save_session with the expected rev; -1 is a conflict, -2 a taken room', async () => {
  let answer = 1;
  const { f, calls } = mockRest(() => ({ json: answer }));
  const store = new SupabaseStore('https://x.supabase.co', 'svc', f);
  const rec = record('11111111-1111-4111-8111-111111111111');
  await store.saveSession(rec);
  assert.equal(rec.rev, 1);
  const c = calls.at(-1)!;
  assert.equal(c.url.pathname, '/rest/v1/rpc/save_session');
  assert.equal((c.body as { p_expected_rev: number }).p_expected_rev, 0);
  assert.equal((c.body as { p_case_hash: string }).p_case_hash, 'Lx');
  assert.equal((c.body as { p_summary: { caseId: string } }).p_summary.caseId, firstWatch.id);
  assert.match(c.prefer ?? '', /return=minimal/, 'H2: no row echo');

  answer = 2;
  await store.saveSession(rec);
  assert.equal((calls.at(-1)!.body as { p_expected_rev: number }).p_expected_rev, 1);
  assert.equal(rec.rev, 2);

  answer = -1;
  await assert.rejects(() => store.saveSession(rec), isRevConflict);
  answer = -2;
  await assert.rejects(() => store.saveSession({ ...rec, rev: 0 }), /room_taken/);
});

test('supabase store: one request per session read, two per list, one per pulse', async () => {
  const sid = '22222222-2222-4222-8222-222222222222';
  const state = record(sid).state;
  const { f, calls } = mockRest((_m, url) => {
    const p = url.pathname + url.search;
    if (p.includes('game_sessions?id=eq.') && p.includes('session_state(state,rev)')) {
      return { json: [{ id: sid, owner_id: 'o', case_id: 'first-watch', updated_at: '2026-11-30T10:00:00Z', last_seen: 5, session_state: { state, rev: 4 }, session_players: [{ user_id: 'o' }, { user_id: 'g' }] }] };
    }
    if (p.includes('game_sessions?owner_id=eq.')) {
      return { json: [{ id: 'a', owner_id: 'o', case_id: 'kessler-workshop', case_hash: 'L1', status: 'closed', mode: 'solo', updated_at: '2026-11-29T10:00:00Z', summary: { stars: 3, score: 80 } }] };
    }
    if (p.includes('session_players?user_id=eq.')) {
      return { json: [{ game_sessions: { id: 'b', owner_id: 'h', case_id: 'kessler-workshop', case_hash: 'L1', status: 'active', mode: 'coop', updated_at: '2026-11-30T10:00:00Z', summary: {} } }, { game_sessions: { id: 'a', owner_id: 'o', case_id: 'kessler-workshop', case_hash: 'L1', status: 'closed', mode: 'solo', updated_at: '2026-11-29T10:00:00Z', summary: {} } }] };
    }
    if (p.includes('select=owner_id,status,session_state(version)')) {
      return { json: [{ owner_id: 'o', status: 'active', session_state: { version: 9 }, session_players: [{ user_id: 'o', last_seen: new Date().toISOString() }, { user_id: 'g', last_seen: '2026-01-01T00:00:00Z' }] }] };
    }
    return { json: [] };
  });
  const store = new SupabaseStore('https://x.supabase.co', 'svc', f);
  const s = (await store.getSession(sid))!;
  assert.equal(calls.length, 1);
  assert.equal(s.rev, 4);
  assert.deepEqual(s.members, ['o', 'g']);

  const list = await store.listSummaries('o');
  assert.equal(calls.length, 3);
  assert.deepEqual(list.map((x) => x.id), ['b', 'a'], 'newest first, no duplicates');
  assert.equal(list[1].stars, 3);
  assert.ok(calls.slice(1, 3).every((c) => !c.url.search.includes('session_state')), 'lists never read states');

  const pulse = (await store.pulseInfo(sid))!;
  assert.equal(calls.length, 4);
  assert.equal(pulse.version, 9);
  assert.deepEqual(pulse.members, ['o', 'g']);
});

test('supabase store: quota, limiter, editions and deletion go to their RPCs / tables', async () => {
  const { f, calls } = mockRest((_m, url) => {
    if (url.pathname.endsWith('/rpc/consume_question')) return { json: { allowed: false, count: 80 } };
    if (url.pathname.endsWith('/rpc/rate_hit')) return { status: 404, json: { message: 'no such function' } };
    return { json: [] };
  });
  const store = new SupabaseStore('https://x.supabase.co', 'svc', f);
  assert.deepEqual(await store.consumeQuestion('u', '2026-11-30', 80), { allowed: false, count: 80 });
  // the limiter falls back to memory when its RPC is missing (play never blocks on it)
  assert.equal(await store.rateHit('join:u', 1, 60_000), true);
  assert.equal(await store.rateHit('join:u', 1, 60_000), false);
  await store.putEdition(firstWatch, 'Labc');
  const [caseCall, editionCall] = calls.slice(-2);
  assert.equal(caseCall.url.pathname, '/rest/v1/cases');
  assert.equal((caseCall.body as { id: string; published: boolean }).id, firstWatch.id);
  assert.equal(editionCall.url.pathname, '/rest/v1/case_versions');
  assert.match(editionCall.prefer ?? '', /ignore-duplicates/);
  assert.equal((editionCall.body as { content_hash: string }).content_hash, 'Labc');
  await store.deleteUserData('u');
  assert.equal(calls.at(-1)!.url.pathname, '/rest/v1/rpc/delete_player');
});
