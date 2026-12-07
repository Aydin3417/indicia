// W37-A: "every move talks back" (docs/DYNAMICS_AUDIT.md, package A): misaimed presents, misplaced confrontation
// answers, pressure (slips, a break buys goodwill, the tone of a question), probe "near", deduction partial
// confirmation and conditional openings. Server-side rules only; all deterministic.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kessler } from '../cases/kessler.ts';
import { firstWatch } from '../cases/first-watch.ts';
import type { CaseDefinition, ClaimDef, SuspectDef } from './types.ts';
import { ActionError } from './actions.ts';
import * as A from './v2/actions.ts';
import { projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';
import { refutersOf } from './v2/refute.ts';
import { composureOf } from './interrogation.ts';
import { indexOf, shapeCenter } from './v2/state.ts';
import type { Classification } from './matcher.ts';
import { tx } from './i18n.ts';

type Step = NonNullable<CaseDefinition['v2']>['idealPath'][number];

/** Replay the first n ideal-path steps of a case (optionally a modified copy of it). */
function upTo(def: CaseDefinition, n: number) {
  const r = runPath(def, def.v2!.idealPath.slice(0, n));
  assert.deepEqual(r.failures, []);
  let now = 50_000;
  const ctx = (locale: 'en' | 'tr' | 'de' = 'en'): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx };
}
const stepOf = (def: CaseDefinition, pred: (s: Step) => boolean) => {
  const i = def.v2!.idealPath.findIndex(pred);
  assert.ok(i >= 0);
  return i;
};
const reason = (fn: () => unknown) => {
  try { fn(); } catch (e) { if (e instanceof ActionError) return e.reason; throw e; }
  return 'no error';
};
/** a deep copy of a case to add W37 data to (the shipped cases are C's) */
const copy = (def: CaseDefinition): CaseDefinition => structuredClone(def);
const claimOf = (def: CaseDefinition, id: string): ClaimDef => indexOf(def).claims.get(id)!.claim;
const suspectOf = (def: CaseDefinition, id: string): SuspectDef => def.suspects.find((x) => x.id === id)!;
const cls = (topicIds: string[] = [], tone: Classification['tone'] = 'neutral'): Classification => ({ topicIds, tone });

// Kessler, Jonas: t-call opened at the ideal step 19 (claim c-jonas-missed, broken by f-call-jonas at step 20)
const JONAS_PRESENT = stepOf(kessler, (s) => s.do === 'present' && s.claim === 'c-jonas-missed');

// ─────────────────────────────────────────── A1 misaimed

test('A1: an item that breaks another heard claim of the suspect is misaimed: present minutes, no patience lost, nothing named', () => {
  const { s, st, ctx } = upTo(kessler, JONAS_PRESENT);
  A.openTopic(ctx(), 'jonas', 't-evening');
  assert.ok(!refutersOf(kessler, 'c-jonas-anchor').has('f-call-jonas'), 'the call does not answer the anchor claim itself');
  const before = s.interviews.jonas.patience;
  const stress = st.suspects.jonas.stress;
  const e = A.present(ctx(), 'jonas', 'c-jonas-anchor', 'f-call-jonas');
  assert.equal(e.outcome, 'misaimed');
  assert.equal(e.cost, 15);
  assert.equal(e.patience, before);
  assert.equal(s.interviews.jonas.patience, before, 'patience unchanged');
  assert.equal(st.suspects.jonas.stress, stress);
  assert.ok(e.line?.text && !/22:43|call|missed/i.test(e.line.text), 'the line names nothing');
  for (const loc of ['en', 'tr', 'de'] as const) {
    const v = projectV2(kessler, st, 'x', 'solo', [], loc);
    const last = v.suspects.find((x) => x.id === 'jonas')!.log.at(-1)!;
    assert.equal(last.outcome, 'misaimed');
    assert.ok(last.text.length > 5, `${loc}: the misaimed line is projected`);
  }
  // the lines rotate
  const e2 = A.present(ctx(), 'jonas', 'c-jonas-anchor', 'f-call-jonas');
  assert.equal(e2.outcome, 'misaimed');
  assert.notEqual(e2.line!.text, e.line!.text);
  // and the item still breaks its own claim
  assert.equal(A.present(ctx(), 'jonas', 'c-jonas-missed', 'f-call-jonas').outcome, 'break');
});

