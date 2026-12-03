import { test } from 'node:test';
import assert from 'node:assert/strict';
import { labOrderFor, stableLabOrder } from './labOrder.ts';

test('first look: the view order, nothing marked new', () => {
  assert.deepEqual(stableLabOrder(undefined, ['a', 'b']), { order: ['a', 'b'], fresh: [] });
});

test('a newly unlocked job is appended and marked, the rows above do not move', () => {
  const first = stableLabOrder(undefined, ['caddy', 'phone']);
  // the view would list the new job between the two (notebook order)
  const next = stableLabOrder(first, ['caddy', 'swab', 'phone']);
  assert.deepEqual(next.order, ['caddy', 'phone', 'swab']);
  assert.deepEqual(next.fresh, ['swab']);
});

test('a sent job drops out; the others close ranks in the same order and keep their marks', () => {
  let o = stableLabOrder(undefined, ['a', 'b', 'c']);
  o = stableLabOrder(o, ['d', 'a', 'b', 'c']);
  o = stableLabOrder(o, ['d', 'a', 'c']);
  assert.deepEqual(o.order, ['a', 'c', 'd']);
  assert.deepEqual(o.fresh, ['d']);
  o = stableLabOrder(o, ['a', 'c']);
  assert.deepEqual(o, { order: ['a', 'c'], fresh: [] });
});

test('remembered per session across remounts', () => {
  labOrderFor('s1', ['x', 'y']);
  labOrderFor('s2', ['q']);
  assert.deepEqual(labOrderFor('s1', ['z', 'x', 'y']), { order: ['x', 'y', 'z'], fresh: ['z'] });
  assert.deepEqual(labOrderFor('s2', ['q']).fresh, []);
});
