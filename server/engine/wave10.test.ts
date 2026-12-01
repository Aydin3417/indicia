// Wave 10 (stream G): docs/review/gameplay.md items 1, 2, 3, 5, 6, 8, 9 and code.md M1 — being right is never
// punished, a wrong charge can be reopened, the finale asks for a choice, a Detective assist level, honest stars, free
// misses, day-3 / single-route checks, and a close-up a script cannot sweep for free.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kessler } from '../cases/kessler.ts';
import { fennick } from '../cases/fennick.ts';
import { firstWatch } from '../cases/first-watch.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition } from './types.ts';
import { newSessionState } from './state.ts';
import * as A from './v2/actions.ts';
import { projectV2 } from './v2/projection.ts';
import { budgetChecks, runPath, validateV2 } from './v2/validate.ts';
import { refutersOf } from './v2/refute.ts';
import { costsOf, indexOf } from './v2/state.ts';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { GameService } from '../service.ts';
import { FileStore } from '../store/fileStore.ts';
import { createApp } from '../http/app.ts';
import type { V2Response } from '../../shared/api.ts';

function game(def: CaseDefinition = kessler) {
  const st = newSessionState(def, 'h', 0);
  let now = 1;
  const ctx = (locale: 'en' | 'tr' = 'en'): A.Ctx => ({ def, st, now: now++, locale, actorId: 'h' });
  return { def, st, s: st.v2!, ctx };
}

/** Put a suspect's topic at a tier with the interview open, and hand the player some items. */
function atClaim(g: ReturnType<typeof game>, suspectId: string, topicId: string, tier: number, items: string[] = []) {
  const { def, st, s } = g;
  st.suspects[suspectId].tiers[topicId] = tier;
  s.interviews[suspectId] = { open: true, patience: 4, patienceDay: s.day };
  give(g, items);
  void def;
}

function give(g: ReturnType<typeof game>, items: string[]) {
  const { def, st, s } = g;
  for (const id of items) {
    if (indexOf(def).deductions.has(id)) s.deductions[id] = { confirmed: true, attempts: 1, day: 1 };
    else if (indexOf(def).facts.has(id)) s.facts[id] = { day: 1, minute: 0, seq: ++s.seq, src: { type: 'document' } };
    else { st.evidence[id] = ++s.seq; s.evidenceFound[id] = { day: 1, minute: 0, seq: s.seq }; }
  }
}

function beforeFinale(def: CaseDefinition) {
  const path = def.v2!.idealPath;
  const fin = path.findIndex((p) => p.do === 'finale');
  const r = runPath(def, path.slice(0, fin));
  assert.deepEqual(r.failures, [], def.id);
  let now = 50_000;
  const ctx = (): A.Ctx => ({ def, st: r.st, now: now++, locale: 'en', actorId: 'h' });
  const step = path[fin] as { do: 'finale'; accused: string; answers: string[] };
  return { st: r.st, s: r.st.v2!, ctx, step };
}

// ───────────────────────────── 1 · contradictions

test('tutorial: the glasses on her bench and the polish on the case break Ada’s story — never "You’re guessing"', () => {
  for (const [claim, item] of [['c-ada-glasses', 'f-glasses-left'], ['c-ada-glasses', 'ev-glasses'], ['c-ada-gallery', 'f-polish']]) {
    const g = game(firstWatch);
    atClaim(g, 'ada', 't-night', 1, [item]);
    const e = A.present(g.ctx(), 'ada', claim, item);
    assert.equal(e.outcome, 'break', `${claim} + ${item}`);
    assert.equal(g.s.interviews.ada.patience, 4, 'no patience lost');
  }
});

test('a refuting item with no break route is caught: free, no patience lost, the claim marked, a flinch', () => {
  // the tutorial's key lie and the brass polish
  const g = game(firstWatch);
  atClaim(g, 'ada', 't-key', 0, ['f-polish']);
  const stress = g.st.suspects.ada.stress;
  const e = A.present(g.ctx(), 'ada', 'c-ada-nokey', 'f-polish');
  assert.equal(e.outcome, 'caught');
  assert.equal(e.cost, 0);
  assert.equal(g.s.minute, 0, 'no time charged');
  assert.equal(e.patience, 4);
  assert.match(e.line!.text, /Polish is all over this building/);
  assert.ok(g.st.suspects.ada.stress > stress, 'it shows');
  const claim = projectV2(firstWatch, g.st, 'x', 'h').suspects.find((x) => x.id === 'ada')!.topics.find((t) => t.id === 't-key')!.claims[0];
  assert.equal(claim.caught, true);
  assert.equal(claim.status, 'active', 'still on the table: the break is the key register');
  // the transcript line survives a reload in either language
  assert.ok(projectV2(firstWatch, g.st, 'x', 'h', [], 'tr').suspects.find((x) => x.id === 'ada')!.log.some((l) => /cila/.test(l.text)));
});

