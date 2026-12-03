// Wave 11 (stream D): the daily cold case — calendar, judging, streaks, share line, validator, no-leak projection.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COLD_EPOCH, caseIndex, coldDay, coldNumber, isDayKey, msToNextDay, shiftDay } from './calendar.ts';
import { COLD_CASES } from './cases/index.ts';
import { DAYS_OFF_EVERY, DAYS_OFF_MAX, DAYS_OFF_START, JudgeError, MAX_ATTEMPTS, applyPick, applyProof, isClosed, newPlay, shareText, streakOf, streakWalk } from './judge.ts';
import { validateColdCase, validateColdCases } from './validate.ts';
import { caseView, playView, tomorrowView, weekView } from './view.ts';
import type { DailyPlay } from '../store/store.ts';
import type { ColdCase } from './types.ts';

const clone = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
const at = (iso: string) => Date.parse(iso);

// ───────────────────────────── calendar

test('the cold-case day is the Istanbul calendar day, whatever the server’s own time zone', () => {
  const before = process.env.TZ;
  const instants = ['2026-12-01T20:59:59.999Z', '2026-12-01T21:00:00.000Z', '2026-12-31T22:30:00Z', '2027-03-28T00:30:00Z', '2027-10-31T23:59:00Z'];
  const expected = ['2026-12-01', '2026-12-02', '2027-01-01', '2027-03-28', '2027-11-01'];
  try {
    for (const tz of ['UTC', 'America/Los_Angeles', 'Pacific/Kiritimati', 'Europe/Istanbul', 'Asia/Tokyo']) {
      process.env.TZ = tz;
      assert.deepEqual(instants.map((i) => coldDay(at(i))), expected, `server in ${tz}`);
    }
  } finally {
    if (before === undefined) delete process.env.TZ;
    else process.env.TZ = before;
  }
});

test('case numbers start at 1 on the epoch, never go below 1, and rotate in authored order', () => {
  assert.equal(coldNumber(COLD_EPOCH), 1);
  assert.equal(coldNumber(shiftDay(COLD_EPOCH, 40)), 41);
  assert.equal(coldNumber(shiftDay(COLD_EPOCH, -10)), 1, 'pre-launch days show #1');
  assert.equal(coldNumber('2027-03-01', '2027-02-27'), 3, 'month ends are counted as calendar days');
  const n = COLD_CASES.length;
  assert.equal(caseIndex(1, n), 0);
  assert.equal(caseIndex(n, n), n - 1);
  assert.equal(caseIndex(n + 1, n), 0, 'wraps to the first case');
  assert.equal(shiftDay('2028-03-01', -1), '2028-02-29');
  assert.ok(isDayKey('2026-12-01') && !isDayKey('2026-02-30') && !isDayKey('26-12-01'));
});

test('the next cold case opens at Istanbul midnight', () => {
  assert.equal(msToNextDay(at('2026-12-01T20:59:59.000Z')), 1000);
  assert.equal(msToNextDay(at('2026-12-01T21:00:00.000Z')), 86_400_000);
  assert.equal(msToNextDay(at('2026-12-01T09:00:00.000Z')), 12 * 3_600_000, 'noon in Istanbul');
});

// ───────────────────────────── judging

const withProof = COLD_CASES.find((c) => c.proof)!;
const wrongIds = (c: ColdCase) => [...c.document.lines, ...c.records].map((x) => x.id).filter((id) => id !== c.answer);

test('three wrong picks close the case as failed; a repeated or unknown pick costs nothing', () => {
  const c = COLD_CASES[0];
  const p = newPlay('u', '2026-12-01', 1, c.id, 0);
  const [w1, w2, w3] = wrongIds(c);
  assert.equal(applyPick(p, c, w1, 10), 'wrong');
  assert.throws(() => applyPick(p, c, w1, 11), (e) => e instanceof JudgeError && e.why === 'already');
  assert.throws(() => applyPick(p, c, 'd99', 11), (e) => e instanceof JudgeError && e.why === 'unknown');
  assert.equal(p.picks.length, 1, 'refused picks are not recorded');
  assert.equal(applyPick(p, c, w2, 20), 'wrong');
  assert.equal(applyPick(p, c, w3, 30), 'failed');
  assert.equal(MAX_ATTEMPTS, 3);
  assert.ok(p.failed && !p.solved && p.endedAt === 30 && isClosed(p, c));
  assert.throws(() => applyPick(p, c, c.answer, 40), (e) => e instanceof JudgeError && e.why === 'already');
});

