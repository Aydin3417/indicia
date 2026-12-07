// W38-F: pressure has a price. A firm question the player chose costs its minutes even when it reaches nothing, and the
// stress of a firm question that gets nothing new counts once per suspect per day, so "Press hard" cannot be farmed to
// push anyone to Breaking (W37Q-L5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kessler } from '../cases/kessler.ts';
import type { CaseDefinition } from './types.ts';
import { ActionError } from './actions.ts';
import * as A from './v2/actions.ts';
import { runPath } from './v2/validate.ts';
import { costsOf } from './v2/state.ts';
import type { Classification } from './matcher.ts';

function upTo(def: CaseDefinition, n: number) {
  const r = runPath(def, def.v2!.idealPath.slice(0, n));
  assert.deepEqual(r.failures, []);
  let now = 50_000;
  const ctx = (locale: 'en' | 'tr' | 'de' = 'en'): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx };
}
const cls = (topicIds: string[] = [], tone: Classification['tone'] = 'neutral'): Classification => ({ topicIds, tone });
const reason = (fn: () => unknown) => {
  try { fn(); } catch (e) { if (e instanceof ActionError) return e.reason; throw e; }
  return 'no error';
};
const JONAS_PRESENT = kessler.v2!.idealPath.findIndex((s) => s.do === 'present' && s.claim === 'c-jonas-missed');
const Q = costsOf(kessler.v2!).freeQuestion;

test('W38-F: a chosen firm question costs its minutes even when it reaches nothing; a plain or gentle miss stays free', () => {
  const { s, ctx } = upTo(kessler, JONAS_PRESENT);
  const m0 = s.minute;
  const plain = A.ask(ctx(), 'jonas', 'Hm.', cls([]), 'neutral');
  assert.equal(plain.cost, 0);
  const gentle = A.ask(ctx(), 'jonas', 'Take your time.', cls([]), 'gentle');
  assert.equal(gentle.cost, 0);
  assert.equal(s.minute, m0);
  const firm = A.ask(ctx(), 'jonas', 'Where WERE you?', cls([]), 'firm');
  assert.equal(firm.outcome, 'deflect');
  assert.equal(firm.cost, Q);
  assert.equal(s.minute, m0 + Q);
  // its note says the time went, in every language
  for (const loc of ['en', 'tr', 'de'] as const) {
    const e = A.ask(ctx(loc), 'jonas', 'Answer me.', cls([]), 'firm');
    if (e.outcome === 'ended') break;
    assert.notEqual(e.message, A.ask(ctx(loc), 'jonas', 'Hm.', cls([]), 'neutral').message, loc);
  }
});

test('W38-F: the stress of a firm question that gets nothing new counts once per suspect per day', () => {
  const { s, st, ctx } = upTo(kessler, JONAS_PRESENT);
  const stress = st.suspects.jonas.stress;
  const first = A.ask(ctx(), 'jonas', 'Where WERE you?', cls([]), 'firm');
  assert.equal(first.braced, undefined);
  assert.equal(st.suspects.jonas.stress, Math.min(100, stress + A.FIRM_STRESS));
  const second = A.ask(ctx(), 'jonas', 'I said, where?', cls([]), 'firm');
  assert.equal(second.braced, true, 'braced: no stress');
  assert.equal(second.cost, Q, 'but still the minutes');
  assert.equal(second.patienceDelta, -1, 'and still the pip');
  assert.equal(st.suspects.jonas.stress, Math.min(100, stress + A.FIRM_STRESS));
  // a firm question that opens a topic always rattles them
  const opened = A.ask(ctx(), 'jonas', 'The evening. Now.', cls(['t-evening']), 'firm');
  assert.equal(opened.outcome, 'opened');
  assert.equal(opened.braced, undefined);
  assert.equal(st.suspects.jonas.stress, Math.min(100, stress + 2 * A.FIRM_STRESS));
  // a firm repeat is nothing new: braced too
  const again = A.ask(ctx(), 'jonas', 'The evening, again.', cls(['t-evening']), 'firm');
  if (again.outcome !== 'ended') {
    assert.equal(again.outcome, 'repeat');
    assert.equal(again.braced, true);
  }
  assert.equal(st.suspects.jonas.stress, Math.min(100, stress + 2 * A.FIRM_STRESS));
  // the next day the first firm miss counts again
  s.day += 1;
  s.interviews.jonas.patience = 3;
  s.interviews.jonas.open = true;
  const tomorrow = A.ask(ctx(), 'jonas', 'Where were you?', cls([]), 'firm');
  assert.equal(tomorrow.braced, undefined);
  assert.equal(st.suspects.jonas.stress, Math.min(100, stress + 3 * A.FIRM_STRESS));
});

test('W38-F: farming firm misses until the door shuts moves composure by one firm step at most, and costs time', () => {
  const { s, st, ctx } = upTo(kessler, JONAS_PRESENT);
  const stress = st.suspects.jonas.stress;
  const m0 = s.minute;
  let asked = 0;
  for (let i = 0; i < 10; i++) {
    const e = A.ask(ctx(), 'jonas', 'Talk!', cls([]), 'firm');
    asked++;
    if (e.outcome === 'ended') break;
  }
  assert.equal(s.interviews.jonas.open, false, 'the pips ran out');
  assert.ok(st.suspects.jonas.stress - stress <= A.FIRM_STRESS, 'one firm step a day at most');
  assert.equal(s.minute - m0, asked * Q, 'every firm miss cost its minutes');
});

test('W38-F: a firm miss with too little time left today is refused and costs nothing', () => {
  const { s, st, ctx } = upTo(kessler, JONAS_PRESENT);
  s.minute = kessler.v2!.clock.minutesPerDay - (Q - 1);
  const p = s.interviews.jonas.patience;
  const stress = st.suspects.jonas.stress;
  assert.equal(reason(() => A.ask(ctx(), 'jonas', 'Talk!', cls([]), 'firm')), 'no_time');
  assert.equal(s.interviews.jonas.patience, p);
  assert.equal(st.suspects.jonas.stress, stress);
  // a plain miss is still free, and allowed
  assert.equal(A.ask(ctx(), 'jonas', 'Hm.', cls([]), 'neutral').cost, 0);
});