test('A1: an item for a claim not heard yet is plainly wrong (no leak), and a broken claim no longer counts', () => {
  // before t-call is raised: the call log's fact is held but c-jonas-missed has not been heard
  const { s, ctx } = upTo(kessler, JONAS_PRESENT - 1);
  assert.ok('f-call-jonas' in s.facts);
  A.openTopic(ctx(), 'jonas', 't-evening');
  const before = s.interviews.jonas.patience;
  const e = A.present(ctx(), 'jonas', 'c-jonas-anchor', 'f-call-jonas');
  assert.equal(e.outcome, 'wrong');
  assert.equal(e.patience, before - 1);
  // after the break, the same item against another claim is wrong again (the claim it answered is spent)
  const b = upTo(kessler, JONAS_PRESENT + 1);
  assert.ok(b.s.claims['c-jonas-missed']?.broken);
  b.ctx && A.openTopic(b.ctx(), 'jonas', 't-evening');
  assert.equal(A.present(b.ctx(), 'jonas', 'c-jonas-anchor', 'f-call-jonas').outcome, 'wrong');
});

// ─────────────────────────────────────────── A2 misplaced

test('A2: First Watch round 1 answered with the offer (the motive round) is misplaced: retry, one try left, stars unchanged', () => {
  const finaleAt = stepOf(firstWatch, (s) => s.do === 'finale');
  const { s, ctx } = upTo(firstWatch, finaleAt);
  A.finaleStart(ctx(), 'ada');
  const e = A.finaleAnswer(ctx(), 'f-offer');
  assert.equal(e.outcome, 'retry');
  assert.equal(e.misplaced, true);
  assert.equal(s.finale!.tries, 1);
  const round = firstWatch.v2!.finale.rounds[0];
  assert.notEqual(e.line!.text, tx(round.defence, 'en'), 'not the repeated defence');
  // an item that answers nothing anywhere is a plain retry with the defence
  const fresh = upTo(firstWatch, finaleAt);
  A.finaleStart(fresh.ctx(), 'ada');
  const plain = A.finaleAnswer(fresh.ctx(), 'f-rounds');
  assert.equal(plain.outcome, 'retry');
  assert.equal(plain.misplaced, undefined);
  // the right answer next still wins the round, but not at the first try
  assert.equal(A.finaleAnswer(ctx(), 'd-fw-who').outcome, 'won');
  assert.equal(s.finale!.rounds[0].firstTry, false);
  // a second misplaced answer that loses the round keeps the flag and rotates the line
  const lost = upTo(firstWatch, finaleAt);
  A.finaleStart(lost.ctx(), 'ada');
  const a = A.finaleAnswer(lost.ctx(), 'f-offer');
  const b = A.finaleAnswer(lost.ctx(), 'f-key-register');
  assert.equal(b.outcome, 'lost');
  assert.equal(b.misplaced, true);
  assert.ok(!b.line!.text.startsWith(a.line!.text), 'the reaction rotates');
});

// ─────────────────────────────────────────── A3 pressure

/** Kessler with an authored slip on Jonas's evening anchor claim (C writes the real ones). */
function withSlip(at: 'uneasy' | 'strained' | 'breaking') {
  const def = copy(kessler);
  claimOf(def, 'c-jonas-anchor').slip = {
    at, line: { en: 'He— Clara rang twice that night. Forget I said it.', tr: 'O gece Clara iki kere aradı. Unutun bunu.', de: 'Clara hat zweimal angerufen. Vergessen Sie das.' },
    facts: ['f-spare-2327'],
  };
  return def;
}

