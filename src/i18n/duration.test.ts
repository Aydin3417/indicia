import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fmtCountdown, fmtMinutes, fmtMinutesCompact } from './duration.ts';

const tables: Record<'en' | 'tr', Record<string, string>> = {
  en: { 'time.min': '{m} min', 'time.h': '{h} h', 'time.hm': '{h} h {m} min' },
  tr: { 'time.min': '{m} dk', 'time.h': '{h} sa', 'time.hm': '{h} sa {m} dk' },
};
const tFor = (l: 'en' | 'tr') => (key: string, vars?: Record<string, string | number>) =>
  (tables[l][key] ?? key).replace(/\{(\w+)\}/g, (_m, k: string) => String(vars?.[k] ?? ''));

test('fmtMinutes: hours and minutes in words', () => {
  assert.equal(fmtMinutes(tFor('en'), 90), '1 h 30 min');
  assert.equal(fmtMinutes(tFor('en'), 45), '45 min');
  assert.equal(fmtMinutes(tFor('tr'), 120), '2 sa');
});

test('fmtCountdown: the cold-case countdown reads as a duration, not a clock time', () => {
  const ms = (14 * 60 + 49) * 60_000 + 10_000; // 14:49:10 rounds up
  assert.equal(fmtCountdown(tFor('en'), ms), '14 h 50 min');
  assert.equal(fmtCountdown(tFor('tr'), ms), '14 sa 50 dk');
});

test('fmtCountdown: never "0 min" while time is left', () => {
  assert.equal(fmtCountdown(tFor('en'), 5_000), '1 min');
  assert.equal(fmtCountdown(tFor('en'), 0), '0 min');
  assert.equal(fmtCountdown(tFor('en'), 3 * 3_600_000), '3 h');
});

test('fmtMinutesCompact: the desk strip keeps hours and minutes short enough not to be cut (RC1-05)', () => {
  assert.equal(fmtMinutesCompact(tFor('en'), 155), '2 h 35');
  assert.equal(fmtMinutesCompact(tFor('tr'), 125), '2 sa 05');
  assert.equal(fmtMinutesCompact(tFor('en'), 300), '5 h');
  assert.equal(fmtMinutesCompact(tFor('tr'), 40), '40 dk');
  for (const l of ['en', 'tr'] as const) for (let m = 0; m <= 16 * 60; m += 5) assert.ok(fmtMinutesCompact(tFor(l), m).length <= 7, `${l} ${m}`);
});
