import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiFailure } from './retry';
import { joinRefusal } from './joinRefusal';
import { en } from '../i18n/en';
import { tr } from '../i18n/tr';

// W31 (RC1-15): a free player opening a Plus room's invite got the server's English line on a Turkish screen and no
// way to the paywall
test('a Plus-only room sends the player to the paywall, in their language', () => {
  const r = joinRefusal(new ApiFailure('This case requires Detective Plus.', 'locked', 403, 'plus'));
  assert.deepEqual(r, { key: 'join.plus', paywall: true });
  assert.ok((en as Record<string, string>)['join.plus'] && (tr as Record<string, string>)['join.plus']);
});

test('every refusal has an EN and a TR line; unknown failures fall through', () => {
  const cases: [ApiFailure, string][] = [
    [new ApiFailure('No open room with that code.', 'not_found', 404), 'join.notFound'],
    [new ApiFailure('locked', 'locked', 403, 'locked'), 'join.roomLocked'],
    [new ApiFailure('full', 'conflict', 409, 'full'), 'join.full'],
    [new ApiFailure('closed', 'conflict', 409, 'not_open'), 'join.closed'],
    [new ApiFailure('edition', 'conflict', 409, 'edition'), 'join.edition'],
  ];
  for (const [e, key] of cases) {
    const r = joinRefusal(e);
    assert.equal(r?.key, key);
    assert.equal(r?.paywall, false);
    assert.ok((en as Record<string, string>)[key] && (tr as Record<string, string>)[key], key);
  }
  assert.equal(joinRefusal(new ApiFailure('offline', 'network', 0)), null);
  assert.equal(joinRefusal(new Error('x')), null);
});
