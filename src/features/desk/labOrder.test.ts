import { test } from 'node:test';
import assert from 'node:assert/strict';
import { labOrderFor, stableLabOrder } from './labOrder.ts';

test('first look: the view order, nothing marked new', () => {
  assert.deepEqual(stableLabOrder(undefined, ['a', 'b']), { order: ['a', 'b'], fresh: [] });
});

test('W37-D3: a newly unlocked job leads the list, marked new; the others keep their order', () => {
  const first = stableLabOrder(undefined, ['caddy', 'phone']);
  // the view would list the new job between the two (notebook order)
  const next = stableLabOrder(first, ['caddy', 'swab', 'phone']);
  assert.deepEqual(next.order, ['swab', 'caddy', 'phone']);
  assert.deepEqual(next.fresh, ['swab']);
  // a second one opened later goes on top of the first; both stay marked
  const again = stableLabOrder(next, ['caddy', 'swab', 'phone', 'hair']);
  assert.deepEqual(again.order, ['hair', 'swab', 'caddy', 'phone']);
  assert.deepEqual(again.fresh, ['swab', 'hair']);
  // nothing new: the order holds as it is (no reshuffle on an unrelated refresh)
  assert.deepEqual(stableLabOrder(again, ['caddy', 'swab', 'phone', 'hair']).order, ['hair', 'swab', 'caddy', 'phone']);
});

test('a sent job drops out; the others close ranks in the same order and keep their marks', () => {
  let o = stableLabOrder(undefined, ['a', 'b', 'c']);
  o = stableLabOrder(o, ['d', 'a', 'b', 'c']);
  o = stableLabOrder(o, ['d', 'a', 'c']);
  assert.deepEqual(o.order, ['d', 'a', 'c']);
  assert.deepEqual(o.fresh, ['d']);
  o = stableLabOrder(o, ['a', 'c']);
  assert.deepEqual(o, { order: ['a', 'c'], fresh: [] });
});

test('remembered per session across remounts', () => {
  labOrderFor('s1', ['x', 'y']);
  labOrderFor('s2', ['q']);
  assert.deepEqual(labOrderFor('s1', ['z', 'x', 'y']), { order: ['z', 'x', 'y'], fresh: ['z'] });
  assert.deepEqual(labOrderFor('s2', ['q']).fresh, []);
});