test('Dahl’s "I did not go in" against the 01:36 gate entry: caught, never dismissed — the interview is not shut', () => {
  const g = game(fennick);
  atClaim(g, 'oskar', 't-night', 2, ['f-gate-0136']);
  for (let i = 0; i < 4; i++) {
    const e = A.present(g.ctx(), 'oskar', 'c-oskar-passed', 'f-gate-0136');
    assert.equal(e.outcome, 'caught');
    assert.equal(e.cost, 0);
  }
  assert.equal(g.s.interviews.oskar.open, true);
  assert.equal(g.s.interviews.oskar.patience, 4);
});

test('Clara: the text answers "upset about money", the door log answers "I don’t remember when I left"', () => {
  const g = game(kessler);
  atClaim(g, 'clara', 't-evening', 1, ['f-sms']);
  assert.equal(A.present(g.ctx(), 'clara', 'c-clara-money', 'f-sms').outcome, 'caught');
  // stream C's staging (23:23 exit, spare fob at 23:27): the access log seems to back "I left at twenty past" —
  // showing it is caught (free), and only the dark courtyard lamp breaks the story
  give(g, ['ev-accesslog']);
  assert.equal(A.present(g.ctx(), 'clara', 'c-clara-left', 'ev-accesslog').outcome, 'caught');
  // the lamp breaks tier 1; at tier 2 ("I don't remember") the door log is caught, not punished
  g.st.suspects.clara.tiers['t-evening'] = 2;
  give(g, ['f-exit-2338']);
  assert.equal(A.present(g.ctx(), 'clara', 'c-clara-noclock', 'f-exit-2338').outcome, 'caught');
  assert.equal(g.s.interviews.clara.patience, 4);
});

test('the right item too early resists for free; a wrong item still costs time and patience', () => {
  const g = game(fennick);
  atClaim(g, 'oskar', 't-night', 1, ['f-walker-0131', 'f-call-0158']);
  const early = A.present(g.ctx(), 'oskar', 'c-oskar-walked', 'f-walker-0131'); // needs the timeline first
  assert.equal(early.outcome, 'resist');
  assert.equal(early.cost, 0);
  const wrong = A.present(g.ctx(), 'oskar', 'c-oskar-walked', 'f-call-0158');
  assert.equal(wrong.outcome, 'wrong');
  assert.ok(wrong.cost > 0);
  assert.equal(g.s.interviews.oskar.patience, 3);
});

test('a confirmed deduction can be presented in an interview (and breaks where the case says it does)', () => {
  const g = game(firstWatch);
  atClaim(g, 'ada', 't-night', 0, ['d-fw-who']);
  assert.equal(A.present(g.ctx(), 'ada', 'c-ada-home', 'd-fw-who').outcome, 'break');
  // an open (unconfirmed) one is not in the notebook
  const g2 = game(firstWatch);
  atClaim(g2, 'ada', 't-night', 0);
  assert.throws(() => A.present(g2.ctx(), 'ada', 'c-ada-home', 'd-fw-who'), /not in your notebook/);
});

test('refuters come from the case data: contradictions, finale rounds and refutedBy', () => {
  assert.ok(refutersOf(firstWatch, 'c-ada-glasses').has('ev-glasses'), 'contradiction c-ada-glasses');
  assert.ok(refutersOf(firstWatch, 'c-ada-home').has('d-fw-who'), 'finale round r-fw-there refutes s-ada-home');
  assert.ok(refutersOf(fennick, 'c-oskar-passed').has('f-gate-0136'), 'refutedBy');
});

