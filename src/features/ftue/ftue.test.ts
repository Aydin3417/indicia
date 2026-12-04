import { test } from 'node:test';
import assert from 'node:assert/strict';
import { closedRealCase, firstCaseSkills, firstNight, freeCaseTitles, joinList, nextCaseMeta, nothingElseOpen, offerReminder, plusShelf, showPlusShelf } from './ftue.ts';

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

// W29-F: Kessler closed (a real case); the tutorial alone no longer opens the shelf
const afterKessler = (cases as { id: string }[]).map((c) => (c.id === 'kessler' ? { ...c, session: { id: 's', status: 'closed' } } : c)) as never[];
const afterTutorial = (cases as { id: string }[]).map((c) => (c.id === 'first-watch' ? { ...c, session: { id: 't', status: 'closed' }, bestStars: 3 } : c)) as never[];

test('Plus shelf on HQ: only after a free player closed a case, never twice on one screen', () => {
  const cases = afterKessler;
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

test('W29-F: the tutorial alone is not a reason to show the Plus shelf', () => {
  assert.equal(closedRealCase(afterTutorial), false);
  assert.equal(showPlusShelf(free, afterTutorial), false);
  assert.equal(closedRealCase(afterKessler), true);
  // a real case closed earlier (best stars kept) while a replay is open still counts
  const replay = (cases as { id: string }[]).map((c) => (c.id === 'nordbad' ? { ...c, session: { id: 'r', status: 'active' }, bestStars: 1 } : c)) as never[];
  assert.equal(closedRealCase(replay), true);
});

test('W29-F: first night orders, from the tutorial verdict until a real case is opened', () => {
  assert.equal(firstNight(cases, null), null); // tutorial not closed yet
  const n = firstNight(afterTutorial, { status: 'unopened', played: 0 });
  assert.ok(n);
  assert.equal(n.dailyDone, false);
  assert.equal(n.next?.id, 'kessler');
  assert.equal(firstNight(afterTutorial, { status: 'solved', played: 1 })?.dailyDone, true);
  assert.equal(firstNight(afterTutorial, { status: 'failed', played: 1 })?.dailyDone, true);
  const opened = (afterTutorial as { id: string }[]).map((c) => (c.id === 'kessler' ? { ...c, session: { id: 'k', status: 'active' } } : c)) as never[];
  assert.equal(firstNight(opened, null), null);
});

test('W29-F: the morning note is offered once, after a closed case, where reminders exist', () => {
  const base = { supported: true, asked: false, on: false, casesClosed: 1 };
  assert.equal(offerReminder(base), true);
  assert.equal(offerReminder({ ...base, supported: false }), false);
  assert.equal(offerReminder({ ...base, asked: true }), false);
  assert.equal(offerReminder({ ...base, on: true }), false);
  assert.equal(offerReminder({ ...base, casesClosed: 0 }), false);
});
