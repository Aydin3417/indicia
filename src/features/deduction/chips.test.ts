import { test } from 'node:test';
import assert from 'node:assert/strict';
import { flowUnits, tokenize } from './chips.ts';

const blanks = (...ids: string[]) => ids.map((id) => ({ id, type: 'person' })) as never;

test('punctuation right after a blank is glued to it ("çekti." not "çekti .")', () => {
  const u = flowUnits(tokenize('Kapıyı {who} çekti {how}.', blanks('who', 'how')));
  assert.deepEqual(u, [
    { kind: 'word', text: 'Kapıyı' },
    { kind: 'blank', id: 'who' },
    { kind: 'word', text: 'çekti' },
    { kind: 'blank', id: 'how', after: '.' },
  ]);
});

test('glued text on both sides, and a blank at the very start', () => {
  const u = flowUnits(tokenize('{a}, then ({b}) at {c}?', blanks('a', 'b', 'c')));
  assert.deepEqual(u, [
    { kind: 'blank', id: 'a', after: ',' },
    { kind: 'word', text: 'then' },
    { kind: 'blank', id: 'b', before: '(', after: ')' },
    { kind: 'word', text: 'at' },
    { kind: 'blank', id: 'c', after: '?' },
  ]);
});

test('spaced punctuation stays a word of its own; unknown braces stay text', () => {
  const u = flowUnits(tokenize('{a} — {x} said', blanks('a')));
  assert.deepEqual(u, [
    { kind: 'blank', id: 'a' },
    { kind: 'word', text: '—' },
    { kind: 'word', text: '{x}' },
    { kind: 'word', text: 'said' },
  ]);
});
