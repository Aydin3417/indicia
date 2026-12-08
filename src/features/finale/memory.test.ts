// W41-C1: the finale remembers the interview; a miss is answered in character.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Composure, FinaleRoundView } from '../../../shared/api';
import { finaleFloor, missLineOf, onRecordOf } from './memory.ts';

const sus = (composure: Composure, broken: number) => ({
  composure,
  topics: [{ claims: Array.from({ length: broken + 1 }, (_, i) => ({ status: i < broken ? 'broken' : 'active' })) }],
}) as never;

const round = (extra: Record<string, unknown> = {}): FinaleRoundView => ({
  id: 'r1', kind: 'presence' as never, defence: 'I was home.', prompt: '', status: 'current', triesLeft: 1, suggested: [], ...extra,
});

test('the face starts where the interview left it, one short of breaking until the last round', () => {
  assert.equal(finaleFloor(undefined, false), 'composed');
  assert.equal(finaleFloor(sus('composed', 0), false), 'composed');
  assert.equal(finaleFloor(sus('composed', 1), false), 'uneasy');
  assert.equal(finaleFloor(sus('uneasy', 2), false), 'strained');
  assert.equal(finaleFloor(sus('breaking', 0), false), 'strained');
  assert.equal(finaleFloor(sus('breaking', 0), true), 'breaking');
});

test('a round on the record needs both the struck claim and the item that broke it', () => {
  assert.equal(onRecordOf(round()), null);
  assert.equal(onRecordOf(round({ onRecord: { claim: 'I was never here.' } })), null);
  assert.deepEqual(onRecordOf(round({ onRecord: { claimId: 'c1', claim: 'I was never here.', answer: 'd-in', itemLabel: 'The door log' } })), { claim: 'I was never here.', itemId: 'd-in', label: 'The door log' });
  assert.equal(onRecordOf(round({ onRecord: { claimId: 'c1', claim: 'I was never here.', answer: 'd-in', used: true } })), null);
});

test('a miss: the engine line wins, the defence repeated is not a reaction, else the pool by round and try', () => {
  const pool = ['a', 'b', 'c', 'd'];
  assert.equal(missLineOf(round(), 'I was home.', '(Smiles.) No.', pool, 1, 1), '(Smiles.) No.');
  assert.equal(missLineOf(round({ miss: 'Round line.' }), 'I was home.', 'I was home.', pool, 1, 1), 'Round line.');
  assert.equal(missLineOf(round({ missLine: 'Round miss.' }), 'I was home.', 'I was home.', pool, 1, 1), 'Round miss.');
  assert.equal(missLineOf(round(), 'I was home.', 'I was home.', pool, 1, 1, '(He smiles.) Event miss.'), '(He smiles.) Event miss.');
  const first = missLineOf(round(), 'I was home.', 'I was home.', pool, 2, 1);
  assert.ok(pool.includes(first));
  assert.notEqual(missLineOf(round(), 'I was home.', undefined, pool, 2, 0), first);
  assert.equal(missLineOf(null, 'counter', undefined, [], 1, 1), '');
});
