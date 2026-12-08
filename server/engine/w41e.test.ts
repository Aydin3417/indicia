// W41-E: game-feel fixes in the engine (P1/P2 playtests, Dec 2026). Finale shelf decoys that look like the answer,
// partial timeline feedback, slips for the Proof star, stale hints, presents that agree or are dismissed in tone,
// tone-specific deflections, the finale remembering the interview, quarter-hour Clock star deadlines, free re-entry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CASES } from '../cases/index.ts';
import { firstWatch } from '../cases/first-watch.ts';
import { kessler } from '../cases/kessler.ts';
import { meteorite } from '../cases/meteorite.ts';
import { reperbanen } from '../cases/reperbanen.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import * as A from './v2/actions.ts';
import { decoyScore, namesPerson, projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';
import { hintAvailable } from './projection.ts';
import { indexOf, PROOF_SLIPS, slipsOf } from './v2/state.ts';
import { sys } from './i18n.ts';

function upTo(def: CaseDefinition, stop: (s: PathStep) => boolean, locale: 'en' | 'tr' | 'de' = 'en') {
  const path = def.v2!.idealPath;
  const i = path.findIndex(stop);
  const r = runPath(def, path.slice(0, i < 0 ? path.length : i));
  assert.deepEqual(r.failures, []);
  let now = 70_000;
  const ctx = (): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx, step: path[i] };
}
const finaleOf = (def: CaseDefinition) => def.v2!.idealPath.find((x) => x.do === 'finale') as { do: 'finale'; accused: string; answers: string[] };

test('finale shelf: when the answer names the accused, the decoys do too (P2 #1)', () => {
  // (Reperbanen's round 1 has only one other confirmed conclusion naming Gunnar: its authored decoys are D's)
  for (const def of [meteorite]) {
    const g = upTo(def, (x) => x.do === 'finale');
    A.finaleStart(g.ctx(), finaleOf(def).accused);
    const r = def.v2!.finale.rounds[0];
    const shelf = projectV2(def, g.st, 'sess', 'h').finale!.rounds[0].suggested;
    const right = shelf.filter((id) => r.accept.includes(id) || !!r.pair?.accept.includes(id));
    assert.equal(right.length, 1, def.id);
    assert.ok(namesPerson(def, right[0], def.truth.killerId), `${def.id}: the answer names the accused`);
    const decoys = shelf.filter((id) => !right.includes(id));
    const naming = decoys.filter((id) => namesPerson(def, id, def.truth.killerId));
    assert.ok(naming.length >= 2, `${def.id}: decoys about the accused (${decoys.join(', ')})`);
  }
  // the score: kind first, then subject, then the hour
  const d = meteorite;
  const accused = d.truth.killerId;
  assert.ok(decoyScore(d, 'd-mt-forger', ['d-mt-inside'], accused, false) > decoyScore(d, 'd-mt-astrid', ['d-mt-inside'], accused, false));
  assert.ok(decoyScore(d, 'd-mt-astrid', ['d-mt-inside'], accused, false) > decoyScore(d, 'f-mt-astrid-out', ['d-mt-inside'], accused, true));
});

test('timeline: a wrong order says how many cards sit in their place, and nudges from the first miss (P2 #2)', () => {
  const def = meteorite;
  const g = upTo(def, (x) => x.do === 'deduce' && indexOf(def).deductions.get(x.deduction)?.kind === 'timeline');
  const step = g.step as { do: 'deduce'; deduction: string; order: string[]; outlier?: string };
  const order = [...step.order];
  [order[0], order[1]] = [order[1], order[0]];
  const e = A.deduce(g.ctx(), step.deduction, { order, outlier: step.outlier });
  assert.equal(e.outcome, 'wrong');
  assert.deepEqual(e.holds, { right: order.length - 2, of: order.length, unit: 'card' });
  assert.match(e.message!, new RegExp(`${order.length - 2} of ${order.length} cards`));
  assert.match(e.message!, /set aside is right/, 'the outlier nudge from the first miss');
  const v = projectV2(def, g.st, 'sess', 'h').deductions.find((x) => x.id === step.deduction)!;
  assert.equal(v.holds?.unit, 'card');
  // German and Turkish say it natively
  const de = A.deduce({ ...g.ctx(), locale: 'de' }, step.deduction, { order, outlier: step.outlier });
  assert.match(de.message!, /Karten liegen richtig/);
});