test('the right pick, then the second step closes the case', () => {
  const c = withProof;
  const p = newPlay('u', '2026-12-01', 1, c.id, 0);
  assert.throws(() => applyProof(p, c, c.proof!.answer, 1), (e) => e instanceof JudgeError && e.why === 'order');
  assert.equal(applyPick(p, c, wrongIds(c)[0], 5), 'wrong');
  assert.equal(applyPick(p, c, c.answer, 60_000), 'right');
  assert.ok(p.solved && !isClosed(p, c), 'waiting for the second step');
  assert.equal(applyProof(p, c, c.proof!.answer, 120_000), 'proved');
  assert.ok(isClosed(p, c));
  assert.throws(() => applyProof(p, c, 'b', 130_000), (e) => e instanceof JudgeError && e.why === 'already');
  const q = newPlay('u', '2026-12-01', 1, c.id, 0);
  applyPick(q, c, c.answer, 1000);
  const wrongOption = c.proof!.options.find((o) => o.id !== c.proof!.answer)!.id;
  assert.equal(applyProof(q, c, wrongOption, 2000), 'disproved');
  assert.ok(isClosed(q, c) && q.solved, 'a wrong second step still counts as solved');
});

// ───────────────────────────── streaks

const play = (day: string, how: 'solved' | 'failed' | 'open'): DailyPlay => ({
  userId: 'u', day, number: 1, caseId: 'cc-x', picks: ['d1'], solved: how === 'solved', failed: how === 'failed', startedAt: 0,
});

test('streak: consecutive solved days; today still open never breaks it', () => {
  const t = '2026-12-10';
  const d = (n: number) => shiftDay(t, -n);
  assert.deepEqual(streakOf([], t), { current: 0, best: 0, solvedTotal: 0, played: 0, daysOff: 0, daysOffMax: DAYS_OFF_MAX, nextDayOffIn: DAYS_OFF_EVERY, covered: [] });
  // solved today and the two days before
  assert.equal(streakOf([play(t, 'solved'), play(d(1), 'solved'), play(d(2), 'solved')], t).current, 3);
  // today not played yet: the run up to yesterday still stands
  assert.equal(streakOf([play(d(1), 'solved'), play(d(2), 'solved')], t).current, 2);
  assert.equal(streakOf([play(t, 'open'), play(d(1), 'solved')], t).current, 1, 'today in progress');
  // a missed yesterday after a single solve: the starting day off covers it
  const once = streakOf([play(d(2), 'solved')], t);
  assert.equal(once.current, 1);
  assert.deepEqual(once.covered, [d(1)]);
  assert.equal(once.daysOff, 0);
});

test('streak (W25-D): a day off covers one missed or failed day; with none left the streak resets', () => {
  const t = '2026-12-10';
  const d = (n: number) => shiftDay(t, -n);
  // one missed day inside a run: covered by the starting day off, the run carries over (the covered day adds nothing)
  const gap = streakOf([play(t, 'solved'), play(d(2), 'solved'), play(d(3), 'solved'), play(d(4), 'solved')], t);
  assert.equal(gap.current, 4);
  assert.deepEqual(gap.covered, [d(1)]);
  assert.equal(gap.daysOff, 0);
  // two missed days with one day off: the second resets it
  const two = streakOf([play(t, 'solved'), play(d(3), 'solved'), play(d(4), 'solved')], t);
  assert.equal(two.current, 1);
  assert.equal(two.best, 2, 'the best run is remembered');
  // failing today spends the day off; the streak stands
  const failed = streakOf([play(t, 'failed'), play(d(1), 'solved'), play(d(2), 'solved')], t);
  assert.equal(failed.current, 2);
  assert.deepEqual(failed.covered, [t]);
  assert.equal(failed.played, 3);
  assert.equal(failed.solvedTotal, 2);
  // failing with an empty bank resets at once
  const bare = streakOf([play(t, 'failed'), play(d(1), 'failed'), play(d(2), 'solved'), play(d(3), 'solved')], t);
  assert.equal(bare.current, 0);
  assert.equal(bare.best, 2);
  // nothing to protect: a missed day before any solve spends nothing
  const fresh = streakOf([play(t, 'solved'), play(d(3), 'failed')], t);
  assert.equal(fresh.current, 1);
  assert.equal(fresh.daysOff, DAYS_OFF_START);
});

