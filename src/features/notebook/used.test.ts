import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { InterviewLineView } from '../../../shared/api';
import { isWorldFact, pinFirst, usedItems, worldLast } from './used.ts';

const at = { day: 1, minute: 0, label: '08:00' } as never;
let seq = 0;
const p = (over: Partial<InterviewLineView>): InterviewLineView => ({ seq: seq++, at, from: 'player', text: '', ...over });
const s = (over: Partial<InterviewLineView>): InterviewLineView => ({ seq: seq++, at, from: 'suspect', text: '', ...over });

test('used: an item that broke a claim (the outcome on the suspect’s answer)', () => {
  const log = [
    p({ action: 'present', claimId: 'c1', itemId: 'f-copy' }),
    s({ claimId: 'c1', outcome: 'break' }),
  ];
  assert.deepEqual([...usedItems({ suspects: [{ log }], deductions: [] })], ['f-copy']);
});

test('used: the break written on the present line itself, and a caught lie', () => {
  const log = [
    p({ action: 'present', claimId: 'c1', itemId: 'e-1', outcome: 'break' }),
    p({ action: 'present', claimId: 'c2', itemId: 'f-2' }),
    s({ claimId: 'c2', outcome: 'caught' }),
  ];
  assert.deepEqual([...usedItems({ suspects: [{ log }], deductions: [] })].sort(), ['e-1', 'f-2']);
});

test('not used: a wrong, resisted, misaimed or ended present; an answer after another action does not count', () => {
  const log = [
    p({ action: 'present', claimId: 'c1', itemId: 'f-wrong' }),
    s({ outcome: 'wrong' }),
    p({ action: 'present', claimId: 'c1', itemId: 'f-early' }),
    s({ outcome: 'resist' }),
    p({ action: 'present', claimId: 'c1', itemId: 'f-aim' }),
    s({ outcome: 'misaimed' }),
    p({ action: 'present', claimId: 'c1', itemId: 'f-out' }),
    s({ outcome: 'wrong' }),
    { seq: seq++, at, from: 'system' as const, text: '', outcome: 'ended' },
    // a topic in between: the later break belongs to nothing the player showed
    p({ action: 'present', claimId: 'c3', itemId: 'f-old' }),
    s({ outcome: 'resist' }),
    p({ action: 'topic' }),
    s({ outcome: 'break' }),
  ];
  assert.equal(usedItems({ suspects: [{ log }], deductions: [] }).size, 0);
});

test('used: facts and evidence that filled a confirmed deduction; open questions and other blank types do not count', () => {
  const deductions = [
    { status: 'confirmed' as const, blanks: [
      { id: 'a', type: 'fact' as const, filled: 'f-a' },
      { id: 'b', type: 'evidence' as const, filled: 'e-b' },
      { id: 'c', type: 'person' as const, filled: 'clara' },
      { id: 'd', type: 'time' as const, filled: '22:43' },
    ] },
    { status: 'open' as const, blanks: [{ id: 'x', type: 'fact' as const }] },
  ];
  assert.deepEqual([...usedItems({ suspects: [], deductions })].sort(), ['e-b', 'f-a']);
});

test('pins first: pinned items lead in pin order, the rest keep their order', () => {
  const xs = ['a', 'b', 'c', 'd', 'e'];
  assert.deepEqual(pinFirst(xs, (x) => x, ['d', 'b']), ['d', 'b', 'a', 'c', 'e']);
  assert.deepEqual(pinFirst(xs, (x) => x, new Set(['e'])), ['e', 'a', 'b', 'c', 'd']);
  assert.deepEqual(pinFirst(xs, (x) => x, []), xs);
  assert.deepEqual(pinFirst(xs, (x) => x, ['zz']), xs);
});

test('world facts (W41): told apart by flag or by the f-w- id, and sorted to the end', () => {
  assert.equal(isWorldFact({ id: 'f-w-nb-walked' }), true);
  assert.equal(isWorldFact({ id: 'f-walker-seen' }), false);
  assert.equal(isWorldFact({ id: 'f-x', world: true }), true);
  assert.deepEqual(worldLast([{ id: 'f-w-a' }, { id: 'f-b' }, { id: 'f-w-c' }, { id: 'f-d' }]).map((x) => x.id), ['f-b', 'f-d', 'f-w-a', 'f-w-c']);
});