test('Proof star: more than two slips lose it; the ideal path keeps three stars (P2 #4)', () => {
  const def = kessler;
  const fin = finaleOf(def);
  const clean = upTo(def, (x) => x.do === 'finale');
  A.finaleStart(clean.ctx(), fin.accused);
  let last: ReturnType<typeof A.finaleAnswer> | undefined;
  for (const a of fin.answers) last = A.finaleAnswer(clean.ctx(), a);
  assert.equal(last!.result!.starCount, 3);
  assert.deepEqual(last!.result!.slips, { count: 0, allowed: PROOF_SLIPS });
  assert.equal(last!.result!.stampPromotion, true);

  const sloppy = upTo(def, (x) => x.do === 'finale');
  // three wrong filings are three slips (counted from the records, however they were made)
  const someDed = Object.keys(sloppy.s.deductions)[0];
  sloppy.s.deductions[someDed].wrong = 2;
  sloppy.s.wrongPresents = 1;
  assert.equal(slipsOf(sloppy.s), 3);
  A.finaleStart(sloppy.ctx(), fin.accused);
  for (const a of fin.answers) last = A.finaleAnswer(sloppy.ctx(), a);
  assert.equal(last!.result!.stars.proof, false, 'three slips: no Proof star');
  assert.equal(last!.result!.starCount, 2);
  assert.deepEqual(last!.result!.slips, { count: 3, allowed: PROOF_SLIPS });
});

test('hints: a job already in the lab tray makes "send it first" stale, so it never charges (P1 #5)', () => {
  const def = kessler;
  const g = upTo(def, (x) => x.do === 'lab' && x.analysis === 'a-phone');
  A.inspect(g.ctx(), 'z-body');
  assert.equal(hintAvailable(def, g.st)?.id === 'h-phone' || !('ev-phone' in g.st.evidence), true);
  A.labSubmit(g.ctx(), 'a-phone');
  assert.notEqual(hintAvailable(def, g.st)?.id, 'h-phone', 'queued counts as done');
});

test('present: an item that bears the claim out is "that\'s what I said", free and without patience loss (P1 #9)', () => {
  const def = firstWatch;
  const g = upTo(def, (x) => x.do === 'leave' && x.suspect === 'nils');
  assert.ok('f-bag-heavy' in g.s.facts, 'Nils told you about the bag');
  const iv = g.s.interviews.nils;
  const before = { minute: g.s.minute, patience: iv.patience };
  const e = A.present(g.ctx(), 'nils', 'c-nils-visitor', 'f-bag-heavy');
  assert.equal(e.outcome, 'agrees');
  assert.equal(e.cost, 0);
  assert.equal(g.s.minute, before.minute);
  assert.equal(iv.patience, before.patience);
  assert.equal(e.line!.text, sys('present_agrees_0', 'en'));
  const log = projectV2(def, g.st, 'sess', 'h').suspects.find((x) => x.id === 'nils')!.log;
  assert.equal(log.at(-1)!.text, e.line!.text, 'the log replays the same words');
});

test('present: a dismissal fits what was shown; the victim and the death get a grave line (P2 #5)', () => {
  const def = reperbanen;
  assert.equal(A.dismissPool(def, 'd-rp-pushed'), 'grave');
  assert.equal(A.dismissPool(def, 'f-rp-grip-hands'), 'grave');
  const doc = def.evidence.find((e) => e.kind === 'document' && !A.dismissPool(def, e.id).startsWith('grave'));
  if (doc) assert.equal(A.dismissPool(def, doc.id), 'document');
  const sus = def.suspects[0];
  const grave = A.dismissText(sus, { n: 0, pool: 'grave' }, 'de');
  assert.equal(grave, sys('dismiss_grave_0', 'de'));
  assert.ok(!sus.dismissals.some((t) => (typeof t === 'string' ? t : t.de) === grave), 'never one of the quips');
  // a theft has no grave pool
  assert.notEqual(A.dismissPool(firstWatch, firstWatch.evidence[0].id), 'grave');
});

test('ask: a firm question into nothing bristles; a gentle one softens; a plain one deflects (P1 #14)', () => {
  const def = meteorite;
  const g = upTo(def, (x) => x.do === 'interview');
  const step = g.step as { do: 'interview'; suspect: string };
  A.interviewStart(g.ctx(), step.suspect);
  const none = { topicIds: [], tone: 'neutral' } as unknown as Parameters<typeof A.ask>[3];
  const firm = A.ask(g.ctx(), step.suspect, 'Who are you fooling?', none, 'firm');
  assert.equal(firm.outcome, 'deflect');
  assert.equal(firm.line!.emotion, 'irritated');
  assert.ok([0, 1, 2].some((i) => firm.line!.text.startsWith(sys(`ask_firm_lead_${i}` as never, 'en'))), firm.line!.text);
  const plain = A.ask(g.ctx(), step.suspect, 'And the weather?', none, 'neutral');
  assert.ok(![0, 1, 2].some((i) => plain.line!.text.startsWith(sys(`ask_firm_lead_${i}` as never, 'en'))));
  const log = projectV2(def, g.st, 'sess', 'h').suspects.find((x) => x.id === step.suspect)!.log;
  assert.ok(log.some((l) => l.text === firm.line!.text), 'the log replays the lead-in');
});