test('streak (W25-D): days off are earned every few solved days, up to the cap', () => {
  const t = '2026-12-30';
  const run = (n: number, from = 0) => Array.from({ length: n }, (_, i) => play(shiftDay(t, -(from + i)), 'solved'));
  const s5 = streakOf(run(DAYS_OFF_EVERY), t);
  assert.equal(s5.daysOff, DAYS_OFF_START + 1);
  assert.equal(s5.earnedOn, t, 'the fifth solve earned it today');
  const s4 = streakOf(run(DAYS_OFF_EVERY - 1), t);
  assert.equal(s4.daysOff, DAYS_OFF_START);
  assert.equal(s4.earnedOn, undefined);
  assert.equal(s4.nextDayOffIn, 1);
  const s20 = streakOf(run(20), t);
  assert.equal(s20.daysOff, DAYS_OFF_MAX, 'never more than the cap');
  assert.equal(s20.nextDayOffIn, 0);
  // the bank is spent day by day over a long absence, then the run resets
  const away = streakOf(run(10, 6), t);
  assert.equal(away.current, 0);
  assert.equal(away.best, 10);
  assert.equal(away.covered.length, DAYS_OFF_MAX);
  // reached[] marks the first day the running streak hit each length (career commendations)
  const w = streakWalk(run(3), t);
  assert.deepEqual(w.reached, [shiftDay(t, -2), shiftDay(t, -1), t]);
});

test('streak: one row per day — the same day listed twice never counts twice', () => {
  const t = '2026-12-10';
  const s = streakOf([play(t, 'solved'), play(t, 'solved'), play(shiftDay(t, -1), 'solved')], t);
  assert.equal(s.current, 2);
  assert.equal(s.solvedTotal, 2);
});

// ───────────────────────────── share line

test('the share line is spoiler-free: number, trail, minutes, streak', () => {
  const c = withProof;
  const p = newPlay('u', '2027-01-10', 41, c.id, 0);
  applyPick(p, c, wrongIds(c)[0], 10_000);
  applyPick(p, c, wrongIds(c)[1], 20_000);
  applyPick(p, c, c.answer, 100_000);
  applyProof(p, c, c.proof!.answer, 125_000);
  assert.equal(shareText(p, c, 5, 'tr'), 'Indicia #41 🔎🔎🟩⭐ · 2 dk · 🔥5');
  assert.equal(shareText(p, c, 5, 'en'), 'Indicia #41 🔎🔎🟩⭐ · 2 min · 🔥5');
  const f = newPlay('u', '2027-01-10', 41, c.id, 0);
  for (const id of wrongIds(c).slice(0, 3)) applyPick(f, c, id, 240_000);
  assert.equal(shareText(f, c, 0, 'en'), 'Indicia #41 🔎🔎🔎🟥 · 4 min');
  for (const line of [shareText(p, c, 5, 'en'), shareText(f, c, 0, 'tr')]) {
    assert.ok(!line.includes(c.answer) && !line.includes(c.suspect.name), 'no ids, no names');
  }
});

// ───────────────────────────── validator

test('every authored cold case passes the validator (14+ cases, EN and TR)', () => {
  const r = validateColdCases(COLD_CASES);
  assert.deepEqual(r.errors, []);
  assert.ok(COLD_CASES.length >= 14);
  assert.equal(new Set(COLD_CASES.map((c) => c.trick)).size >= 10, true, 'a variety of contradiction types');
});

test('the calendar keeps its variety: no trick more than three times, no trick or answer id two days running', () => {
  const r = validateColdCases(COLD_CASES);
  const variety = r.warnings.filter((w) => /used \d+ times|same trick as the day before|same answer id as the day before/.test(w));
  assert.deepEqual(variety, []);
  const twice = [...COLD_CASES.slice(1), COLD_CASES[0]].map((c, i) => [COLD_CASES[i].trick, c.trick]);
  assert.ok(twice.every(([a, b]) => a !== b), 'wrapping from the last case to #1 also changes the trick');
});

