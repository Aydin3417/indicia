import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STAGE_MS, cascade, railTools, stageUntil, suspectChipMove, toolCoachKey } from './logic.ts';

const chip = (o: Partial<Parameters<typeof suspectChipMove>[0]> = {}) => suspectChipMove({
  investigating: true, open: false, now: true, refusedToday: false, cost: 20, remainingToday: 300, ...o,
});

test('suspect chip: straight into the room when they can be seen and the time is there', () => {
  assert.equal(chip(), 'start');
  assert.equal(chip({ cost: 0 }), 'start');
  assert.equal(chip({ cost: 300 }), 'start');
});

test('suspect chip: an open interview is walked back into, whatever the clock says', () => {
  assert.equal(chip({ open: true }), 'enter');
  assert.equal(chip({ open: true, remainingToday: 0, now: true }), 'enter');
});

test('suspect chip: anyone who cannot be seen now opens People', () => {
  assert.equal(chip({ now: false }), 'people');
  assert.equal(chip({ refusedToday: true }), 'people');
  assert.equal(chip({ cost: 40, remainingToday: 30 }), 'people');
  assert.equal(chip({ investigating: false, open: true }), 'people');
});

test('tool rail: the tutorial shows the torch alone', () => {
  assert.deepEqual(railTools(true, []), [{ tool: 'torch', fresh: false }]);
});

test('tool rail: a real case shows all four, new ones marked until picked up', () => {
  const r = railTools(false, []);
  assert.deepEqual(r.map((x) => x.tool), ['torch', 'uv', 'dust', 'camera']);
  assert.deepEqual(r.map((x) => x.fresh), [false, true, true, true]);
  const after = railTools(false, [toolCoachKey('uv'), 'clockStar']);
  assert.deepEqual(after.map((x) => x.fresh), [false, false, true, true]);
});

test('stage: a big moment holds the stage for its length, a small one does not', () => {
  assert.equal(stageUntil(0, 1000, ['confirmed', 'fact', 'tick']), 1000 + STAGE_MS.confirmed!);
  assert.equal(stageUntil(0, 1000, ['fact', 'tick']), 0);
  assert.equal(stageUntil(0, 1000, []), 0);
});

test('stage: a shorter moment never cuts a longer one short', () => {
  const held = stageUntil(0, 1000, ['day']);
  assert.equal(stageUntil(held, 1100, ['caught']), held);
  assert.equal(stageUntil(held, 3000, ['caught']), 3000 + STAGE_MS.caught!);
});

test('stage: the deduction stamp outlasts its own reveal (buttons at 520 ms)', () => {
  assert.ok(STAGE_MS.confirmed! > 520 + 220);
});

test('cascade: sections come in one after another, capped', () => {
  assert.deepEqual(cascade(3), [120, 210, 300]);
  assert.deepEqual(cascade(0), []);
  assert.ok(cascade(30).every((d) => d <= 900));
});