test('finale: a lie broken in the interview is on the record, one tap wins; a miss gets a reaction (P1 #3, #8)', () => {
  const def = firstWatch;
  const g = upTo(def, (x) => x.do === 'finale');
  A.finaleStart(g.ctx(), finaleOf(def).accused);
  const v = projectV2(def, g.st, 'sess', 'h');
  const rec = v.finale!.rounds[0].onRecord!;
  assert.ok(rec, 'Ada already admitted she was not home');
  assert.equal(rec.claimId, 'c-ada-home');
  assert.ok(v.finale!.composure && v.finale!.composure !== 'composed', 'the interview rattled her');
  // a wrong answer first: an in-character reaction
  const wrong = A.finaleAnswer(g.ctx(), 'f-glasses-left');
  assert.equal(wrong.outcome, 'retry');
  if (!wrong.misplaced) assert.ok(wrong.missLine, 'a miss line');
  // then the record
  const e = A.finaleAnswer(g.ctx(), rec.answer);
  assert.equal(e.outcome, 'won');
  const after = projectV2(def, g.st, 'sess', 'h').finale!.rounds[0];
  assert.equal(after.onRecord?.used, true);
  assert.throws(() => A.finaleAnswer(g.ctx(), 'record:c-ada-nokey'), 'a claim not broken is no answer');
});

test('Clock star deadlines fall on a quarter hour in every case (P2 #19, P1 #23)', () => {
  for (const def of ALL_CASES) {
    const g = upTo(def, () => false);
    const v = projectV2(def, g.st, 'sess', 'h');
    assert.match(v.clock.clockStar!.by.label, /:(00|15|30|45)$/, `${def.id}: ${v.clock.clockStar!.by.label}`);
  }
});

test('interviews: back in the room within the hour with no trip since is free; after a trip or longer it is not (P1 #18)', () => {
  const def = ALL_CASES.find((d) => d.suspects.some((x) => !d.v2!.clock.availability?.[x.id]) && d.locations.length > 1)!;
  const g = upTo(def, () => true);
  const who = def.suspects.find((x) => !def.v2!.clock.availability?.[x.id])!.id;
  const first = A.interviewStart(g.ctx(), who);
  assert.ok(first.cost > 0);
  A.interviewLeave(g.ctx(), who);
  A.wait(g.ctx(), { minutes: 15 });
  const again = A.interviewStart(g.ctx(), who);
  assert.equal(again.cost, 0, 'no trip since, within the hour: free');
  assert.ok(again.line, 'back later: a short return line');
  A.interviewLeave(g.ctx(), who);
  A.wait(g.ctx(), { minutes: 75 });
  assert.ok(A.interviewStart(g.ctx(), who).cost > 0, 'after more than an hour it is a new interview');
  A.interviewLeave(g.ctx(), who);
  const away = def.locations.find((l) => l.id !== g.s.location && (() => { try { A.travel({ ...g.ctx() }, l.id); return true; } catch { return false; } })());
  if (away) assert.ok(A.interviewStart(g.ctx(), who).cost > 0, 'a trip away makes it a new interview');
});

test('night fork: each option says where the morning starts and what is left for the Clock star (P2 #7, #13)', () => {
  const def = ALL_CASES.find((d) => d.v2!.idealPath.some((p) => p.do === 'nightChoice'))!;
  const g = upTo(def, (x) => x.do === 'nightChoice');
  const v = projectV2(def, g.st, 'sess', 'h');
  assert.ok(v.fork, `${def.id}: a fork is pending`);
  for (const o of v.fork!.options) {
    assert.match(o.morning!.startsAt, /^\d{2}:\d{2}$/);
    assert.ok(typeof o.morning!.clockStarLeft === 'number');
  }
  const costly = v.fork!.options.find((o) => o.minutes > 0);
  const free = v.fork!.options.find((o) => o.minutes === 0);
  if (costly && free) assert.ok(costly.morning!.clockStarLeft! < free.morning!.clockStarLeft! || free.morning!.clockStarLeft === 0);
});
