// Wave 11 (stream D): the daily cold case through the HTTP app — no answer before the solve, GET never writes,
// streak across days (missed day resets, replays never double-count), yesterday's grace, analytics, deletion.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import type { DailyPlay, Store } from '../store/store.ts';
import { MemoryAnalytics } from '../analytics.ts';
import { createApp } from './app.ts';
import { COLD_CASES } from '../cold/cases/index.ts';
import type { ColdCase } from '../cold/types.ts';
import type { DailyResponse, DailyView } from '../../shared/api.ts';

const EPOCH = '2026-12-01';
/** Istanbul noon of a day (09:00 UTC) */
const noon = (day: string) => Date.parse(`${day}T09:00:00Z`);

function rig(store: Store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-dailyhttp-')))) {
  const clock = { now: noon(EPOCH) };
  const analytics = new MemoryAnalytics();
  const s = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000, analytics, daily: { now: () => clock.now, epoch: EPOCH } });
  const app = createApp(s, { allowDevAuth: true });
  const call = async <T>(user: string, method: string, url: string, body?: unknown, lang = 'en') => {
    const r = await app.request(url, {
      method,
      headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json', 'accept-language': lang },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { status: r.status, json: (await r.json()) as T, text: '' };
  };
  return { clock, analytics, store, call };
}

const caseOn = (number: number): ColdCase => COLD_CASES[(number - 1) % COLD_CASES.length];
const wrong = (c: ColdCase) => [...c.document.lines, ...c.records].map((x) => x.id).filter((id) => id !== c.answer);

/** Solve the case of the clock's day: optional wrong picks first, then the right one, then the second step. */
async function solve(call: ReturnType<typeof rig>['call'], user: string, misses = 0, lang = 'en'): Promise<DailyResponse> {
  const v = (await call<DailyView>(user, 'GET', '/v2/daily', undefined, lang)).json;
  const c = caseOn(v.number);
  await call(user, 'POST', '/v2/daily/start', {}, lang);
  for (const id of wrong(c).slice(0, misses)) await call(user, 'POST', '/v2/daily/answer', { day: v.day, pickId: id }, lang);
  let r = (await call<DailyResponse>(user, 'POST', '/v2/daily/answer', { day: v.day, pickId: c.answer }, lang)).json;
  if (c.proof) r = (await call<DailyResponse>(user, 'POST', '/v2/daily/answer', { day: v.day, proofId: c.proof.answer }, lang)).json;
  return r;
}

test('GET /v2/daily: today’s case, everyone the same one, no answer anywhere, and nothing written', async () => {
  const { call, store } = rig();
  let writes = 0;
  const save = store.saveDailyPlay.bind(store);
  store.saveDailyPlay = async (p: DailyPlay) => { writes += 1; return save(p); };
  const a = await call<DailyView>('daily-a-000001', 'GET', '/v2/daily');
  const b = await call<DailyView>('daily-b-000001', 'GET', '/v2/daily', undefined, 'tr');
  assert.equal(a.status, 200);
  assert.equal(a.json.number, 1);
  assert.equal(a.json.day, EPOCH);
  assert.equal(b.json.number, 1, 'the same case for everyone');
  assert.equal(a.json.play.status, 'unopened');
  assert.equal(a.json.maxAttempts, 3);
  assert.equal(a.json.msToNext, 12 * 3_600_000);
  const c = caseOn(1);
  assert.equal(a.json.case.title, c.title.en);
  assert.equal(b.json.case.title, c.title.tr, 'Accept-Language picks the Turkish text');
  for (const [v, lang] of [[a.json, 'en'], [b.json, 'tr']] as const) {
    const json = JSON.stringify(v);
    assert.ok(!json.includes(c.explanation[lang]));
    assert.ok(!/answerId|"correct"|"explanation"|"share"/.test(json));
    for (const o of c.proof?.options ?? []) assert.ok(!json.includes(o.text[lang]));
  }
  assert.equal(writes, 0, 'a GET never writes');
  assert.equal(await store.getDailyPlay('dev-daily-a-000001', EPOCH), null);
});

test('start → wrong pick → right pick → second step; the explanation and share line only at the end', async () => {
  const { call, analytics } = rig();
  const U = 'daily-solve-0001';
  const c = caseOn(1);
  const started = await call<DailyResponse>(U, 'POST', '/v2/daily/start', {}, 'tr');
  assert.equal(started.json.event.kind, 'started');
  assert.equal(started.json.view.play.status, 'open');
  await call(U, 'POST', '/v2/daily/start', {}, 'tr'); // idempotent
  assert.equal(analytics.events.filter((e) => e.event === 'daily_open').length, 1, 'daily_open once');

  const w = await call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: EPOCH, pickId: wrong(c)[0] }, 'tr');
  assert.equal(w.json.event.kind, 'wrong');
  assert.equal(w.json.view.play.attemptsLeft, 2);
  assert.deepEqual(w.json.view.play.picks, [{ id: wrong(c)[0], ok: false }]);
  assert.ok(!JSON.stringify(w.json).includes(c.explanation.tr));

  const again = await call<{ code: string; reason: string }>(U, 'POST', '/v2/daily/answer', { day: EPOCH, pickId: wrong(c)[0] }, 'tr');
  assert.equal(again.status, 409, 'the same item twice costs nothing');
  assert.equal(again.json.reason, 'already');

  const r = await call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: EPOCH, pickId: c.answer }, 'tr');
  assert.equal(r.json.event.kind, 'right');
  if (c.proof) {
    assert.equal(r.json.view.play.status, 'proving');
    assert.equal(r.json.view.play.explanation, undefined);
    assert.equal(r.json.view.play.proof?.options.length, c.proof.options.length);
    const p = await call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: EPOCH, proofId: c.proof.answer }, 'tr');
    assert.equal(p.json.event.kind, 'proved');
    assert.equal(p.json.view.play.status, 'solved');
    assert.equal(p.json.view.play.explanation, c.explanation.tr);
    assert.match(p.json.view.play.share!, /^Indicia #1 🔎🟩⭐ · 1 dk · 🔥1$/);
    assert.equal(p.json.view.streak.current, 1);
  }
  const solved = analytics.events.filter((e) => e.event === 'daily_solved');
  assert.equal(solved.length, 1);
  assert.equal(solved[0].props.number, 1);
  assert.equal(solved[0].props.misses, 1);

  const closed = await call<{ reason: string }>(U, 'POST', '/v2/daily/answer', { day: EPOCH, pickId: wrong(c)[1] }, 'tr');
  assert.equal(closed.status, 409);
  assert.equal(closed.json.reason, 'already', 'a closed case takes no more picks');

  const shared = await call<{ ok: boolean }>(U, 'POST', '/events', { name: 'daily_shared', props: { number: 1 } });
  assert.equal(shared.status, 200);
  assert.ok(analytics.events.some((e) => e.event === 'daily_shared'));
});

