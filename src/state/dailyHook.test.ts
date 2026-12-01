import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dailyHook } from './dailyHook.ts';

test('daily hook: unsolved today carries the streak it keeps alive', () => {
  assert.deepEqual(dailyHook('unopened', 4, 1000, 0, 0), { done: false, keep: 4 });
  assert.deepEqual(dailyHook('open', 0, 1000, 0, 0), { done: false, keep: 0 });
});

test('daily hook: settled today counts down to tomorrow from when it was fetched, never below zero', () => {
  assert.deepEqual(dailyHook('solved', 5, 60 * 60_000, 1_000, 1_000 + 15 * 60_000), { done: true, msLeft: 45 * 60_000, streak: 5 });
  assert.deepEqual(dailyHook('failed', 0, 60_000, 0, 10 * 60_000), { done: true, msLeft: 0, streak: 0 });
});