test('the validator catches a missing answer, a missing Turkish line, changed figures and telling ids', () => {
  const bad = clone(COLD_CASES[0]);
  bad.answer = 'r9';
  bad.records[0].text.tr = '';
  bad.document.lines[2].text.tr = bad.document.lines[2].text.tr.replace('18:00', '19:00');
  bad.document.lines[3].id = 'd-the-closed-day';
  bad.suspect.claim.tr = 'Müfettiş Bey, ben yapmadım.';
  const errors = validateColdCase(bad).errors.join('\n');
  assert.match(errors, /answer "r9"/);
  assert.match(errors, /both English and Turkish/);
  assert.match(errors, /figures differ/);
  assert.match(errors, /neutral ids/);
  assert.match(errors, /Turkish lint "Müfettiş"/);
});

// ───────────────────────────── projection

test('before the right pick the view carries no answer, no explanation and no second-step options', () => {
  for (const c of COLD_CASES) {
    const streak = { current: 0, best: 0, solvedTotal: 0, played: 0, daysOff: 1, daysOffMax: 2, nextDayOffIn: 5, covered: [] };
    const p = newPlay('u', '2026-12-01', 1, c.id, 0);
    applyPick(p, c, wrongIds(c)[0], 1);
    for (const locale of ['en', 'tr'] as const) {
      const json = JSON.stringify({ case: caseView(c, locale), unopened: playView(null, c, streak, locale), open: playView(p, c, streak, locale) });
      assert.ok(!json.includes(c.explanation[locale]), `${c.id}: explanation leaked`);
      assert.ok(!/answerId|"correct"|"explanation"|"share"/.test(json), `${c.id}: answer fields present`);
      for (const o of c.proof?.options ?? []) assert.ok(!json.includes(o.text[locale]), `${c.id}: proof option leaked`);
      assert.ok(!json.includes('"trick"') && !json.includes(c.id), `${c.id}: authoring fields leaked`);
    }
  }
});

test('after the right pick the second step appears; the explanation only once the case is closed', () => {
  const c = withProof;
  const streak = { current: 1, best: 1, solvedTotal: 1, played: 1, daysOff: 1, daysOffMax: 2, nextDayOffIn: 4, covered: [] };
  const p = newPlay('u', '2026-12-01', 1, c.id, 0);
  applyPick(p, c, c.answer, 1);
  const proving = playView(p, c, streak, 'tr');
  assert.equal(proving.status, 'proving');
  assert.equal(proving.answerId, c.answer);
  assert.equal(proving.proof?.options.length, c.proof!.options.length);
  assert.equal(proving.proof?.correct, undefined);
  assert.equal(proving.explanation, undefined);
  applyProof(p, c, c.proof!.answer, 2);
  const done = playView(p, c, streak, 'tr');
  assert.equal(done.status, 'solved');
  assert.equal(done.proof?.correct, c.proof!.answer);
  assert.equal(done.explanation, c.explanation.tr);
  assert.match(done.share!, /^Indicia #1 🟩⭐ · 1 dk · 🔥1$/);
});

test('W25-D: tomorrow’s file carries its title and paper only; the week strip marks covered days and days before the first case', () => {
  for (const c of COLD_CASES) {
    const v = tomorrowView(7, c, 'tr');
    assert.deepEqual(Object.keys(v).sort(), ['kindLabel', 'number', 'title']);
    assert.equal(v.title, c.title.tr);
  }
  const t = '2026-12-10';
  const plays = [play(shiftDay(t, -4), 'solved'), play(shiftDay(t, -2), 'failed'), play(t, 'open')];
  const week = weekView(plays, t, [shiftDay(t, -3), shiftDay(t, -2)], () => 0);
  assert.deepEqual(week.map((w) => w.status), ['before', 'before', 'solved', 'missed', 'failed', 'missed', 'open']);
  assert.deepEqual(week.map((w) => !!w.covered), [false, false, false, true, true, false, false]);
});