test('validator: a disprovable claim with no route fails validate:cases', () => {
  const broken = structuredClone(firstWatch) as CaseDefinition;
  const night = broken.suspects.find((x) => x.id === 'ada')!.topics.find((t) => t.id === 't-night')!;
  for (const c of night.tiers[1].claims!) delete c.breaks;
  const r = validateV2(broken);
  assert.ok(r.errors.some((e) => /claim c-ada-glasses: .*being right must not be punished/.test(e)), r.errors.join('\n'));
  // the shipped cases pass
  for (const def of ALL_CASES) assert.deepEqual(validateV2(def).errors.filter((e) => /being right/.test(e)), [], def.id);
});

// ───────────────────────────── 2 · wrong accusation

test('no charge on an empty file while days remain (free refusal); after the last day the meeting always happens', () => {
  const g = game(kessler);
  assert.throws(() => A.finaleStart(g.ctx(), 'clara'), /at least one deduction/);
  assert.equal(g.s.phase, 'investigating');
  assert.equal(g.s.minute, 0);
  const v = projectV2(kessler, g.st, 'x', 'h');
  assert.equal(v.prosecutor?.open, false);
  assert.match(v.prosecutor!.reason!, /deduction/);
  for (let d = 0; d < 3; d++) A.endDay(g.ctx());
  assert.equal(projectV2(kessler, g.st, 'x', 'h').prosecutor?.open, true);
});

test('the first wrong charge is thrown out: time and the Proof star lost, nothing revealed, the case goes on', () => {
  const { st, s, ctx, step } = beforeFinale(firstWatch);
  const before = s.spent;
  const e = A.finaleStart(ctx(), 'nils');
  assert.equal(e.outcome, 'thrown_out');
  assert.equal(e.result, undefined, 'no verdict');
  // wave 15: the tutorial is a one-day case, and a throw-out before the first night costs no time
  assert.equal(e.cost, 0);
  assert.equal(s.spent - before, e.cost);
  assert.doesNotMatch(e.message ?? '', /Ada|drives home/, 'the collapse (which names the culprit) is not told');
  assert.equal(st.status === 'closed', false);
  assert.ok(s.phase === 'investigating' || s.phase === 'awaiting_finale');
  const v = projectV2(firstWatch, st, 'x', 'h');
  assert.equal(v.result, undefined);
  assert.equal(v.finale, undefined);
  assert.equal(v.accusable.find((x) => x.id === 'nils')?.thrownOut, true);
  assert.equal(v.prosecutor?.wrongChargesLeft, 1);
  // the same name again is refused (free); the culprit can still be charged — without the Proof star
  assert.throws(() => A.finaleStart(ctx(), 'nils'), /already thrown that charge out/);
  A.finaleStart(ctx(), step.accused);
  let last: ReturnType<typeof A.finaleAnswer> | undefined;
  for (const a of step.answers) if (s.finale?.status === 'running') last = A.finaleAnswer(ctx(), a);
  assert.equal(last?.result?.outcome, 'confession');
  assert.equal(last?.result?.stars.proof, false, 'the thrown-out charge cost the Proof star');
});

test('a second wrong charge closes the case (the debrief only after that final failure)', () => {
  const g = game(kessler);
  give(g, ['d-entry']);
  assert.equal(A.finaleStart(g.ctx(), 'jonas').outcome, 'thrown_out');
  const e = A.finaleStart(g.ctx(), 'leo');
  assert.equal(e.outcome, 'wrongful');
  assert.equal(g.st.status, 'closed');
  assert.ok(e.result?.debrief);
});

// ───────────────────────────── 6 · the Clock star

test('Clock star only for a charge that sticks: the right name early with nothing behind it earns no star', () => {
  const g = game(firstWatch);
  give(g, ['d-fw-who']);
  A.finaleStart(g.ctx(), 'ada');
  let r: ReturnType<typeof A.finaleAnswer>['result'];
  while (g.s.finale?.status === 'running') r = A.finaleAnswer(g.ctx(), 'd-fw-who').result ?? r;
  assert.equal(r?.outcome, 'weak');
  assert.deepEqual(r!.stars, { truth: false, proof: false, clock: false });
});

// ───────────────────────────── 3 · the finale as a choice

