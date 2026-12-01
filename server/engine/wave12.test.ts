// Wave 12 (stream L): the open gameplay issues of docs/PLAYTEST_V6.md — deduction chips read as short conclusions, a
// thrown-out charge costs a share of the day (and the engine says how much), the counter-move gets a shelf, and no
// fact the ideal path needs hangs on one interview window.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kessler } from '../cases/kessler.ts';
import { fennick } from '../cases/fennick.ts';
import { firstWatch } from '../cases/first-watch.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import { newSessionState } from './state.ts';
import { durationText, tx } from './i18n.ts';
import * as A from './v2/actions.ts';
import { projectV2 } from './v2/projection.ts';
import { budgetChecks, CONCLUSION_MAX, runPath, validateV2 } from './v2/validate.ts';
import { indexOf, remainingToday } from './v2/state.ts';

function game(def: CaseDefinition) {
  const st = newSessionState(def, 'h', 0);
  let now = 1;
  const ctx = (locale: 'en' | 'tr' = 'en'): A.Ctx => ({ def, st, now: now++, locale, actorId: 'h' });
  return { def, st, s: st.v2!, ctx };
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

// ───────────────────────────── 1 · deduction chips are short conclusions

test('every deduction has a short conclusion in EN and TR, distinct from the stamp narration', () => {
  for (const def of ALL_CASES) {
    for (const d of def.v2!.deductions) {
      const c = d.conclusion as { en: string; tr: string };
      assert.ok(c.en && c.tr, `${def.id}/${d.id}`);
      assert.ok(c.en.length <= CONCLUSION_MAX && c.tr.length <= CONCLUSION_MAX, `${def.id}/${d.id} is short`);
      assert.notEqual(c.en, tx(d.confirmText, 'en'));
    }
  }
});

test('validator: a deduction without a conclusion fails', () => {
  const v2 = { ...kessler.v2!, deductions: kessler.v2!.deductions.map((d, i) => (i === 0 ? { ...d, conclusion: undefined as never } : d)) };
  const r = validateV2({ ...kessler, v2 });
  assert.ok(r.errors.some((e) => /d-not-fall: needs a short conclusion/.test(e)), r.errors.join('\n'));
});

test('a confirmed deduction’s chip (and the finale shelf) shows its conclusion, in the viewer’s language', () => {
  const g = game(kessler);
  give(g, ['d-not-fall', 'd-weapon']);
  const en = projectV2(kessler, g.st, 'x', 'h', [], 'en');
  const chip = en.chips.deductions.find((c) => c.id === 'd-weapon')!;
  assert.equal(chip.label, 'The weapon was the lignum vitae mallet, wiped and hung back.');
  assert.doesNotMatch(chip.label, /Jonas/, 'the old narration ended on a red herring');
  assert.equal(en.deductions.find((d) => d.id === 'd-weapon')?.conclusion, chip.label);
  const tr = projectV2(kessler, g.st, 'x', 'h', [], 'tr');
  assert.equal(tr.chips.deductions.find((c) => c.id === 'd-not-fall')!.label, 'Düşme değil: Thomas öldürüldü.');
});

// ───────────────────────────── 2 + 3 · a thrown-out charge costs a share of the day, and the sentence says how much

test('thrown-out cost: an eighth of a day per night the case has run (max 3 h), never more than is left today', () => {
  // [case, day 1, day 2, day 3] in minutes. Wave 15: counted per night, so nothing before the first night.
  const expect: [CaseDefinition, ...number[]][] = [[kessler, 0, 60, 120], [fennick, 0, 60, 105], [firstWatch, 0]];
  for (const [def, ...minutes] of expect) {
    const g = game(def);
    minutes.forEach((m, i) => {
      g.s.day = i + 1;
      assert.equal(A.thrownOutCost(def.v2!, g.s), m, `${def.id} day ${i + 1}`);
      assert.ok(m <= A.THROWN_OUT_MINUTES);
    });
  }
  // late in the day: only what is left
  const g = game(kessler);
  g.s.day = 3;
  g.s.minute = kessler.v2!.clock.minutesPerDay - 40;
  assert.equal(remainingToday(kessler.v2!, g.s), 40);
  assert.equal(A.thrownOutCost(kessler.v2!, g.s), 40);
});

test('the thrown-out sentence names the real cost (EN + TR), never a flat "three hours"', () => {
  const g = game(kessler);
  give(g, ['d-not-fall']);
  A.endDay(g.ctx());
  const e = A.finaleStart(g.ctx(), 'jonas');
  assert.equal(e.outcome, 'thrown_out');
  assert.equal(e.cost, 60);
  assert.match(e.message!, /1 hour lost/);
  assert.doesNotMatch(e.message!, /Three hours/i);
  const t = game(fennick);
  give(t, ['d-origin']);
  A.endDay(t.ctx());
  A.endDay(t.ctx());
  const tr = A.finaleStart(t.ctx('tr'), 'bram');
  assert.equal(tr.cost, 105);
  assert.match(tr.message!, /1 saat 45 dakika gitti/);
  assert.doesNotMatch(tr.message!, /Üç saat/);
  // after the last day nothing is charged, and the sentence does not mention time
  const late = game(firstWatch);
  give(late, ['d-fw-who']);
  A.endDay(late.ctx());
  const free = A.finaleStart(late.ctx(), 'nils');
  assert.equal(free.cost, 0);
  assert.doesNotMatch(free.message!, /hour|minute|lost,/);
  assert.equal(durationText(60, 'en'), '1 hour');
  assert.equal(durationText(45, 'tr'), '45 dakika');
});

test('Kessler: a throw-out right after the first confirmed deduction no longer costs the morning interviews (PLAYTEST_V6 run A)', () => {
  const ideal = kessler.v2!.idealPath;
  const first = ideal.findIndex((p) => p.do === 'deduce');
  const jonasLeaves = ideal.findIndex((p) => p.do === 'leave' && p.suspect === 'jonas');
  const path: PathStep[] = [...ideal.slice(0, first + 1), { do: 'finale', accused: 'jonas', answers: [] }, ...ideal.slice(first + 1, jonasLeaves + 1)];
  const r = runPath(kessler, path);
  assert.deepEqual(r.failures, [], 'Jonas is still within his hours after the throw-out');
  assert.equal(r.st.v2!.thrownOut?.length, 1);
});

// ───────────────────────────── 4 · the counter-move has a shelf (Guided), none in Detective

test('counter-move shelf: one rebuttal among same-kind pieces; empty in Detective', () => {
  for (const def of [kessler, fennick]) {
    const { st, ctx, step } = beforeFinale(def);
    A.finaleStart(ctx(), step.accused);
    const cdef = def.v2!.finale.counter!;
    const ri = def.v2!.finale.rounds.findIndex((r) => r.id === cdef.afterRound);
    // win the rounds up to (and including) the one the counter follows, with the ideal answers
    for (let i = 0; i <= ri; i++) A.finaleAnswer(ctx(), step.answers[i]);
    let v = projectV2(def, st, 'sess', 'h');
    assert.equal(v.finale!.counter?.status, 'current', def.id);
    const shelf = v.finale!.counter!.suggested;
    assert.ok(shelf.length >= 2, `${def.id}: ${JSON.stringify(shelf)}`);
    const right = shelf.filter((id) => cdef.accept.includes(id));
    assert.equal(right.length, 1, `${def.id}: exactly one rebuttal on the shelf`);
    const isDed = (id: string) => indexOf(def).deductions.has(id);
    for (const id of shelf) assert.equal(isDed(id), isDed(right[0]), `${def.id}: ${id} is the same kind as ${right[0]}`);
    // stable between requests
    assert.deepEqual(projectV2(def, st, 'sess', 'h').finale!.counter!.suggested, shelf);
    // Detective: no shelf
    A.setAssist(ctx(), 'detective');
    v = projectV2(def, st, 'sess', 'h');
    assert.deepEqual(v.finale!.counter!.suggested, []);
    // and the rebuttal still works
    assert.equal(A.finaleAnswer(ctx(), right[0]).outcome, 'counter_won');
    assert.deepEqual(projectV2(def, st, 'sess', 'h').finale!.counter!.suggested, []);
    // Detective hides the round shelves too, and Guided brings them back
    const cur = () => projectV2(def, st, 'sess', 'h').finale!.rounds.find((r) => r.status === 'current');
    if (cur()) {
      assert.deepEqual(cur()!.suggested, [], `${def.id}: no round shelf in Detective`);
      A.setAssist(ctx(), 'guided');
      assert.ok(cur()!.suggested.length > 0, `${def.id}: the round shelf is back in Guided`);
    }
  }
});

// ───────────────────────────── 5 · no single-route gates; 6 · one Guadagnini

test('no item the ideal path needs comes only from one suspect’s hours (all cases)', () => {
  for (const def of ALL_CASES) assert.deepEqual(budgetChecks(def).singleRouteGates, [], def.id);
});

test('second routes: Thomas’s phone records Leo and Miriam; the copy report has the owner’s answer; Bram has Selma’s text', () => {
  const g = game(kessler);
  const log = kessler.evidence.find((e) => e.id === 'ev-calllog')!;
  const line = (ev: typeof log, fact: string) => String(ev.body!.findIndex((l) => (typeof l === 'string' ? l : l.en).includes(fact)));
  give(g, ['ev-calllog']);
  A.collect(g.ctx(), 'ev-calllog', line(log, 'f-leo-sms'));
  A.collect(g.ctx(), 'ev-calllog', line(log, 'f-miriam-sms'));
  assert.ok('s-leo-return' in g.st.statements && 's-miriam-visit' in g.st.statements);
  const report = kessler.evidence.find((e) => e.id === 'ev-copyreport')!;
  give(g, ['ev-copyreport']);
  A.collect(g.ctx(), 'ev-copyreport', line(report, 'f-miriam-shock'));
  assert.ok('f-miriam-shock' in g.s.facts);
  const accounts = kessler.evidence.find((e) => e.id === 'ev-accounts')!;
  give(g, ['ev-accounts']);
  A.collect(g.ctx(), 'ev-accounts', line(accounts, 'f-no-exhibition'));
  assert.ok('f-no-exhibition' in g.s.facts);
  // Ash and Glaze: Bram shows Selma's text once he admits she was there
  const b = game(fennick);
  b.st.suspects.bram.tiers['t-selma'] = 1;
  b.s.interviews.bram = { open: true, patience: 4, patienceDay: 1 };
  const e = A.press(b.ctx(), 'bram', 'c-bram-shook');
  assert.ok(e.cost > 0, 'a press that pays costs time');
  assert.ok('f-heater-corner' in b.s.facts && 's-selma-back' in b.st.statements);
});

test('Kessler: the counter-move certificate and the case papers name the same Guadagnini (Turin 1772)', () => {
  const all = JSON.stringify(kessler);
  assert.doesNotMatch(all, /1786/);
  assert.match(tx(kessler.v2!.finale.counter!.exhibit, 'en'), /Turin 1772/);
  assert.match(tx(kessler.v2!.finale.counter!.exhibit, 'tr'), /Torino 1772/);
});