test('A3a: a slip is pressed out once the suspect is rattled enough, once per run; the ordinary press stays', () => {
  const def = withSlip('strained');
  // before the break Jonas is only uneasy: the claim presses as before
  const calm = upTo(def, JONAS_PRESENT);
  A.openTopic(calm.ctx(), 'jonas', 't-evening');
  assert.equal(composureOf(calm.st.suspects.jonas), 'uneasy');
  assert.equal(A.slipReady(calm.ctx(), 'jonas', 'c-jonas-anchor'), false);
  assert.notEqual(A.press(calm.ctx(), 'jonas', 'c-jonas-anchor').outcome, 'slip');
  // the break moves him a stage: strained
  const { s, st, ctx } = upTo(def, JONAS_PRESENT + 1);
  assert.equal(composureOf(st.suspects.jonas), 'strained');
  A.openTopic(ctx(), 'jonas', 't-evening');
  assert.equal(A.pressState(ctx(), 'jonas', 'c-jonas-anchor'), 'yes');
  const had = 'f-spare-2327' in s.facts;
  const e = A.press(ctx(), 'jonas', 'c-jonas-anchor');
  assert.equal(e.outcome, 'slip');
  assert.equal(e.slip, true);
  assert.equal(e.cost, 15);
  assert.match(e.line!.text, /Clara rang twice/);
  if (!had) assert.deepEqual(e.newFacts, ['f-spare-2327']);
  assert.ok(s.claims['c-jonas-anchor'].slipped);
  assert.notEqual(A.press(ctx(), 'jonas', 'c-jonas-anchor').outcome, 'slip', 'the next press is the ordinary one');
  // projected in every language
  for (const loc of ['en', 'tr', 'de'] as const) {
    const log = projectV2(def, st, 'x', 'solo', [], loc).suspects.find((x) => x.id === 'jonas')!.log;
    assert.ok(log.some((l) => l.outcome === 'slip' && l.text.length > 5), loc);
  }
  // a slip set at a stage he has not reached does not show
  const far = upTo(withSlip('breaking'), JONAS_PRESENT + 1);
  A.openTopic(far.ctx(), 'jonas', 't-evening');
  assert.equal(A.slipReady(far.ctx(), 'jonas', 'c-jonas-anchor'), false);
});

test('A3b: a break gives back one patience pip (never above the maximum)', () => {
  const { s, ctx } = upTo(kessler, JONAS_PRESENT);
  const max = s.interviews.jonas.patience;
  const wrongItem = Object.keys(s.facts).find((f) => !refutersOf(kessler, 'c-jonas-missed').has(f) && !A.misaimedAt(ctx(), 'jonas', 'c-jonas-missed', f))!;
  assert.equal(A.present(ctx(), 'jonas', 'c-jonas-missed', wrongItem).outcome, 'wrong');
  assert.equal(s.interviews.jonas.patience, max - 1);
  const b = A.present(ctx(), 'jonas', 'c-jonas-missed', 'f-call-jonas');
  assert.equal(b.outcome, 'break');
  assert.equal(b.patienceDelta, 1);
  assert.equal(b.patience, max);
  // at full patience a break gives nothing back (and says nothing)
  const full = upTo(kessler, JONAS_PRESENT);
  const b2 = A.present(full.ctx(), 'jonas', 'c-jonas-missed', 'f-call-jonas');
  assert.equal(b2.patienceDelta, undefined);
  assert.equal(b2.patience, max);
});

test('A3c: a firm question adds stress; one that reaches nothing costs a pip, and the last pip ends the interview', () => {
  const { s, st, ctx } = upTo(kessler, JONAS_PRESENT);
  const stress = st.suspects.jonas.stress;
  const p = s.interviews.jonas.patience;
  const e = A.ask(ctx(), 'jonas', 'Where WERE you?', cls([]), 'firm');
  assert.equal(e.outcome, 'deflect');
  assert.equal(e.tone, 'firm');
  assert.equal(e.cost, 15, 'W38-F: a firm question costs its minutes even when it reaches nothing');
  assert.equal(e.patienceDelta, -1);
  assert.equal(s.interviews.jonas.patience, p - 1);
  assert.equal(st.suspects.jonas.stress, stress + A.FIRM_STRESS);
  // a firm question that opens a topic costs the question's minutes and no pip
  const o = A.ask(ctx(), 'jonas', 'Tell me about the evening. Now.', cls(['t-evening']), 'firm');
  assert.equal(o.outcome, 'opened');
  assert.equal(s.interviews.jonas.patience, p - 1);
  // a repeat is "nothing new": a pip
  const r = A.ask(ctx(), 'jonas', 'The evening, again.', cls(['t-evening']), 'firm');
  assert.equal(r.outcome, 'repeat');
  assert.equal(s.interviews.jonas.patience, p - 2);
  // down to one pip, then a firm miss shuts the door for the day
  s.interviews.jonas.patience = 1;
  const end = A.ask(ctx(), 'jonas', 'Answer me!', cls([]), 'firm');
  assert.equal(end.outcome, 'ended');
  assert.equal(end.patience, 0);
  assert.equal(s.interviews.jonas.open, false);
  assert.equal(s.interviews.jonas.refusedDay, s.day);
  assert.equal(reason(() => A.interviewStart(ctx(), 'jonas')), 'refused');
});