test('finale: "Show that…" only after a miss; a two-piece round; the counter-move can overturn a won round', () => {
  const { st, s, ctx } = beforeFinale(fennick);
  A.finaleStart(ctx(), 'oskar');
  let v = projectV2(fennick, st, 'x', 'h');
  assert.equal(v.finale!.rounds[0].prompt, '', 'no prompt before a miss');
  const retry = A.finaleAnswer(ctx(), 'f-call-0158');
  assert.equal(retry.outcome, 'retry');
  assert.match(retry.message!, /01:36/, 'the prompt comes after the miss');
  assert.ok(projectV2(fennick, st, 'x', 'h').finale!.rounds[0].prompt.length > 10);
  assert.equal(A.finaleAnswer(ctx(), 'd-timeline').outcome, 'won');
  assert.equal(s.finale!.rounds[0].firstTry, false);
  // the counter: his taxi receipt
  v = projectV2(fennick, st, 'x', 'h');
  assert.equal(v.finale!.counter?.status, 'current');
  assert.match(v.finale!.counter!.exhibit, /receipt/);
  assert.equal(A.finaleAnswer(ctx(), 'f-call-0158').outcome, 'retry');
  assert.equal(A.finaleAnswer(ctx(), 'f-call-0158').outcome, 'counter_lost');
  v = projectV2(fennick, st, 'x', 'h');
  assert.equal(v.finale!.rounds[0].status, 'lost');
  assert.equal(v.finale!.rounds[0].overturned, true);
  assert.equal(v.finale!.roundIndex, 1);
  // the two-piece staging round
  for (const a of ['f-inspection', 'd-motive', 'd-oil']) A.finaleAnswer(ctx(), a);
  v = projectV2(fennick, st, 'x', 'h');
  assert.equal(v.finale!.rounds[4].pieces, 2);
  const half = A.finaleAnswer(ctx(), 'f-socket-off');
  assert.equal(half.outcome, 'half');
  assert.deepEqual(projectV2(fennick, st, 'x', 'h').finale!.rounds[4].placed, ['f-socket-off']);
  assert.equal(A.finaleAnswer(ctx(), 'f-heater-corner').outcome, 'retry', 'a second fact is not the conclusion');
  const end = A.finaleAnswer(ctx(), 'd-staged');
  assert.equal(end.outcome, 'won');
  assert.equal(end.result?.outcome, 'charged', 'the overturned round counts as lost');
});

test('finale shelf: decoys of the same kind as the right piece; deductions shown by their conclusion', () => {
  for (const def of [kessler, fennick]) {
    const { st, s, ctx } = beforeFinale(def);
    A.finaleStart(ctx(), def.truth.killerId);
    const v = projectV2(def, st, 'sess', 'h');
    const round = v.finale!.rounds[0];
    assert.ok(round.suggested.length >= 3, def.id);
    const isDed = (id: string) => indexOf(def).deductions.has(id);
    const right = round.suggested.filter((id) => def.v2!.finale.rounds[0].accept.includes(id));
    assert.equal(right.length, 1);
    for (const id of round.suggested) assert.equal(isDed(id), isDed(right[0]), `${def.id}: ${id} is not the same kind as ${right[0]}`);
    // chips for deductions read as conclusions, not as titles that echo the rounds
    for (const c of v.chips.deductions) {
      const d = indexOf(def).deductions.get(c.id)!;
      assert.notEqual(c.label, typeof d.title === 'string' ? d.title : d.title.en);
    }
    void s;
  }
});

// ───────────────────────────── 4 · Detective assist level + M1

