// W37-A (A8): a failure loop. After a weak or wrongful close, "Reopen the file from this morning": the run goes back to
// the start of the last day played (once per run, solo only), and that run can no longer earn the Proof star. The
// career keeps the better of the two closes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { kessler } from '../cases/kessler.ts';
import type { CaseDefinition } from './types.ts';
import { ActionError } from './actions.ts';
import { newSessionState } from './state.ts';
import * as A from './v2/actions.ts';
import { projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';
import { CHECKPOINTS_KEPT } from './v2/state.ts';
import { careerFacts } from '../career.ts';
import { summarize } from '../store/store.ts';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import { createApp } from '../http/app.ts';

type Step = NonNullable<CaseDefinition['v2']>['idealPath'][number];
const FINALE = kessler.v2!.idealPath.findIndex((s) => s.do === 'finale');
const answers = (kessler.v2!.idealPath[FINALE] as Extract<Step, { do: 'finale' }>).answers;

/** The ideal Kessler run up to the charge, then a charge against the culprit answered badly: a weak close. */
function weakClose() {
  const r = runPath(kessler, kessler.v2!.idealPath.slice(0, FINALE));
  assert.deepEqual(r.failures, []);
  let now = 90_000;
  const ctx = (): A.Ctx => ({ def: kessler, st: r.st, now: now++, locale: 'en' });
  const day = r.st.v2!.day;
  const facts = Object.keys(r.st.v2!.facts).length;
  A.finaleStart(ctx(), kessler.truth.killerId);
  const junk = 'f-rounds' in r.st.v2!.facts ? 'f-rounds' : Object.keys(r.st.v2!.facts)[0];
  while (r.st.v2!.phase === 'finale') A.finaleAnswer(ctx(), junk);
  return { st: r.st, s: r.st.v2!, ctx, day, facts };
}

const reason = (fn: () => unknown) => {
  try { fn(); } catch (e) { if (e instanceof ActionError) return e.reason; throw e; }
  return 'no error';
};

test('A8: checkpoints are taken each morning (day 1 at the start), at most two are kept, none in a checkpoint', () => {
  const st = newSessionState(kessler, 'h', 0);
  assert.deepEqual(st.v2!.checkpoints?.map((c) => c.day), [1]);
  const r = runPath(kessler, kessler.v2!.idealPath.slice(0, FINALE));
  const cps = r.st.v2!.checkpoints!;
  assert.ok(cps.length <= CHECKPOINTS_KEPT);
  assert.deepEqual(cps.map((c) => c.day), [r.st.v2!.day - 1, r.st.v2!.day]);
  for (const c of cps) {
    assert.equal((c.v2 as Record<string, unknown>).checkpoints, undefined);
    assert.equal(c.v2.day, c.day);
    assert.equal(c.v2.minute, 0, 'the start of the day');
  }
});

test('A8: a weak close offers the rewind; it reopens the file as it stood that morning, once, without the Proof star', () => {
  const { st, s, ctx, day } = weakClose();
  assert.equal(s.finale!.outcome, 'weak');
  const result = projectV2(kessler, st, 'x', 'solo', [], 'en').result!;
  assert.deepEqual(result.rewind, { day });
  const morning = s.checkpoints!.at(-1)!;
  const e = A.rewind(ctx());
  assert.equal(e.kind, 'rewind');
  assert.equal(e.outcome, String(day));
  assert.ok(e.message);
  const n = st.v2!;
  assert.equal(st.status, 'active');
  assert.equal(st.result, undefined);
  assert.equal(n.phase, 'investigating');
  assert.equal(n.day, day);
  assert.equal(n.minute, 0);
  assert.equal(n.finale, undefined);
  assert.deepEqual(Object.keys(n.facts).sort(), Object.keys(morning.v2.facts).sort(), 'the notebook of that morning');
  assert.equal(n.rewound?.day, day);
  assert.equal(n.rewound?.prior.outcome, 'weak');
  assert.ok(n.seq > morning.v2.seq, 'the sequence never goes back');
  const v = projectV2(kessler, st, 'x', 'solo', [], 'en');
  assert.equal(v.result, undefined);
  assert.equal(A.rewindAvailable(st), undefined, 'once per run, even before it closes again');
  assert.equal(reason(() => A.rewind(ctx())), 'phase');
});

test('A8: a rewound run that plays the case right confesses without the Proof star; the career keeps the better close', () => {
  // the ideal run, rewound on its last morning (the steps of the day are replayed as they were)
  const r = runPath(kessler, kessler.v2!.idealPath.slice(0, FINALE));
  const weak = weakClose();
  r.st.v2!.rewound = { day: r.st.v2!.day, prior: { outcome: 'weak', stars: { ...weak.s.finale!.stars! }, career: careerFacts(weak.st) } };
  let now = 200_000;
  const ctx = (): A.Ctx => ({ def: kessler, st: r.st, now: now++, locale: 'en' });
  A.finaleStart(ctx(), kessler.truth.killerId);
  for (const a of answers) if (r.st.v2!.phase === 'finale') A.finaleAnswer(ctx(), a);
  const f = r.st.v2!.finale!;
  assert.equal(f.outcome, 'confession');
  assert.equal(f.stars!.proof, false, 'a rewound run cannot earn Proof');
  assert.equal(f.stars!.truth, true);
  // W37-QA: the verdict can say why the star is off (the numbers alone would have earned it)
  assert.equal(A.resultView(ctx(), 'en').rewound, true);
  assert.equal(A.rewindAvailable(r.st), undefined);
  assert.equal(careerFacts(r.st)!.outcome, 'confession');
  const sum = summarize({ id: 'x', userId: 'u', members: ['u'], caseId: kessler.id, updatedAt: 1, lastSeen: 1, state: r.st });
  assert.equal(sum.career?.outcome, 'confession');
  assert.equal(sum.stars, Number(f.stars!.truth) + Number(f.stars!.clock));
});

test('A8: a rewound run that closes worse keeps the first close in the career; a wrongful close can be rewound too', () => {
  const { st, ctx } = weakClose();
  const firstStars = st.v2!.finale!.stars!;
  A.rewind(ctx());
  // this time a wrong name, twice: thrown out, then wrongful
  const innocents = kessler.suspects.filter((x) => x.id !== kessler.truth.killerId).map((x) => x.id);
  A.finaleStart(ctx(), innocents[0]);
  A.finaleStart(ctx(), innocents[1]);
  assert.equal(st.v2!.finale!.outcome, 'wrongful');
  assert.equal(A.rewindAvailable(st), undefined, 'once per run');
  const c = careerFacts(st)!;
  assert.equal(c.outcome, 'weak', 'the better close stays');
  const sum = summarize({ id: 'x', userId: 'u', members: ['u'], caseId: kessler.id, updatedAt: 1, lastSeen: 1, state: st });
  assert.equal(sum.stars, Number(firstStars.truth) + Number(firstStars.proof) + Number(firstStars.clock));
  // a fresh run closed wrongful straight away offers it
  const r = runPath(kessler, kessler.v2!.idealPath.slice(0, FINALE));
  let now = 1;
  const c2 = (): A.Ctx => ({ def: kessler, st: r.st, now: now++, locale: 'en' });
  A.finaleStart(c2(), innocents[0]);
  A.finaleStart(c2(), innocents[1]);
  assert.deepEqual(A.rewindAvailable(r.st), { day: r.st.v2!.day });
});

test('A8: nothing to rewind after a charge that sticks, while open, or in a shared investigation', () => {
  const ideal = runPath(kessler, kessler.v2!.idealPath);
  assert.equal(ideal.st.v2!.finale!.outcome, 'confession');
  assert.equal(A.rewindAvailable(ideal.st), undefined);
  assert.equal(projectV2(kessler, ideal.st, 'x', 'solo', [], 'en').result!.rewind, undefined);
  const open = runPath(kessler, kessler.v2!.idealPath.slice(0, 10));
  assert.equal(A.rewindAvailable(open.st), undefined);
  const { st } = weakClose();
  st.mode = 'coop';
  assert.equal(A.rewindAvailable(st), undefined);
  // a run saved before W37 (no checkpoints) has none either
  const old = weakClose();
  delete old.s.checkpoints;
  assert.equal(A.rewindAvailable(old.st), undefined);
});

test('HTTP: POST v2/rewind reopens a weak close and is refused the second time', async () => {
  const store = new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w37a-rw-')));
  const app = createApp(new GameService(store, { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 }), { allowDevAuth: true });
  const call = async (method: string, url: string, body?: unknown) => {
    const res = await app.request(url, { method, headers: { authorization: 'Bearer dev.player-w37a-0002', 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, json: (await res.json()) as { sessionId: string; event: { kind: string; outcome?: string }; view: { result?: unknown; clock: { day: number } } } };
  };
  const id = (await call('POST', '/sessions', { caseId: kessler.id })).json.sessionId;
  const rec = (await store.getSession(id))!;
  const { st } = weakClose();
  rec.state.v2 = st.v2;
  for (const k of ['evidence', 'hotspots', 'analyses', 'statements', 'contradictions', 'testedPairs', 'hintsUsed', 'suspects', 'status', 'result', 'closedAt'] as const) {
    (rec.state as unknown as Record<string, unknown>)[k] = (st as unknown as Record<string, unknown>)[k];
  }
  await store.saveSession(rec);
  assert.equal((await call('POST', `/sessions/${id}/v2/rewind`)).status, 200);
  const again = await call('POST', `/sessions/${id}/v2/rewind`);
  assert.equal(again.status, 409);
  const saved = (await store.getSession(id))!;
  assert.equal(saved.state.status, 'active');
  assert.equal(saved.state.v2!.phase, 'investigating');
});
