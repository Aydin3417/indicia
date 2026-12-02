import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstCaseSkills, freeCaseTitles, joinList, nextCaseMeta, nothingElseOpen, plusShelf, showPlusShelf } from './ftue.ts';

const cases = [
  { id: 'kessler', tier: 'free', title: 'The Kessler Workshop', locked: false, durationMinutes: [60, 100] },
  { id: 'first-watch', tier: 'free', title: 'First Watch', tutorial: true, locked: false },
  { id: 'fennick', tier: 'plus', title: 'Ash and Glaze', locked: true },
  { id: 'skarnes', tier: 'plus', title: 'The Voicemail', locked: true },
  { id: 'nordbad', tier: 'free', title: 'First Snow', locked: false },
  { id: 'skarvoy', tier: 'plus', title: 'Night Passage', locked: true },
] as never[];

const free = { plan: 'free' as 'free' | 'plus', stats: { casesClosed: 1 } };

test('Plus shelf: locked Plus cases, newest first', () => {
  assert.deepEqual(plusShelf(cases).map((c: { id: string }) => c.id), ['skarvoy', 'skarnes', 'fennick']);
  // owned Plus cases (a subscriber) are not on the shelf
  const owned = (cases as { tier: string }[]).map((c) => (c.tier === 'plus' ? { ...c, locked: false } : c)) as never[];
  assert.deepEqual(plusShelf(owned), []);
  assert.deepEqual(plusShelf(null), []);
});

test('Plus shelf on HQ: only after a free player closed a case, never twice on one screen', () => {
  assert.equal(showPlusShelf(free, cases), true);
  assert.equal(showPlusShelf({ ...free, stats: { casesClosed: 0 } }, cases), false); // the first session is not a sale
  assert.equal(showPlusShelf({ ...free, plan: 'plus' }, cases), false);
  assert.equal(showPlusShelf(free, cases, true), false); // the featured card is already the Plus teaser
  assert.equal(showPlusShelf(free, (cases as { tier: string }[]).filter((c) => c.tier === 'free') as never[]), false);
  assert.equal(showPlusShelf(null, cases), false);
});

test('free titles: the tutorial first, then catalogue order', () => {
  assert.deepEqual(freeCaseTitles(cases), ['First Watch', 'The Kessler Workshop', 'First Snow']);
});

test('joinList in both languages', () => {
  assert.equal(joinList([], 'en'), '');
  assert.equal(joinList(['A'], 'tr'), 'A');
  assert.equal(joinList(['A', 'B'], 'en'), 'A and B');
  assert.equal(joinList(['A', 'B', 'C'], 'en'), 'A, B and C');
  assert.equal(joinList(['A', 'B', 'C'], 'tr'), 'A, B ve C');
});

test('first-case skills: only what the player actually did, in teaching order', () => {
  const r = { culpritCorrect: true, roundsWon: 4, deductionsConfirmed: 1, debrief: { decisiveFound: [1, 2], liesUncovered: [1] } };
  assert.deepEqual(firstCaseSkills(r), ['scene', 'lie', 'deduction', 'defence']);
  assert.deepEqual(firstCaseSkills({ ...r, deductionsConfirmed: 0, debrief: { decisiveFound: [1], liesUncovered: [] } }), ['scene', 'defence']);
  assert.deepEqual(firstCaseSkills({ ...r, culpritCorrect: false }), []); // a wrong name is not a lesson learned
});

test('next-case meta: free, owned or Plus, with the length', () => {
  assert.deepEqual(nextCaseMeta({ tier: 'free', durationMinutes: [60, 100] }), { key: 'free', from: 60, to: 100 });
  assert.deepEqual(nextCaseMeta({ tier: 'plus', locked: false, durationMinutes: [45, 70] }), { key: 'owned', from: 45, to: 70 });
  assert.deepEqual(nextCaseMeta({ tier: 'plus', locked: true, durationMinutes: [45, 70] }), { key: 'plus', from: 45, to: 70 });
  assert.equal(nextCaseMeta({ tier: 'free' }), null);
});

test('deduction confirmed: back to the case only when no other question is open', () => {
  assert.equal(nothingElseOpen([{ id: 'a', status: 'open' }], 'a'), true); // its own status may not be refreshed yet
  assert.equal(nothingElseOpen([{ id: 'a', status: 'confirmed' }, { id: 'b', status: 'confirmed' }], 'a'), true);
  assert.equal(nothingElseOpen([{ id: 'a', status: 'confirmed' }, { id: 'b', status: 'open' }], 'a'), false);
});
