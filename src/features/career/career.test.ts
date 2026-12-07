import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CommendationView } from '../../../shared/api';
import { closingNote, earnedBy, inkFor, inkUnlocked, missingStars, offerDetective, perkFor, perksAt, replayTally, trophyOrder } from './perks';

test('rank perks: one per promotion, cumulative, cosmetic inks gated by rank', () => {
  assert.deepEqual(perksAt(0), ['graphite']);
  assert.deepEqual(perksAt(2), ['graphite', 'blueblack', 'stamp']);
  assert.equal(perksAt(9).length, 6);
  assert.equal(perkFor(0), undefined);
  assert.equal(perkFor(3), 'plate');
  assert.equal(inkUnlocked(0, 'blueblack'), false);
  assert.equal(inkFor(0, 'gold'), 'graphite', 'a locked ink falls back');
  assert.equal(inkFor(4, null), 'oxblood', 'no choice: the best unlocked');
  assert.equal(inkFor(5, 'blueblack'), 'blueblack', 'a chosen unlocked ink stays');
});

test('replay pull: missing stars from the best run; none named for old saves', () => {
  assert.deepEqual(missingStars({ bestStars: 1, flags: { truth: true, proof: false, clock: false } }), ['proof', 'clock']);
  assert.deepEqual(missingStars({ bestStars: 3, flags: { truth: true, proof: true, clock: true } }), []);
  assert.deepEqual(missingStars({ bestStars: 1 }), []);
  assert.equal(offerDetective({ detective: true }), false);
  assert.equal(offerDetective({ openSessionId: 's' }), false);
  assert.equal(offerDetective({}), true);
  assert.deepEqual(closingNote({ outcome: 'confession', fewestDays: 2, lies: 0 }), { outcome: 'confession', day: 2 });
});

test('trophies: earned newest first, then open, sealed last; medal moment filters by session', () => {
  const c = (id: string, over: Partial<CommendationView>): CommendationView => ({ id, name: id, desc: '', group: 'skill', earned: false, ...over });
  const list = [c('a', {}), c('b', { earned: true, at: 1, sessionId: 's1' }), c('x', { sealed: true, group: 'secret' }), c('d', { earned: true, at: 5, sessionId: 's2' })];
  assert.deepEqual(trophyOrder(list).map((x) => x.id), ['d', 'b', 'a', 'x']);
  assert.deepEqual(earnedBy(list, 's1').map((x) => x.id), ['b']);
  assert.deepEqual(earnedBy(undefined, 's1'), []);
  // W23: the case's secret leads the medal moment (only the first six are pinned; it used to be the one cut)
  const run = [c('m1', { earned: true, sessionId: 's3' }), c('m2', { earned: true, sessionId: 's3' }), c('sec', { earned: true, sessionId: 's3', group: 'secret' })];
  assert.deepEqual(earnedBy(run, 's3').map((x) => x.id), ['sec', 'm1', 'm2']);
});

test('W37-D6: the best run’s clue and lie tally; absent without the server’s counts', () => {
  assert.deepEqual(replayTally({ clues: { found: 13, total: 27 }, liesOf: { found: 1, total: 7 } }), { clues: { found: 13, total: 27 }, lies: { found: 1, total: 7 }, complete: false });
  assert.deepEqual(replayTally({ clues: { found: 27, total: 27 }, liesOf: { found: 7, total: 7 } })?.complete, true);
  assert.deepEqual(replayTally({ clues: { found: 5, total: 5 } }), { clues: { found: 5, total: 5 }, complete: true });
  assert.equal(replayTally({}), null);
  assert.equal(replayTally({ clues: { found: 0, total: 0 } }), null);
});
