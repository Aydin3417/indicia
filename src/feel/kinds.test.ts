// W37-B: the new moments in the feel table (DYNAMICS_AUDIT B1, B3, B6) and the state-tied helpers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { V2Event } from '../../shared/api';
import { HAPTIC, feelsFor, lastHour, pipChange, soundsFor, tensionOn } from './kinds.ts';

const ev = (x: Partial<V2Event>): V2Event => ({ kind: 'present', ok: true, cost: 15, ...x }) as V2Event;

test('a misaimed present feels like a resist: a shudder, never the patience warning', () => {
  const k = feelsFor(ev({ outcome: 'misaimed' }));
  assert.deepEqual(k, ['resist', 'tick']);
  assert.equal(HAPTIC[k[0]], HAPTIC.resist);
  assert.ok(!k.includes('patience'));
  assert.deepEqual(soundsFor(k).map((s) => s.id), ['resist']);
});

test('a wrong present still costs the patience cue', () => {
  assert.ok(feelsFor(ev({ outcome: 'wrong' })).includes('patience'));
});

test('a slip rings the contradiction sting, even when it writes a fact', () => {
  const k = feelsFor(ev({ kind: 'press', outcome: 'detail', slip: true, newFacts: ['f1'] }));
  assert.equal(k[0], 'slip');
  assert.equal(HAPTIC.slip, 'sting');
  assert.equal(soundsFor(k)[0].id, 'caught');
});

test('a plain press that finds a fact sounds like a find', () => {
  const k = feelsFor(ev({ kind: 'press', outcome: 'detail', newFacts: ['f1'] }));
  assert.equal(soundsFor(k)[0].id, 'fact');
});

test('patience given back is a light refill; a break keeps its own weight first', () => {
  const gentle = feelsFor(ev({ kind: 'ask', outcome: 'opened', patienceDelta: 1, tone: 'gentle' }));
  assert.ok(gentle.includes('refill'));
  assert.equal(HAPTIC.refill, 'light');
  // the refill has no sound of its own: time spent → the clock tick
  assert.deepEqual(soundsFor(gentle).map((s) => s.id), ['tick']);
  const brk = feelsFor(ev({ outcome: 'break', patienceDelta: 1 }));
  assert.equal(brk[0], 'breakthrough');
  assert.ok(brk.includes('refill'));
});

test('a firm question that reached nothing warns like a wrong present', () => {
  assert.ok(feelsFor(ev({ kind: 'ask', outcome: 'deflect', tone: 'firm', patienceDelta: -1 })).includes('patience'));
  assert.ok(!feelsFor(ev({ kind: 'ask', outcome: 'deflect' })).includes('patience'));
});

test('a probe near a hidden trace is felt, a plain miss is only time', () => {
  assert.deepEqual(feelsFor(ev({ kind: 'probe', outcome: 'near', cost: 10 })), ['near', 'tick']);
  assert.deepEqual(feelsFor(ev({ kind: 'probe', outcome: 'miss', cost: 10 })), ['tick']);
});

test('the tension bed runs only at breaking, in the room', () => {
  assert.equal(tensionOn('breaking', true), true);
  assert.equal(tensionOn('breaking', false), false);
  assert.equal(tensionOn('strained', true), false);
  assert.equal(tensionOn(undefined, true), false);
});

test('the last hour of a day', () => {
  assert.equal(lastHour(60), true);
  assert.equal(lastHour(15), true);
  assert.equal(lastHour(61), false);
  assert.equal(lastHour(0), false);
  assert.equal(lastHour(30, true), false);
});

test('a pip cracks when lost and refills when given back', () => {
  assert.equal(pipChange(true, false), 'crack');
  assert.equal(pipChange(false, true), 'refill');
  assert.equal(pipChange(true, true), null);
  assert.equal(pipChange(false, false), null);
});