test('three misses: failed, the answer is shown, the starting day off keeps the streak', async () => {
  const { call, clock } = rig();
  const U = 'daily-fail-0001';
  await solve(call, U);
  clock.now = noon('2026-12-02');
  const c = caseOn(2);
  let last!: DailyResponse;
  for (const id of wrong(c).slice(0, 3)) last = (await call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: '2026-12-02', pickId: id })).json;
  assert.equal(last.event.kind, 'failed');
  assert.equal(last.view.play.status, 'failed');
  assert.equal(last.view.play.answerId, c.answer);
  assert.equal(last.view.play.explanation, c.explanation.en);
  // W25-D: the day off a new detective starts with covers the failed day; the run carries over
  assert.equal(last.view.streak.current, 1);
  assert.equal(last.view.streak.daysOff, 0);
  assert.deepEqual(last.view.streak.covered, ['2026-12-02']);
  assert.deepEqual(last.view.week.slice(-2).map((w) => [w.status, !!w.covered]), [['solved', false], ['failed', true]]);
  assert.match(last.view.play.share!, /^Indicia #2 🔎🔎🔎🟥 · \d+ min$/);
  // a second failed day with the bank empty resets it
  clock.now = noon('2026-12-03');
  const c3 = caseOn(3);
  for (const id of wrong(c3).slice(0, 3)) last = (await call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: '2026-12-03', pickId: id })).json;
  assert.equal(last.view.streak.current, 0);
  assert.equal(last.view.streak.best, 1);
});

