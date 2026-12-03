// W22-M: the service record and commendations (server/career.ts). Derived from session summaries and daily plays,
// never stored; awarded only by the server.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { kessler } from '../cases/kessler.ts';
import { ALL_CASES } from '../cases/index.ts';
import { firstWatch } from '../cases/first-watch.ts';
import type { Profile, V2Response } from '../../shared/api.ts';
import { runPath } from './v2/validate.ts';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import { createApp } from '../http/app.ts';
import { summarize, type DailyPlay, type SessionSummary } from '../store/store.ts';
import { buildCareer, careerFacts, COMMENDATIONS, markAssistRun } from '../career.ts';

const ideal = () => runPath(kessler, kessler.v2!.idealPath);

function harness() {
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w22m-')));
  const service = new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 });
  const app = createApp(service, { allowDevAuth: true });
  const call = async <T = V2Response & { sessionId: string }>(user: string, method: string, url: string, body?: unknown) => {
    const res = await app.request(url, { method, headers: { authorization: `Bearer dev.${user}`, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, json: (await res.json()) as T };
  };
  return { store, service, call };
}

test('careerFacts: nothing while open; the ideal Kessler run closes with a confession and its facts', () => {
  const run = ideal();
  assert.equal(run.failures.length, 0, JSON.stringify(run.failures));
  const open = runPath(kessler, kessler.v2!.idealPath.slice(0, 3));
  assert.equal(careerFacts(open.st), undefined);
  const c = careerFacts(run.st)!;
  assert.ok(c, 'closed run has facts');
  assert.equal(c.outcome, 'confession');
  assert.ok(c.day >= 1 && c.day <= kessler.v2!.clock.days);
  assert.ok(c.lies > 0, 'the ideal run breaks claims');
  assert.ok(c.confirmed > 0);
  assert.equal(c.wrong, 0);
  assert.equal(c.hints, 0);
  assert.equal(c.detective, undefined, 'a run with no assist record says nothing about Detective');
});

test('markAssistRun: detective sticks only while the player never acts in guided', () => {
  const s = ideal().st.v2!;
  delete s.assistRun;
  const assist: Record<string, 'guided' | 'detective'> = { a: 'detective' };
  s.assist = assist;
  markAssistRun(s, 'a');
  markAssistRun(s, 'a');
  assert.equal((s.assistRun as Record<string, string> | undefined)?.a, 'detective');
  assist.a = 'guided';
  markAssistRun(s, 'a');
  assist.a = 'detective';
  markAssistRun(s, 'a');
  assert.equal((s.assistRun as Record<string, string> | undefined)?.a, 'guided');
  markAssistRun(s, 'b');
  assert.equal((s.assistRun as Record<string, string> | undefined)?.b, 'guided', 'no assist entry = guided (the server default)');
});

test('service: the assist switch is not play; actions under Detective are recorded; profile carries the career', async () => {
  const { store, call } = harness();
  const user = 'player-w22m-0001';
  const start = await call(user, 'POST', '/sessions', { caseId: kessler.id });
  assert.equal(start.status, 200, JSON.stringify(start.json));
  const id = start.json.sessionId;
  await call(user, 'POST', `/sessions/${id}/v2/assist`, { level: 'detective' });
  assert.equal((await store.getSession(id))!.state.v2!.assistRun, undefined, 'switching level is not an action');
  const place = (await call<{ map: { places: { id: string }[] } }>(user, 'GET', `/sessions/${id}/v2`)).json.map.places[0].id;
  const moved = await call(user, 'POST', `/sessions/${id}/v2/travel`, { locationId: place });
  assert.equal(moved.status, 200, JSON.stringify(moved.json));
  const uid = (await store.getSession(id))!.userId;
  assert.equal((await store.getSession(id))!.state.v2!.assistRun?.[uid], 'detective');

  // close it on the ideal run, keeping the Detective record of this player
  const rec = (await store.getSession(id))!;
  const run = ideal();
  run.st.v2!.assistRun = { [uid]: 'detective' };
  rec.state.v2 = run.st.v2;
  rec.state.statements = run.st.statements;
  rec.state.hintsUsed = [];
  rec.state.status = 'closed';
  rec.state.result = run.st.result;
  await store.saveSession(rec);

  const me = await call<Profile>(user, 'GET', '/me');
  assert.equal(me.status, 200);
  const career = me.json.career!;
  assert.ok(career, 'profile.career present');
  const got = new Map(career.commendations.map((c) => [c.id, c]));
  for (const k of ['first_close', 'confession', 'detective_clean', 'clean_filings']) {
    assert.equal(got.get(k)?.earned, true, `${k} earned`);
    assert.equal(got.get(k)?.sessionId, id, `${k} names the run that earned it (verdict medal moment)`);
  }
  assert.equal(got.get('cold_first')?.earned, false);
  assert.deepEqual(got.get('lies_25')?.progress?.of, 25);
  assert.equal(career.totals.casesClosed, 1);
  assert.equal(career.ranks.length, 6, 'the rank ladder rides along (perks are client-side cosmetics)');
  assert.equal(career.totals.confessions, 1);
  assert.equal(career.totals.commendationsTotal, COMMENDATIONS.length + ALL_CASES.length, '19 commendations + one secret per case');
  const kess = career.cases.find((c) => c.caseId === kessler.id)!;
  assert.equal(kess.closed, 1);
  assert.equal(kess.outcome, 'confession');
  assert.equal(kess.detective, true);
  assert.equal(kess.days, kessler.v2!.clock.days);
  assert.ok(kess.needs.deductionsTotal > 0 && kess.needs.rounds > 0 && kess.needs.clockMinutes > 0);
  assert.equal(kess.sessionId, id);
  // secrets: sealed and spoiler-free until earned
  const sealed = career.commendations.filter((c) => c.group === 'secret' && !c.earned);
  assert.ok(sealed.length >= 5);
  for (const c of sealed) assert.equal(c.sealed, true);
  // a second account sees none of it
  const other = await call<Profile>('player-w22m-0002', 'GET', '/me');
  assert.equal(other.json.career!.commendations.filter((c) => c.earned).length, 0);
});

test('service: a pre-W22 closed save (no assist record, no career facts) still lists and still counts the basics', async () => {
  const { store, call } = harness();
  const user = 'player-w22m-0003';
  const start = await call(user, 'POST', '/sessions', { caseId: kessler.id });
  const rec = (await store.getSession(start.json.sessionId))!;
  const run = ideal();
  delete run.st.v2!.assistRun;
  rec.state.v2 = run.st.v2;
  rec.state.status = 'closed';
  rec.state.result = run.st.result;
  await store.saveSession(rec);
  const me = (await call<Profile>(user, 'GET', '/me')).json;
  const c = new Map(me.career!.commendations.map((x) => [x.id, x]));
  assert.equal(c.get('first_close')?.earned, true);
  assert.equal(c.get('detective_clean')?.earned, false, 'unknown assist history never grants Detective');
  assert.equal(me.history.length, 1);
});

// ── pure: counted, improved, cold

const row = (over: Partial<SessionSummary> & { id: string; caseId: string; updatedAt: number }): SessionSummary => ({
  userId: 'u', caseHash: 'h', status: 'closed', mode: 'solo', culpritCorrect: true, score: 80, ...over,
});
const facts = (over: Partial<NonNullable<SessionSummary['career']>> = {}): NonNullable<SessionSummary['career']> => ({
  outcome: 'charged', flags: { truth: true, proof: false, clock: false }, day: 3, lies: 2, confirmed: 2, wrong: 1, hints: 1, firstTryAll: false, thrownOut: 0, ...over,
});
const base = { userId: 'u', locale: 'en' as const, plays: [] as DailyPlay[], today: '2026-12-02', cases: [kessler, firstWatch], title: (d: typeof kessler) => d.id };

test('buildCareer: improved on a replay, counted lies cross 25 on the right run, cabinet progress', () => {
  const sessions = [
    row({ id: 's1', caseId: kessler.id, updatedAt: 1, stars: 1, career: facts({ lies: 12 }) }),
    row({ id: 's2', caseId: kessler.id, updatedAt: 2, stars: 1, career: facts({ lies: 10 }) }),
    row({ id: 's3', caseId: kessler.id, updatedAt: 3, stars: 2, career: facts({ lies: 5, flags: { truth: true, proof: true, clock: false } }) }),
  ];
  const c = buildCareer({ ...base, sessions });
  const by = new Map(c.commendations.map((x) => [x.id, x]));
  assert.equal(by.get('improved')?.sessionId, 's3');
  assert.equal(by.get('lies_25')?.sessionId, 's3', '12 + 10 + 5 crosses 25 on the third run');
  assert.equal(by.get('five_lies')?.sessionId, 's1');
  assert.equal(by.get('confession')?.earned, false);
  assert.equal(by.get('cabinet')?.earned, true, 'every non-tutorial case closed with the right name');
  const rec = c.cases.find((x) => x.caseId === kessler.id)!;
  assert.equal(rec.bestStars, 2);
  assert.deepEqual(rec.flags, { truth: true, proof: true, clock: false }, 'the best run decides what is missing');
  assert.equal(rec.closed, 3);
  assert.equal(c.totals.liesCaught, 27);
});

test('W23: a run outlived by a closed run of the same case is not offered as "Resume"; the clock deadline is a time', () => {
  const closed = row({ id: 'c1', caseId: kessler.id, updatedAt: 200, stars: 2, career: facts() });
  const stale = row({ id: 'o1', caseId: kessler.id, updatedAt: 100, status: 'active' });
  let rec = buildCareer({ ...base, sessions: [stale, closed] }).cases.find((x) => x.caseId === kessler.id)!;
  assert.equal(rec.openSessionId, undefined, 'left open by a restart, before the run that closed the case');
  const fresh = row({ id: 'o2', caseId: kessler.id, updatedAt: 300, status: 'active' });
  rec = buildCareer({ ...base, sessions: [stale, closed, fresh] }).cases.find((x) => x.caseId === kessler.id)!;
  assert.equal(rec.openSessionId, 'o2', 'a reopened file is still offered');
  // the same deadline the desk shows for the Clock star
  assert.match(rec.needs.clockBy?.time ?? '', /^\d\d:\d\d$/);
  assert.ok((rec.needs.clockBy?.day ?? 0) >= 1 && (rec.needs.clockBy?.day ?? 9) <= kessler.v2!.clock.days);
});

test('buildCareer: cold commendations from plays (first look, perfect week, streak progress)', () => {
  const day = (n: number) => `2026-11-${String(n).padStart(2, '0')}`;
  const play = (n: number, picks: string[], solved = true): DailyPlay => ({ userId: 'u', day: day(n), number: n, caseId: 'c', picks, solved, failed: !solved, startedAt: n * 1000, endedAt: n * 1000 + 10 });
  const plays = [1, 2, 3, 4, 5, 6].map((n) => play(n, ['x']));
  let c = buildCareer({ ...base, sessions: [], plays, today: day(6) });
  let by = new Map(c.commendations.map((x) => [x.id, x]));
  assert.equal(by.get('cold_first')?.earned, true);
  assert.equal(by.get('cold_sharp')?.earned, true);
  assert.equal(by.get('cold_week')?.earned, false);
  assert.deepEqual(by.get('cold_week')?.progress, { n: 6, of: 7 });
  c = buildCareer({ ...base, sessions: [], plays: [...plays, play(7, ['x'])], today: day(7) });
  by = new Map(c.commendations.map((x) => [x.id, x]));
  assert.equal(by.get('cold_week')?.earned, true);
  assert.equal(c.totals.coldBestStreak, 7);
  // a two-pick day breaks the perfect week but not the streak
  c = buildCareer({ ...base, sessions: [], plays: [...plays.slice(0, 3), play(4, ['y', 'x']), ...plays.slice(4), play(7, ['x'])], today: day(7) });
  by = new Map(c.commendations.map((x) => [x.id, x]));
  assert.equal(by.get('cold_week')?.earned, false);
  assert.equal(c.totals.coldBestStreak, 7);
});

test('buildCareer (W25-D): the 14-day streak commendation counts a day covered by a day off, like the streak does', () => {
  const day = (n: number) => `2026-11-${String(n).padStart(2, '0')}`;
  const play = (n: number): DailyPlay => ({ userId: 'u', day: day(n), number: n, caseId: 'c', picks: ['x'], solved: true, failed: false, startedAt: n * 1000, endedAt: n * 1000 + 10 });
  // days 1–15 with day 8 missed: 14 solved days, one covered gap
  const plays = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15].map(play);
  let by = new Map(buildCareer({ ...base, sessions: [], plays: plays.slice(0, -1), today: day(14) }).commendations.map((x) => [x.id, x]));
  assert.equal(by.get('cold_14')?.earned, false);
  assert.deepEqual(by.get('cold_14')?.progress, { n: 13, of: 14 });
  const c = buildCareer({ ...base, sessions: [], plays, today: day(15) });
  by = new Map(c.commendations.map((x) => [x.id, x]));
  assert.equal(by.get('cold_14')?.earned, true);
  assert.equal(by.get('cold_14')?.at, 15 * 1000 + 10);
  assert.equal(c.totals.coldBestStreak, 14);
});

test('commendation copy is spoiler-free: no suspect names from any case, TR present for every one', () => {
  const names = [kessler, firstWatch].flatMap((d) => d.suspects.map((s) => s.name.split(' ')[0]));
  const c = buildCareer({ ...base, sessions: [] });
  const tr = buildCareer({ ...base, locale: 'tr', sessions: [] });
  for (const x of [...c.commendations, ...tr.commendations]) {
    assert.ok(x.name && x.desc, x.id);
    for (const n of names) assert.ok(!x.name.includes(n) && !x.desc.includes(n), `${x.id} mentions ${n}`);
  }
  assert.ok(COMMENDATIONS.length >= 18);
  // the summary carries the facts for both stores (Supabase keeps it as JSON)
  const run = ideal();
  const sum = summarize({ id: 'x', userId: 'u', members: ['u'], caseId: kessler.id, updatedAt: 1, lastSeen: 1, state: run.st });
  assert.equal(sum.career?.outcome, 'confession');
});