test('A3c: composure never rises; a tone never opens a locked topic; without a tone the classifier decides', () => {
  const { s, st, ctx } = upTo(kessler, JONAS_PRESENT);
  const stress = st.suspects.jonas.stress;
  A.ask(ctx(), 'jonas', 'Take your time.', cls([]), 'gentle');
  assert.equal(st.suspects.jonas.stress, stress, 'gentle adds no stress and takes none away');
  // t-clara is locked until a deduction unlocks it
  const lockedTopic = suspectOf(kessler, 'jonas').topics.find((t) => t.id === 't-clara')!;
  assert.ok(lockedTopic.v2?.locked && !A.topicAvailable(ctx(), suspectOf(kessler, 'jonas'), lockedTopic));
  for (const tone of ['firm', 'gentle', 'neutral'] as const) {
    const e = A.ask(ctx(), 'jonas', 'What about Clara?', cls(['t-clara']), tone);
    assert.equal(e.outcome, 'deflect', tone);
    assert.equal(st.suspects.jonas.tiers['t-clara'], undefined, tone);
  }
  // no tone: an aggressive classification is taken as firm, an empathetic one as gentle
  const p = s.interviews.jonas.patience;
  const before = st.suspects.jonas.stress;
  const shout = A.ask(ctx(), 'jonas', 'YOU ARE LYING!!!', cls([], 'aggressive'));
  assert.equal(shout.tone, 'firm');
  // W37-QA: an older client (no tone in the body) never offered "Press hard": no pip for a miss, and no minutes
  assert.equal(s.interviews.jonas.patience, p);
  assert.equal(shout.cost, 0);
  // W38-F: the firm miss on t-clara above already rattled him today, so this one adds no stress (braced)
  assert.equal(shout.braced, true);
  assert.equal(st.suspects.jonas.stress, before);
  assert.equal(A.ask(ctx(), 'jonas', 'Sorry for your loss.', cls([], 'empathetic')).tone, 'gentle');
  assert.equal(A.ask(ctx(), 'jonas', 'Hm.', cls([])).tone, 'neutral');
});

test('A3c: a gentle question gives back one pip once a day, and only when one is missing', () => {
  const { s, ctx } = upTo(kessler, JONAS_PRESENT);
  const max = s.interviews.jonas.patience;
  const full = A.ask(ctx(), 'jonas', 'How are you holding up?', cls([]), 'gentle');
  assert.equal(full.patienceDelta, undefined, 'nothing to give back at full patience');
  assert.equal(s.interviews.jonas.gentleDay, undefined, 'and the daily gentle is not used up');
  s.interviews.jonas.patience = max - 2;
  const g = A.ask(ctx(), 'jonas', 'I know this is hard.', cls([]), 'gentle');
  assert.equal(g.patienceDelta, 1);
  assert.equal(s.interviews.jonas.patience, max - 1);
  assert.equal(g.cost, 0, 'a question that reaches nothing stays free');
  assert.equal(projectV2(kessler, upTo(kessler, 0).st, 'x', 'solo', [], 'en').suspects[0].interview.gentleUsed, undefined);
  const again = A.ask(ctx(), 'jonas', 'Take your time.', cls([]), 'gentle');
  assert.equal(again.patienceDelta, undefined, 'once a day');
  assert.equal(projectV2(kessler, (ctx().st), 'x', 'solo', [], 'en').suspects.find((x) => x.id === 'jonas')!.interview.gentleUsed, true);
  assert.equal(s.interviews.jonas.patience, max - 1);
  // a gentle question on a topic costs the usual minutes
  assert.equal(A.ask(ctx(), 'jonas', 'Tell me about the evening, gently.', cls(['t-evening']), 'gentle').cost, kessler.v2!.clock.costs?.freeQuestion ?? 15);
});

// ─────────────────────────────────────────── A4 probe near