test('streak across days: +1 a day, same-day replays never count twice, a day off covers one missed day', async () => {
  const { call, clock } = rig();
  const U = 'daily-streak-001';
  const days = ['2026-12-01', '2026-12-02', '2026-12-03'];
  for (const d of days) {
    clock.now = noon(d);
    const r = await solve(call, U, 1);
    assert.equal(r.view.number, days.indexOf(d) + 1);
  }
  let v = (await call<DailyView>(U, 'GET', '/v2/daily')).json;
  assert.equal(v.streak.current, 3);
  // replaying the same day: refused, nothing changes
  const replay = await call<{ reason: string }>(U, 'POST', '/v2/daily/answer', { day: '2026-12-03', pickId: caseOn(3).answer });
  assert.equal(replay.status, 409);
  await call(U, 'POST', '/v2/daily/start', {});
  v = (await call<DailyView>(U, 'GET', '/v2/daily')).json;
  assert.equal(v.streak.current, 3);
  assert.equal(v.streak.solvedTotal, 3);
  // the next day, not yet played: the streak still stands
  clock.now = noon('2026-12-04');
  v = (await call<DailyView>(U, 'GET', '/v2/daily')).json;
  assert.equal(v.streak.current, 3);
  assert.equal(v.number, 4);
  assert.equal(v.tomorrow.number, 5);
  assert.equal(v.tomorrow.title, caseOn(5).title.en);
  assert.deepEqual(v.week.map((w) => w.status), ['before', 'before', 'before', 'solved', 'solved', 'solved', 'today']);
  // skip the 4th entirely; on the 5th the day off has covered it and the run goes on
  clock.now = noon('2026-12-05');
  v = (await call<DailyView>(U, 'GET', '/v2/daily')).json;
  assert.equal(v.streak.current, 3);
  assert.deepEqual(v.streak.covered, ['2026-12-04']);
  let r = await solve(call, U);
  assert.equal(r.view.streak.current, 4);
  assert.deepEqual(r.view.history.map((h) => h.day), ['2026-12-05', '2026-12-03', '2026-12-02', '2026-12-01']);
  // skip two more days: one bank was spent, nothing left — the run is gone, solving starts a new one
  clock.now = noon('2026-12-08');
  r = await solve(call, U);
  assert.equal(r.view.streak.current, 1);
  assert.equal(r.view.streak.best, 4);
});

test('day boundary: a case opened before midnight can be finished after it; older days are closed', async () => {
  const { call, clock } = rig();
  const U = 'daily-midnight-1';
  clock.now = Date.parse('2026-12-01T20:58:00Z'); // 23:58 in Istanbul
  const opened = (await call<DailyResponse>(U, 'POST', '/v2/daily/start', {})).json;
  assert.equal(opened.view.day, '2026-12-01');
  assert.equal(opened.view.msToNext, 120_000);
  clock.now = Date.parse('2026-12-01T21:01:00Z'); // 00:01, a new day
  const today = (await call<DailyView>(U, 'GET', '/v2/daily')).json;
  assert.equal(today.day, '2026-12-02');
  assert.equal(today.number, 2);
  const c = caseOn(1);
  const late = await call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: '2026-12-01', pickId: c.answer });
  assert.equal(late.status, 200, 'yesterday’s open file can still be closed');
  assert.equal(late.json.view.day, '2026-12-01');
  assert.equal(late.json.view.number, 1);
  // a day never opened is not playable after it ends; nor anything older
  const other = await call<{ reason: string }>('daily-midnight-2', 'POST', '/v2/daily/answer', { day: '2026-12-01', pickId: c.answer });
  assert.equal(other.status, 409);
  assert.equal(other.json.reason, 'phase');
  clock.now = noon('2026-12-03');
  const old = await call<{ reason: string }>(U, 'POST', '/v2/daily/answer', { day: '2026-12-01', pickId: wrong(c)[0] });
  assert.equal(old.status, 409);
  // bad input
  assert.equal((await call(U, 'POST', '/v2/daily/answer', { day: '2026-12-03' })).status, 400);
  assert.equal((await call(U, 'POST', '/v2/daily/answer', { day: '2026-12-03', pickId: 'x1' })).status, 400);
  assert.equal((await call(U, 'POST', '/v2/daily/answer', { day: '2026-12-03', pickId: 'd99' })).status, 400);
});

test('two instances picking at once: both picks land, none is lost', async () => {
  const shared = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-dailyrace-')));
  const a = rig(shared);
  const b = rig(shared);
  const U = 'daily-race-00001';
  const c = caseOn(1);
  await a.call(U, 'POST', '/v2/daily/start', {});
  const [w1, w2] = wrong(c);
  const out = await Promise.all([
    a.call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: EPOCH, pickId: w1 }),
    b.call<DailyResponse>(U, 'POST', '/v2/daily/answer', { day: EPOCH, pickId: w2 }),
  ]);
  assert.ok(out.every((r) => r.status === 200));
  const stored = (await shared.getDailyPlay(`dev-${U}`, EPOCH))!;
  assert.deepEqual([...stored.picks].sort(), [w1, w2].sort());
});

test('DELETE /me erases the player’s cold-case plays', async () => {
  const { call, store } = rig();
  const U = 'daily-delete-001';
  await solve(call, U);
  assert.equal((await store.listDailyPlays(`dev-${U}`, 10)).length, 1);
  assert.equal((await call(U, 'DELETE', '/me')).status, 200);
  assert.equal((await store.listDailyPlays(`dev-${U}`, 10)).length, 0);
  const v = (await call<DailyView>(U, 'GET', '/v2/daily')).json;
  assert.equal(v.play.status, 'unopened');
  assert.equal(v.streak.solvedTotal, 0);
});
