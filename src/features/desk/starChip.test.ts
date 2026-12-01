import { test } from 'node:test';
import assert from 'node:assert/strict';
import { starChipParts } from './starChip.ts';

const en: Record<string, string> = {
  'w15.star.today': 'Today', 'w15.star.day': 'Day {d}', 'w15.star.work': 'Work time',
  'time.min': '{m} min', 'time.h': '{h} h', 'time.hm': '{h} h {m} min',
};
const tr: Record<string, string> = { ...en, 'w15.star.today': 'Bugün', 'w15.star.day': '{d}. gün' };
const tOf = (tb: Record<string, string>) => (key: string, vars?: Record<string, string | number>) =>
  (tb[key] ?? key).replace(/\{(\w+)\}/g, (_m, k: string) => String(vars?.[k] ?? ''));
const star = (o: { day?: number; label?: string; work?: number; state?: 'open' | 'lost' | 'won' } = {}) => ({
  minutesLeftNeeded: 120, share: 0.25, by: { day: o.day ?? 2, minute: 240, label: o.label ?? '13:00' },
  ...(o.work !== undefined ? { work: o.work } : {}), state: o.state ?? 'open',
}) as never;

test('a later day is spelled out, not "G2" / "D2"', () => {
  assert.deepEqual(starChipParts(tOf(en), star(), 1), { caption: 'Day 2', main: '★ 13:00' });
  assert.deepEqual(starChipParts(tOf(tr), star(), 1), { caption: '2. gün', main: '★ 13:00' });
});

test('today says today', () => {
  assert.deepEqual(starChipParts(tOf(tr), star({ day: 1, label: '15:30' }), 1), { caption: 'Bugün', main: '★ 15:30' });
});

test('co-op work time and the settled states', () => {
  assert.deepEqual(starChipParts(tOf(en), star({ work: 150 }), 1), { caption: 'Work time', main: '★ 2 h 30 min' });
  assert.deepEqual(starChipParts(tOf(en), star({ state: 'won' }), 1), { main: '★ ✓' });
  assert.deepEqual(starChipParts(tOf(en), star({ state: 'lost' }), 1), { main: '☆ —' });
});