test('A4: a probe miss close to an unfound trace of that tool is near; further off it is a plain miss; same cost', () => {
  const at = stepOf(kessler, (s) => s.do === 'travel' && s.to === 'loc-workshop') + 1;
  const { s, ctx } = upTo(kessler, at);
  assert.equal(s.location, 'loc-workshop');
  assert.ok(!s.zones.includes('z-rungs'));
  const zone = kessler.v2!.scenes.find((sc) => sc.locationId === 'loc-workshop')!.zones.find((z) => z.id === 'z-rungs')!;
  const [x, y] = shapeCenter(zone.shape);
  const near = A.probe(ctx(), 'loc-workshop', 'dust', x - 0.08, y);
  assert.equal(near.outcome, 'near');
  assert.equal(near.cost, 10);
  assert.ok(near.message && near.message.length > 5);
  const miss = A.probe(ctx(), 'loc-workshop', 'dust', x - 0.3, y);
  assert.equal(miss.outcome, 'miss');
  assert.equal(miss.cost, 10);
  // the other tool over the same spot: nothing of its kind there
  assert.equal(A.probe(ctx(), 'loc-workshop', 'uv', x - 0.08, y).outcome, 'miss');
  // once found, the trace no longer draws a "near"
  assert.equal(A.probe(ctx(), 'loc-workshop', 'dust', x, y).outcome, 'hit');
  assert.equal(A.probe(ctx(), 'loc-workshop', 'dust', x - 0.08, y).outcome, 'miss');
  for (const loc of ['tr', 'de'] as const) assert.notEqual(A.probe(ctx(loc), 'loc-workshop', 'dust', 0.36 + 0.025 + 0.09, 0.09 + 0.025).message, near.message);
});

// ─────────────────────────────────────────── A5 deduction holds

test('A5: a wrong 4-blank filing says how many hold; the first miss costs 15, the second 30; the view carries both', () => {
  const at = stepOf(kessler, (s) => s.do === 'deduce' && s.deduction === 'd-entry');
  const { s, st, ctx } = upTo(kessler, at);
  // the ideal path files it in the last quarter hour of day 1; take it up the next morning with time to pay
  A.endDay(ctx());
  const right = (kessler.v2!.idealPath[at] as Extract<Step, { do: 'deduce' }>).fills!;
  let v = projectV2(kessler, st, 'x', 'solo', [], 'en').deductions.find((d) => d.id === 'd-entry')!;
  assert.equal(v.nextMissCost, 15);
  assert.equal(v.holds, undefined);
  const wrong = { ...right, who: 'jonas', whose: 'clara' };
  const e = A.deduce(ctx(), 'd-entry', { fills: wrong });
  assert.equal(e.outcome, 'wrong');
  assert.equal(e.cost, 15);
  assert.deepEqual(e.holds, { right: 2, of: 4 });
  assert.match(e.message!, /2 of 4/);
  v = projectV2(kessler, st, 'x', 'solo', [], 'en').deductions.find((d) => d.id === 'd-entry')!;
  assert.deepEqual(v.holds, { right: 2, of: 4 });
  assert.equal(v.nextMissCost, 30);
  const e2 = A.deduce(ctx(), 'd-entry', { fills: { ...right, who: 'jonas' } });
  assert.equal(e2.cost, 30);
  assert.deepEqual(e2.holds, { right: 3, of: 4 });
  assert.equal(s.deductions['d-entry'].holds?.right, 3);
  for (const loc of ['tr', 'de'] as const) assert.match(A.deduce(ctx(loc), 'd-entry', { fills: wrong }).message!, /2/);
  // confirmed: the partial count is gone
  assert.equal(A.deduce(ctx(), 'd-entry', { fills: right }).outcome, 'confirmed');
  v = projectV2(kessler, st, 'x', 'solo', [], 'en').deductions.find((d) => d.id === 'd-entry')!;
  assert.equal(v.holds, undefined);
  assert.equal(v.nextMissCost, undefined);
});

test('A5: one-blank questions say no count; the case can set wrongDeductionFirst; after the last day misses stay free', () => {
  const { ctx } = upTo(kessler, 2);
  const one = A.deduce(ctx(), 'd-not-fall', { fills: { proof: 'f-fobs' } });
  assert.equal(one.holds, undefined, 'a 1-blank question has nothing partial to say');
  const def = copy(kessler);
  def.v2!.clock.costs = { ...(def.v2!.clock.costs ?? {}), wrongDeductionFirst: 20 } as NonNullable<typeof def.v2>['clock']['costs'];
  const g = upTo(def, 2);
  assert.equal(A.deduce(g.ctx(), 'd-not-fall', { fills: { proof: 'f-fobs' } }).cost, 20);
  // after the last day: free, capped (unchanged)
  const at = stepOf(kessler, (s) => s.do === 'deduce' && s.deduction === 'd-entry');
  const late = upTo(kessler, at);
  while (late.s.phase === 'investigating') A.endDay(late.ctx());
  const right = (kessler.v2!.idealPath[at] as Extract<Step, { do: 'deduce' }>).fills!;
  const w = A.deduce(late.ctx(), 'd-entry', { fills: { ...right, who: 'jonas' } });
  assert.equal(w.cost, 0);
  assert.deepEqual(w.holds, { right: 3, of: 4 });
  assert.equal(projectV2(kessler, late.st, 'x', 'solo', [], 'en').deductions.find((d) => d.id === 'd-entry')!.nextMissCost, 0);
});

