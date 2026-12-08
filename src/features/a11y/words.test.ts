import { test } from 'node:test';
import assert from 'node:assert/strict';
import { breakableWords, columnsFor } from './words.ts';

test('breakableWords: words and hyphen pieces, once each', () => {
  assert.deepEqual(breakableWords(['Längste Altfall-Serie', 'Geständnisse', 'Längste']), ['Längste', 'Altfall-', 'Serie', 'Geständnisse']);
  assert.deepEqual(breakableWords(['  ', '']), []);
});

test('columnsFor: the most columns whose cells still hold the widest word', () => {
  // the service record at 360 pt: 296 wide, a 17 pt inset per cell
  assert.equal(columnsFor(296, 70, [3, 2], 17), 3);
  assert.equal(columnsFor(296, 96, [3, 2], 17), 2);
  // nothing fits: the last (fewest) option
  assert.equal(columnsFor(296, 400, [4, 3, 2], 4), 2);
  // not measured yet: the first option (the 375 pt layout as it was)
  assert.equal(columnsFor(0, 96, [4, 3, 2]), 4);
  assert.equal(columnsFor(296, 0, [4, 3, 2]), 4);
  assert.equal(columnsFor(296, 10, []), 1);
});
