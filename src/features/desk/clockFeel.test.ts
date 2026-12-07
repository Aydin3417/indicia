import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lastHour, quarterTicks, STAR_SETTLE_MS } from './clockFeel.ts';

test('last hour: 60 minutes left down to the last minute, only while the day runs', () => {
  assert.equal(lastHour(61, true), false);
  assert.equal(lastHour(60, true), true);
  assert.equal(lastHour(1, true), true);
  assert.equal(lastHour(0, true), false, 'the day is over: the end-of-day state takes the strip');
  assert.equal(lastHour(30, false), false);
});

test('quarter ticks: one per quarter hour of a spend over 15 min in the last hour, minus the feel layer’s own', () => {
  assert.equal(quarterTicks(15, 40, true), 0, '15 min is the feel layer’s single tick');
  assert.equal(quarterTicks(30, 40, true), 1);
  assert.equal(quarterTicks(60, 20, true), 3);
  assert.equal(quarterTicks(45, 59, true), 2);
  assert.equal(quarterTicks(30, 90, true), 0, 'outside the last hour: no extra ticks');
  assert.equal(quarterTicks(30, 40, false), 0);
  assert.equal(quarterTicks(600, 0, true), 5, 'capped');
});

test('the Clock-star explainer waits 3 s of a free stage', () => {
  assert.equal(STAR_SETTLE_MS, 3000);
});
