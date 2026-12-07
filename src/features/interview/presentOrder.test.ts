// W37-B (B7): the present sheet's sort choice and the Detective layout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { byTime, presentSort } from './presentOrder.ts';

test('Detective opens the present sheet by the clock; Guided keeps the person groups', () => {
  assert.equal(presentSort('detective'), 'time');
  assert.equal(presentSort('guided'), 'person');
  assert.equal(presentSort(undefined), 'person');
});

const f = (id: string, time?: string, day = 1, minute = 0, priv = false) => ({ id, time, found: { day, minute }, private: priv });

test('by the clock: timed facts in time order, untimed ones after in the order found, no person groups', () => {
  const groups = byTime([f('a', '22:43'), f('b'), f('c', '09:10'), f('d', undefined, 1, 5), f('e', '13:00')]);
  assert.deepEqual(groups.map((g) => g.key), ['timed', 'untimed']);
  assert.deepEqual(groups[0].facts.map((x) => x.id), ['c', 'e', 'a']);
  assert.deepEqual(groups[1].facts.map((x) => x.id), ['b', 'd']);
});

test('pinned facts come first, in pin order, and are not repeated below', () => {
  const groups = byTime([f('a', '22:43'), f('b'), f('c', '09:10')], ['b', 'a', 'gone']);
  assert.deepEqual(groups.map((g) => g.key), ['pinned', 'timed']);
  assert.deepEqual(groups[0].facts.map((x) => x.id), ['b', 'a']);
  assert.deepEqual(groups[1].facts.map((x) => x.id), ['c']);
});

test('private co-op notes are never offered', () => {
  const groups = byTime([f('a', '10:00', 1, 0, true), f('b', '11:00')]);
  assert.deepEqual(groups.flatMap((g) => g.facts.map((x) => x.id)), ['b']);
});
