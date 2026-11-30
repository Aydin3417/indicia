// Wave 11 (stream D): daily cold-case plays in both stores — one row per (user, day), rev compare-and-swap, newest
// first, erased with the player.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { FileStore } from './fileStore.ts';
import { SupabaseStore } from './supabaseStore.ts';
import { isRevConflict, type DailyPlay } from './store.ts';

const tmp = () => new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-daily-')));
const play = (userId: string, day: string, extra: Partial<DailyPlay> = {}): DailyPlay => ({
  userId, day, number: 3, caseId: 'cc-wrong-wrist', picks: [], solved: false, failed: false, startedAt: Date.parse(`${day}T08:00:00Z`), ...extra,
});

test('file store: a daily play is created once, then saved by rev; a stale save is refused', async () => {
  const store = tmp();
  const p = play('dev-daily-0001', '2026-12-03');
  await store.saveDailyPlay(p);
  assert.equal(p.rev, 1);
  await assert.rejects(() => store.saveDailyPlay(play('dev-daily-0001', '2026-12-03')), isRevConflict, 'a second create of the same day');
  const a = (await store.getDailyPlay('dev-daily-0001', '2026-12-03'))!;
  const b = (await store.getDailyPlay('dev-daily-0001', '2026-12-03'))!;
  a.picks.push('d1');
  await store.saveDailyPlay(a);
  b.picks.push('d2');
  await assert.rejects(() => store.saveDailyPlay(b), isRevConflict);
  assert.deepEqual((await store.getDailyPlay('dev-daily-0001', '2026-12-03'))!.picks, ['d1']);
  assert.equal(await store.getDailyPlay('dev-daily-0001', '2026-12-04'), null);
});

test('file store: plays are listed newest first, limited, and erased with the player', async () => {
  const store = tmp();
  for (const d of ['2026-12-02', '2026-12-05', '2026-12-01', '2026-12-04']) await store.saveDailyPlay(play('dev-daily-0002', d));
  await store.saveDailyPlay(play('dev-daily-0003', '2026-12-05'));
  assert.deepEqual((await store.listDailyPlays('dev-daily-0002', 10)).map((p) => p.day), ['2026-12-05', '2026-12-04', '2026-12-02', '2026-12-01']);
  assert.deepEqual((await store.listDailyPlays('dev-daily-0002', 2)).map((p) => p.day), ['2026-12-05', '2026-12-04']);
  assert.deepEqual(await store.listDailyPlays('dev-nobody-0001', 10), []);
  await store.deleteUserData('dev-daily-0002');
  assert.deepEqual(await store.listDailyPlays('dev-daily-0002', 10), []);
  assert.equal((await store.listDailyPlays('dev-daily-0003', 10)).length, 1, 'other players keep theirs');
});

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

test('supabase store: daily plays — insert ignoring duplicates, update where rev matches, empty answer = conflict', async () => {
  let back: unknown = [{ rev: 1 }];
  const { f, calls } = mockRest(() => ({ json: back }));
  const store = new SupabaseStore('https://x.supabase.co', 'svc', f);
  const uid = '33333333-3333-4333-8333-333333333333';
  const p = play(uid, '2026-12-03');
  await store.saveDailyPlay(p);
  assert.equal(p.rev, 1);
  let c = calls.at(-1)!;
  assert.equal(c.method, 'POST');
  assert.equal(c.url.pathname, '/rest/v1/daily_plays');
  assert.equal(c.url.searchParams.get('on_conflict'), 'user_id,day');
  assert.match(c.prefer ?? '', /return=representation/);
  assert.match(c.prefer ?? '', /ignore-duplicates/);
  assert.deepEqual((c.body as { picks: string[]; day: string; rev: number }).picks, []);
  assert.equal((c.body as { day: string }).day, '2026-12-03');
  assert.equal((c.body as { rev: number }).rev, 1);

  p.picks.push('d4');
  p.solved = true;
  back = [{ rev: 2 }];
  await store.saveDailyPlay(p);
  c = calls.at(-1)!;
  assert.equal(c.method, 'PATCH');
  assert.equal(c.url.searchParams.get('rev'), 'eq.1');
  assert.equal(c.url.searchParams.get('day'), 'eq.2026-12-03');
  assert.equal((c.body as { rev: number; solved: boolean }).rev, 2);
  assert.equal(p.rev, 2);

  back = [];
  await assert.rejects(() => store.saveDailyPlay(p), isRevConflict, 'someone else moved the row');
  await assert.rejects(() => store.saveDailyPlay(play(uid, '2026-12-03')), isRevConflict, 'the day already exists');
});

test('supabase store: daily plays are read back newest first in one request', async () => {
  const uid = '44444444-4444-4444-8444-444444444444';
  const row = (day: string, solved: boolean) => ({
    user_id: uid, day, number: 2, case_id: 'cc-quiet-storm', picks: ['d2', 'r1'], solved, failed: false, proof: solved ? 'a' : null,
    started_at: `${day}T07:00:00+00:00`, ended_at: solved ? `${day}T07:03:00+00:00` : null, rev: 3,
  });
  const { f, calls } = mockRest((_m, url) => (url.pathname.endsWith('/daily_plays') ? { json: [row('2026-12-02', true), row('2026-12-01', false)] } : { json: [] }));
  const store = new SupabaseStore('https://x.supabase.co', 'svc', f);
  const list = await store.listDailyPlays(uid, 400);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url.searchParams.get('order'), 'day.desc');
  assert.equal(calls[0].url.searchParams.get('limit'), '400');
  assert.deepEqual(list.map((p) => [p.day, p.solved, p.proof]), [['2026-12-02', true, 'a'], ['2026-12-01', false, undefined]]);
  assert.equal(list[0].endedAt! - list[0].startedAt, 180_000);
  assert.equal(list[0].rev, 3);
  const one = await store.getDailyPlay(uid, '2026-12-02');
  assert.equal(one?.caseId, 'cc-quiet-storm');
  assert.equal(calls.at(-1)!.url.searchParams.get('user_id'), `eq.${uid}`);
});