test('Detective play: no unfound details, no counts, unlabelled presses, every document line tappable', () => {
  const g = game(firstWatch);
  A.setAssist(g.ctx(), 'detective');
  A.inspect(g.ctx(), 'z-fw-case');
  A.inspect(g.ctx(), 'z-fw-desk');
  let v = projectV2(firstWatch, g.st, 'x', 'h');
  assert.equal(v.assistLevel, 'detective');
  const zone = v.scenes.flatMap((sc) => sc.zones).find((z) => z.id === 'z-fw-case')!;
  assert.deepEqual(zone.closeUp!.details, [], 'nothing unfound is listed');
  assert.ok(v.map.places.every((p) => p.zonesLeft === 0));
  const log = v.notebook.evidence.find((e) => e.id === 'ev-logbook')!;
  assert.ok(log.body!.every((line) => line.every((seg) => seg.key !== undefined)), 'every line can be tapped');
  assert.ok(log.body!.flat().every((seg) => seg.mark !== 'underline' || seg.collected), 'nothing uncollected is underlined');
  // a guess by id is refused; a tap finds it; empty taps are free for a while, then cost
  const lock = firstWatch.v2!.scenes[0].zones.find((z) => z.id === 'z-fw-case')!.details.find((d) => d.id === 'd-fw-lock')!;
  assert.throws(() => A.detail(g.ctx(), 'z-fw-case', 'd-fw-lock'));
  const hit = A.detail(g.ctx(), 'z-fw-case', undefined, undefined, { x: lock.x, y: lock.y });
  assert.equal(hit.detailId, 'd-fw-lock');
  assert.equal(hit.cost, 0);
  // the same spot again (even with a tool in hand) is "already", never a paid miss
  const again = A.detail(g.ctx(), 'z-fw-case', undefined, 'uv', { x: lock.x, y: lock.y });
  assert.equal(again.outcome, 'already');
  assert.equal(again.cost, 0);
  let paid = 0;
  for (let i = 0; i < A.FREE_MISSES + 2; i++) paid += A.detail(g.ctx(), 'z-fw-case', undefined, undefined, { x: 0.01, y: 0.99 }).cost;
  assert.equal(paid, 2 * costsOf(firstWatch.v2!).tool, 'a sweep is not free');
  // a line with nothing in it says so, free; a line with the entry collects it
  const lines = firstWatch.evidence.find((e) => e.id === 'ev-logbook')!.body!;
  const empty = lines.findIndex((l) => !(typeof l === 'string' ? l : l.en).includes('{{'));
  const full = lines.findIndex((l) => (typeof l === 'string' ? l : l.en).includes('f-lund-0110'));
  if (empty >= 0) assert.equal(A.collect(g.ctx(), 'ev-logbook', String(empty)).outcome, 'nothing');
  assert.deepEqual(A.collect(g.ctx(), 'ev-logbook', String(full)).newFacts, ['f-lund-0110']);
  // presses carry no label
  atClaim(g, 'nils', 't-night', 0);
  v = projectV2(firstWatch, g.st, 'x', 'h');
  const claims = v.suspects.find((x) => x.id === 'nils')!.topics[0].claims;
  assert.ok(claims.every((c) => c.press === 'unknown' && c.canPress));
  // a colour press is still free when made; a press that pays costs
  const visitor = A.press(g.ctx(), 'nils', 'c-nils-visitor');
  assert.ok(visitor.cost > 0);
  assert.throws(() => A.press(g.ctx(), 'nils', 'c-nils-rounds'), /Nothing more/, 'nothing behind it: a free refusal, said only after the tap');
});

test('Guided play: unfound details carry an opaque per-session token, not their id; unmarked phrases carry no key', () => {
  const g = game(firstWatch);
  A.inspect(g.ctx(), 'z-fw-case');
  const v = projectV2(firstWatch, g.st, 'x', 'h');
  const details = v.scenes.flatMap((sc) => sc.zones).find((z) => z.id === 'z-fw-case')!.closeUp!.details;
  assert.ok(details.length > 0);
  for (const d of details) {
    assert.equal(d.found, false);
    assert.doesNotMatch(d.id, /^d-/, 'no real id');
    assert.equal(d.label, undefined);
  }
  const json = JSON.stringify(v);
  assert.doesNotMatch(json, /d-fw-lock|d-fw-polish/);
  // the token works (the ring is the Guided hint), the event names the real detail
  const e = A.detail(g.ctx(), 'z-fw-case', details[0].id);
  assert.match(e.detailId!, /^d-/);
  // another session's token does not
  const other = newSessionState(firstWatch, 'h', 99);
  assert.notEqual(A.detailToken(other, 'z-fw-case', e.detailId!), details[0].id);
  // documents: subtle phrases are not keyed on their own anywhere
  for (const def of ALL_CASES) {
    const ex = projectV2(def, newSessionState(def, 'h', 0), 'x', 'h');
    for (const ev of ex.notebook.evidence) for (const line of ev.body ?? []) for (const seg of line) {
      if (seg.mark === 'plain') assert.match(seg.key ?? '', /^\d+$/, `${def.id} ${ev.id}`);
    }
  }
});

// ───────────────────────────── 8 · own words

