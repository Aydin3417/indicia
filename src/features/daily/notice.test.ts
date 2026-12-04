import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { DailyStreak, DailyWeekDay } from '../../../shared/api';
import { dailyNotice, dailyStake, weekStatusKey, weekdayShort } from './notice';

const today = '2026-12-10';
const streak = (o: Partial<DailyStreak> = {}): DailyStreak => ({ current: 3, best: 3, solvedTotal: 3, played: 3, daysOff: 0, daysOffMax: 2, nextDayOffIn: 5, covered: [], ...o });
const week = (spec: string): DailyWeekDay[] =>
  // one char a day, oldest first: s solved · f failed · m missed · c missed+covered · x failed+covered · b before · t today
  [...spec].map((ch, i) => {
    const day = `2026-12-${String(4 + i).padStart(2, '0')}`;
    const status = ({ s: 'solved', f: 'failed', m: 'missed', c: 'missed', x: 'failed', b: 'before', t: 'today', o: 'open' } as const)[ch as 's']!;
    return { day, number: i + 1, status, ...(ch === 'c' || ch === 'x' ? { covered: true } : {}) };
  });

test('notice: yesterday covered by a day off', () => {
  assert.deepEqual(dailyNotice({ day: today, streak: streak({ covered: ['2026-12-09'] }), week: week('bbsssct'), play: { status: 'unopened' } }), { key: 'daily.covered.yesterday' });
});

test('notice: several covered days since the last solve', () => {
  assert.deepEqual(dailyNotice({ day: today, streak: streak(), week: week('bbsscct'), play: { status: 'open' } }), { key: 'daily.covered.days', n: 2 });
  // a covered failed day two days ago, yesterday solved: nothing to say
  assert.equal(dailyNotice({ day: today, streak: streak(), week: week('bbssxst'), play: { status: 'unopened' } }), null);
});

test('notice: today failed and covered; today failed with nothing left says nothing', () => {
  assert.deepEqual(dailyNotice({ day: today, streak: streak({ covered: [today] }), week: week('bssssss'), play: { status: 'failed' } }), { key: 'daily.covered.today' });
  assert.equal(dailyNotice({ day: today, streak: streak({ current: 0 }), week: week('bssssss'), play: { status: 'failed' } }), null);
});

test('notice: a streak that ran out while away is said once, kindly; a fresh player hears nothing', () => {
  assert.deepEqual(dailyNotice({ day: today, streak: streak({ current: 0, best: 4 }), week: week('sscmmmt'), play: { status: 'unopened' } }), { key: 'daily.lost' });
  assert.equal(dailyNotice({ day: today, streak: streak({ current: 0, best: 0, played: 0 }), week: week('bbbbbbt'), play: { status: 'unopened' } }), null);
  assert.equal(dailyNotice({ day: today, streak: streak(), week: week('ssssss' + 's'), play: { status: 'solved' } }), null);
  assert.deepEqual(dailyNotice({ day: today, streak: streak({ earnedOn: today }), week: week('bbsssss'), play: { status: 'solved' } }), { key: 'daily.dayoff.earned' });
});

test('week strip: weekday initials by locale, spoken status keys', () => {
  assert.equal(weekdayShort('2026-12-07', 'en'), 'M'); // a Monday
  assert.equal(weekdayShort('2026-12-07', 'tr'), 'Pt');
  assert.equal(weekdayShort('2026-12-13', 'tr'), 'Pz');
  assert.equal(weekStatusKey({ day: today, number: 1, status: 'missed', covered: true }), 'daily.week.covered');
  assert.equal(weekStatusKey({ day: today, number: 1, status: 'today' }), 'daily.week.today');
});

test('W29-F: the stake of tomorrow — day one, the next number, a fresh start', () => {
  const v = (status: string, current: number, best: number) => ({ play: { status }, streak: { current, best } }) as never;
  assert.equal(dailyStake(v('open', 3, 3)), null);
  assert.equal(dailyStake(v('unopened', 3, 3)), null);
  assert.deepEqual(dailyStake(v('solved', 1, 1)), { key: 'daily.stake.first' });
  assert.deepEqual(dailyStake(v('solved', 4, 6)), { key: 'daily.stake.next', n: 5 });
  // a restart after a longer run is not "day one" of the game, just the next number
  assert.deepEqual(dailyStake(v('solved', 1, 6)), { key: 'daily.stake.next', n: 2 });
  // a failed day a day off covered keeps the run going
  assert.deepEqual(dailyStake(v('failed', 4, 4)), { key: 'daily.stake.next', n: 5 });
  assert.deepEqual(dailyStake(v('failed', 0, 4)), { key: 'daily.stake.fresh' });
  assert.deepEqual(dailyStake(v('failed', 0, 0)), { key: 'daily.stake.fresh' });
});
