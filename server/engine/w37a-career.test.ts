// W37-A (A7): the case page's replay goals. "Clues x/y · Lies x/y" of the best run, counted exactly as the
// Reconstruction on the verdict screen counts them (buildDebrief), kept at the close so the summary can carry them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kessler } from '../cases/kessler.ts';
import { firstWatch } from '../cases/first-watch.ts';
import * as A from './v2/actions.ts';
import { runPath } from './v2/validate.ts';
import { buildDebrief } from './evaluate.ts';
import { summarize, type DailyPlay, type SessionSummary } from '../store/store.ts';
import { buildCareer, careerFacts } from '../career.ts';

const reconCounts = (st: Parameters<typeof buildDebrief>[1]) => {
  const d = buildDebrief(firstWatch, st, 0, 'en');
  const clues = (d.beats ?? []).flatMap((b) => b.clues);
  return {
    clues: { found: clues.filter((c) => c.found).length, total: clues.length },
    lies: { found: d.liesUncovered.length, total: d.liesUncovered.length + d.liesMissed.length },
  };
};

test('A7: a closed run keeps the Reconstruction tallies; careerFacts and the summary carry them', () => {
  const run = runPath(firstWatch, firstWatch.v2!.idealPath);
  assert.deepEqual(run.failures, []);
  const f = run.st.v2!.finale!;
  assert.ok(f.tally);
  assert.deepEqual(f.tally, reconCounts(run.st), 'the same counters as the debrief');
  assert.ok(f.tally.clues.total > 0 && f.tally.lies.total > 0);
  const c = careerFacts(run.st)!;
  assert.deepEqual(c.clues, f.tally.clues);
  assert.deepEqual(c.liesOf, f.tally.lies);
  const sum = summarize({ id: 'x', userId: 'u', members: ['u'], caseId: firstWatch.id, updatedAt: 1, lastSeen: 1, state: run.st });
  assert.deepEqual(sum.career?.liesOf, f.tally.lies);
  // an open run has none
  assert.equal(careerFacts(runPath(firstWatch, firstWatch.v2!.idealPath.slice(0, 4)).st), undefined);
});

test('A7: a thin run counts fewer clues than the ideal one (the tally is the run, not the case)', () => {
  const finaleAt = firstWatch.v2!.idealPath.findIndex((s) => s.do === 'finale');
  // accuse straight after the first confirmed deduction, answering everything with the same item
  const firstDed = firstWatch.v2!.idealPath.findIndex((s) => s.do === 'deduce');
  const r = runPath(firstWatch, firstWatch.v2!.idealPath.slice(0, firstDed + 1));
  let now = 1;
  const ctx = (): A.Ctx => ({ def: firstWatch, st: r.st, now: now++, locale: 'en' });
  A.finaleStart(ctx(), 'ada');
  const item = Object.keys(r.st.v2!.facts)[0];
  while (r.st.v2!.phase === 'finale') A.finaleAnswer(ctx(), item);
  const thin = r.st.v2!.finale!.tally!;
  const full = runPath(firstWatch, firstWatch.v2!.idealPath).st.v2!.finale!.tally!;
  assert.ok(finaleAt > firstDed);
  assert.equal(thin.clues.total, full.clues.total);
  assert.ok(thin.clues.found < full.clues.found, `${thin.clues.found} < ${full.clues.found}`);
  assert.deepEqual(thin, reconCounts(r.st));
});

test('A7: the case record shows the best run\'s clues and lies; runs from before W37 leave them out', () => {
  const row = (over: Partial<SessionSummary> & { id: string; updatedAt: number }): SessionSummary => ({
    userId: 'u', caseId: kessler.id, caseHash: 'h', status: 'closed', mode: 'solo', culpritCorrect: true, score: 80, ...over,
  });
  const career = (over: Partial<NonNullable<SessionSummary['career']>> = {}): NonNullable<SessionSummary['career']> => ({
    outcome: 'charged', flags: { truth: true, proof: false, clock: false }, day: 3, lies: 2, confirmed: 2, wrong: 1, hints: 1, firstTryAll: false, thrownOut: 0, ...over,
  });
  const base = { userId: 'u', locale: 'en' as const, plays: [] as DailyPlay[], today: '2026-12-07', cases: [kessler], title: (d: typeof kessler) => d.id };
  // pre-W37 summary: no tallies
  let rec = buildCareer({ ...base, sessions: [row({ id: 'old', updatedAt: 1, stars: 1, career: career() })] }).cases[0];
  assert.equal(rec.clues, undefined);
  assert.equal(rec.liesOf, undefined);
  // the best run (most stars) is the one shown, not the one with the most clues
  rec = buildCareer({
    ...base,
    sessions: [
      row({ id: 'a', updatedAt: 1, stars: 1, career: career({ clues: { found: 20, total: 27 }, liesOf: { found: 5, total: 7 } }) }),
      row({ id: 'b', updatedAt: 2, stars: 3, career: career({ outcome: 'confession', clues: { found: 13, total: 27 }, liesOf: { found: 1, total: 7 } }) }),
    ],
  }).cases[0];
  assert.equal(rec.sessionId, 'b');
  assert.deepEqual(rec.clues, { found: 13, total: 27 });
  assert.deepEqual(rec.liesOf, { found: 1, total: 7 });
});

// ─────────────────────────────────────────── HTTP: the ask tone (A3c) goes through the route and the service

test('HTTP: POST v2/ask takes an optional tone (neutral | firm | gentle) and refuses any other', async () => {
  const { mkdtempSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const path = await import('node:path');
  const { GameService } = await import('../service.ts');
  const { FileStore } = await import('../store/fileStore.ts');
  const { createApp } = await import('../http/app.ts');
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w37a-')));
  const app = createApp(new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 }), { allowDevAuth: true });
  const call = async (method: string, url: string, body?: unknown) => {
    const res = await app.request(url, { method, headers: { authorization: 'Bearer dev.player-w37a-0001', 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, json: (await res.json()) as { sessionId: string; event: { tone?: string; patienceDelta?: number; outcome?: string } } };
  };
  const id = (await call('POST', '/sessions', { caseId: kessler.id })).json.sessionId;
  assert.equal((await call('POST', `/sessions/${id}/v2/interview`, { suspectId: 'clara' })).status, 200);
  const firm = await call('POST', `/sessions/${id}/v2/ask`, { suspectId: 'clara', text: 'zzz qqq', tone: 'firm' });
  assert.equal(firm.status, 200, JSON.stringify(firm.json));
  assert.equal(firm.json.event.tone, 'firm');
  assert.equal(firm.json.event.patienceDelta, -1);
  const gentle = await call('POST', `/sessions/${id}/v2/ask`, { suspectId: 'clara', text: 'zzz qqq', tone: 'gentle' });
  assert.equal(gentle.json.event.tone, 'gentle');
  assert.equal(gentle.json.event.patienceDelta, 1);
  assert.equal((await call('POST', `/sessions/${id}/v2/ask`, { suspectId: 'clara', text: 'zzz', tone: 'shout' })).status, 400);
  const plain = await call('POST', `/sessions/${id}/v2/ask`, { suspectId: 'clara', text: 'zzz qqq' });
  assert.equal(plain.json.event.tone, 'neutral');
});