test('a question that reaches no topic is free; one that opens a topic costs the question', () => {
  const g = game(firstWatch);
  g.s.interviews.ada = { open: true, patience: 4, patienceDay: 1 };
  const miss = A.ask(g.ctx(), 'ada', 'Who did you sell it to?', { topicIds: [], tone: 'neutral' } as never);
  assert.equal(miss.outcome, 'deflect');
  assert.equal(miss.cost, 0);
  assert.equal(g.s.minute, 0);
  const hit = A.ask(g.ctx(), 'ada', 'Where were you?', { topicIds: ['t-night'], tone: 'neutral' } as never);
  assert.equal(hit.outcome, 'opened');
  assert.ok(hit.cost > 0);
});

// ───────────────────────────── 9 · day 3 and single-route gates (simulate-budget checks)

test('budget checks flag an empty last day and gates with a single route; a fact can be a second route', () => {
  // stream C gave Kessler's day 3 real work (Clara's loan interview): the check must see it
  const k = budgetChecks(kessler);
  assert.equal(k.perDay.length, 3);
  assert.ok(!k.emptyDays.includes(3), JSON.stringify(k.perDay));
  // wave 12: every gate Kessler had now has a second route (the phone, the copy report, the accounts)
  assert.deepEqual(k.singleRouteGates, []);
  assert.deepEqual(budgetChecks(firstWatch).emptyDays, [], 'the tutorial is one night, and it is used');
  // Dahl's taxi story is also written in the fire crew's note now: not a single-route gate any more
  const f = budgetChecks(fennick);
  assert.ok(!f.singleRouteGates.some((x) => x.item === 's-oskar-taxi'), JSON.stringify(f.singleRouteGates));
  const g = game(fennick);
  const line = fennick.evidence.find((e) => e.id === 'ev-firereport')!.body!.findIndex((l) => (typeof l === 'string' ? l : l.en).includes('f-owner-taxi'));
  A.collect(g.ctx(), 'ev-firereport', String(line));
  assert.ok('s-oskar-taxi' in g.st.statements, 'reading the note puts the taxi story on record');
});

// ───────────────────────────── the HTTP surface (assist, tap-to-find, whole-line taps)

test('HTTP: POST /v2/assist, /v2/detail by tap point, /v2/collect by line', async () => {
  const service = new GameService(new FileStore(mkdtempSync(path.join(tmpdir(), 'indicia-w10-'))), { provider: null, priceIn: 0, priceOut: 0 }, { perMinute: 1000 });
  const app = createApp(service, { allowDevAuth: true });
  const call = async (method: string, url: string, body?: unknown) => {
    const res = await app.request(url, { method, headers: { authorization: 'Bearer dev.player-0000001', 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, json: (await res.json()) as V2Response & { sessionId: string } };
  };
  const start = await call('POST', '/sessions', { caseId: firstWatch.id });
  assert.equal(start.status, 200, JSON.stringify(start.json));
  const sid = start.json.sessionId;
  const a = await call('POST', `/sessions/${sid}/v2/assist`, { level: 'detective' });
  assert.equal(a.status, 200, JSON.stringify(a.json));
  assert.equal(a.json.view.assistLevel, 'detective');
  assert.equal((await call('POST', `/sessions/${sid}/v2/assist`, { level: 'expert' })).status, 400);
  await call('POST', `/sessions/${sid}/v2/inspect`, { zoneId: 'z-fw-case' });
  const lock = firstWatch.v2!.scenes[0].zones.find((z) => z.id === 'z-fw-case')!.details.find((d) => d.id === 'd-fw-lock')!;
  const tap = await call('POST', `/sessions/${sid}/v2/detail`, { zoneId: 'z-fw-case', x: lock.x, y: lock.y });
  assert.equal(tap.status, 200, JSON.stringify(tap.json));
  assert.equal(tap.json.event.detailId, 'd-fw-lock');
  assert.equal((await call('POST', `/sessions/${sid}/v2/detail`, { zoneId: 'z-fw-case' })).status, 400, 'an id or a point is required');
  await call('POST', `/sessions/${sid}/v2/inspect`, { zoneId: 'z-fw-desk' });
  const line = await call('POST', `/sessions/${sid}/v2/collect`, { evidenceId: 'ev-logbook', key: '0' });
  assert.equal(line.status, 200, JSON.stringify(line.json));
});