// ─────────────────────────────────────────── A6 openingIf

test('A6: a conditional opening replaces the greeting once a day and moves that day\'s patience (never below 1)', () => {
  const def = copy(kessler);
  const jonas = suspectOf(def, 'jonas');
  jonas.v2 = {
    ...(jonas.v2 ?? {}),
    openingIf: [
      { requires: { facts: ['f-nothing-like-this'] }, line: { en: 'Never shown.', tr: 'Gösterilmez.' } },
      { requires: { facts: ['f-call-jonas'] }, line: { en: 'I hear you have my phone records. My lawyer is on his way.', tr: 'Telefon kayıtlarım sizdeymiş. Avukatım yolda.', de: 'Sie haben meine Telefondaten, höre ich. Mein Anwalt ist unterwegs.' }, patience: -1 },
    ],
  };
  // the ideal step 18 starts Jonas's interview with the call fact held
  const start = stepOf(def, (s) => s.do === 'interview' && s.suspect === 'jonas');
  const { s, st, ctx } = upTo(def, start);
  assert.ok('f-call-jonas' in s.facts);
  const max = s.interviews.jonas.patience;
  const e = A.interviewStart(ctx(), 'jonas');
  assert.match(e.line!.text, /lawyer/);
  assert.equal(e.patience, max - 1);
  assert.equal(e.patienceDelta, -1);
  for (const loc of ['en', 'tr', 'de'] as const) {
    const log = projectV2(def, st, 'x', 'solo', [], loc).suspects.find((x) => x.id === 'jonas')!.log;
    assert.ok(log.some((l) => l.from === 'suspect' && /lawyer|Avukat|Anwalt/.test(l.text)), loc);
  }
  // the same day, back in after time has passed: the ordinary return line, no second patience cut
  A.interviewLeave(ctx(), 'jonas');
  A.wait(ctx(), { minutes: 15 });
  const again = A.interviewStart(ctx(), 'jonas');
  assert.doesNotMatch(again.line!.text, /lawyer/);
  assert.equal(again.patience, max - 1);
  // never below 1
  A.interviewLeave(ctx(), 'jonas');
  A.endDay(ctx());
  if (s.pendingFork !== undefined) A.nightChoice(ctx(), def.v2!.nightEvents!.find((n) => n.choice)!.choice!.options[0].id);
  s.interviews.jonas.patienceDay = s.day; // as if a short day had left him at one pip
  s.interviews.jonas.patience = 1;
  delete s.interviews.jonas.left;
  s.sim = true; // (whatever his hours on day 2)
  const next = A.interviewStart(ctx(), 'jonas');
  assert.match(next.line!.text, /lawyer/, 'once per day: again the next day');
  assert.equal(next.patience, 1);
  assert.equal(next.patienceDelta, undefined, 'already at the floor');
  // without the condition met: the plain opening
  const plain = upTo(def, stepOf(def, (x) => x.do === 'collect' && x.fact === 'f-call-jonas'));
  delete plain.s.facts['f-call-jonas'];
  assert.equal(A.interviewStart(plain.ctx(), 'jonas').line!.text, tx(suspectOf(kessler, 'jonas').opening, 'en'));
});

// ─────────────────────────────────────────── determinism and the shipped paths

test('W37-A: every case still plays its ideal path to a 3-star confession, deterministically', () => {
  for (const def of [kessler, firstWatch]) {
    const a = runPath(def, def.v2!.idealPath);
    const b = runPath(def, def.v2!.idealPath);
    assert.deepEqual(a.failures, []);
    assert.equal(a.st.v2!.finale?.outcome, 'confession');
    assert.deepEqual(a.st.v2!.finale?.stars, { truth: true, proof: true, clock: true });
    assert.equal(a.spent, b.spent);
    assert.deepEqual(a.st.v2!.finale?.tally, b.st.v2!.finale?.tally);
  }
});
