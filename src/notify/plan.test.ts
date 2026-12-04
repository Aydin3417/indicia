import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  REMINDER_ID, REMINDER_ROUTE, applyReminderPlan, nextReminderAt, planReminder, reminderCopy,
  type OffsetAt, type ReminderContent, type ReminderScheduler,
} from './plan.ts';

const at = (iso: string) => Date.parse(iso);
const H = 3_600_000;
const DAY = 24 * H;
const fixed = (minutes: number): OffsetAt => () => minutes;
/** ms to the next Istanbul midnight (UTC+3, no DST) — what the server sends as msToNext */
const msToNextIstanbul = (now: number) => DAY - ((now + 3 * H) % DAY);
const istanbulDay = (t: number) => new Date(t + 3 * H).toISOString().slice(0, 10);
const localHM = (t: number, off: number) => new Date(t + off * 60_000).toISOString().slice(11, 16);

test('Istanbul device: solved in the evening → 09:00 the next morning', () => {
  const now = at('2026-12-01T17:00:00Z'); // 20:00 in Istanbul
  assert.equal(nextReminderAt(now, msToNextIstanbul(now), fixed(180)), at('2026-12-02T06:00:00Z'));
});

test('Istanbul device: solved just after midnight → not this morning (same case), the morning after', () => {
  const now = at('2026-12-01T21:30:00Z'); // 00:30 on 2 Dec in Istanbul; today's case is the 2 Dec one
  const r = nextReminderAt(now, msToNextIstanbul(now), fixed(180));
  assert.equal(r, at('2026-12-03T06:00:00Z'));
  assert.equal(istanbulDay(r), '2026-12-03');
});

test('New York device: the new Istanbul day starts at 16:00 local → 09:00 local the next morning', () => {
  const now = at('2026-12-01T15:00:00Z'); // 10:00 New York, 18:00 Istanbul
  const r = nextReminderAt(now, msToNextIstanbul(now), fixed(-300));
  assert.equal(r, at('2026-12-02T14:00:00Z'));
  assert.equal(localHM(r, -300), '09:00');
  assert.equal(istanbulDay(r), '2026-12-02');
});

test('New York device: solving after 16:00 local is already tomorrow\'s case → reminder skips a local day', () => {
  const now = at('2026-12-01T22:00:00Z'); // 17:00 New York, 01:00 on 2 Dec in Istanbul
  const r = nextReminderAt(now, msToNextIstanbul(now), fixed(-300));
  assert.equal(r, at('2026-12-03T14:00:00Z'));
  assert.equal(istanbulDay(r), '2026-12-03');
});

test('Far-east device: never before the new Istanbul day has started', () => {
  // Tokyo (+9): Istanbul midnight is 06:00 local, so 09:00 the same local morning is fine
  const tokyoNow = at('2026-12-01T20:00:00Z'); // 05:00 Tokyo, 23:00 Istanbul
  assert.equal(nextReminderAt(tokyoNow, msToNextIstanbul(tokyoNow), fixed(540)), at('2026-12-02T00:00:00Z'));
  // Kiribati (+14): Istanbul midnight is 11:00 local, so 09:00 that morning is too early → the morning after
  const kiriNow = at('2026-12-01T20:00:00Z'); // 10:00 local, 23:00 Istanbul
  const r = nextReminderAt(kiriNow, msToNextIstanbul(kiriNow), fixed(840));
  assert.ok(r >= kiriNow + msToNextIstanbul(kiriNow));
  assert.equal(localHM(r, 840), '09:00');
  assert.equal(istanbulDay(r), '2026-12-02');
});

test('every offset, every hour: 09:00 local, inside the next Istanbul day, never earlier', () => {
  for (let off = -12 * 60; off <= 14 * 60; off += 30) {
    for (let h = 0; h < 48; h++) {
      const now = at('2026-12-01T00:00:00Z') + h * H + 17 * 60_000;
      const ms = msToNextIstanbul(now);
      const r = nextReminderAt(now, ms, fixed(off));
      const dayStarts = now + ms;
      assert.ok(r > now, `after now (off ${off}, h ${h})`);
      assert.ok(r >= dayStarts && r < dayStarts + DAY, `inside the next day (off ${off}, h ${h})`);
      assert.equal(localHM(r, off), '09:00', `09:00 local (off ${off}, h ${h})`);
      assert.equal(istanbulDay(r), istanbulDay(dayStarts), `same Istanbul day (off ${off}, h ${h})`);
    }
  }
});

test('a DST change overnight still lands on 09:00 local', () => {
  // New York, spring forward on 8 Mar 2026 at 02:00 EST (07:00Z)
  const change = at('2026-03-08T07:00:00Z');
  const ny: OffsetAt = (t) => (t < change ? -300 : -240);
  const now = at('2026-03-07T15:00:00Z'); // 10:00 EST
  assert.equal(nextReminderAt(now, msToNextIstanbul(now), ny), at('2026-03-08T13:00:00Z')); // 09:00 EDT
});

test('a bad msToNext never gives a moment in the past', () => {
  const now = at('2026-12-01T12:00:00Z');
  for (const ms of [0, -5, Number.NaN, Number.POSITIVE_INFINITY]) {
    const r = nextReminderAt(now, ms, fixed(180));
    assert.ok(r > now);
    assert.equal(localHM(r, 180), '09:00');
  }
});

test('plan: closed → schedule the next number with the streak as the server has it', () => {
  const now = at('2026-12-01T17:00:00Z');
  const base = { number: 41, msToNext: msToNextIstanbul(now), streak: 5 };
  assert.deepEqual(planReminder({ ...base, status: 'solved' }, true, now, fixed(180)), { kind: 'schedule', at: at('2026-12-02T06:00:00Z'), number: 42, streak: 5 });
  const failed = planReminder({ ...base, status: 'failed', streak: 0 }, true, now, fixed(180));
  assert.equal(failed.kind === 'schedule' && failed.streak, 0);
  // W25-D: a failed day a day off covered keeps the streak, and the note says so
  const covered = planReminder({ ...base, status: 'failed', streak: 5 }, true, now, fixed(180));
  assert.equal(covered.kind === 'schedule' && covered.streak, 5);
  // W25-D: the next case's title rides along when the view has it
  const titled = planReminder({ ...base, status: 'solved', nextTitle: 'The green vest' }, true, now, fixed(180));
  assert.equal(titled.kind === 'schedule' && titled.title, 'The green vest');
});

test('plan: off = cancel, in progress = cancel, unopened = tomorrow without a streak (W29-F)', () => {
  const now = at('2026-12-01T17:00:00Z');
  const base = { number: 41, msToNext: msToNextIstanbul(now), streak: 2 };
  assert.deepEqual(planReminder({ ...base, status: 'solved' }, false, now), { kind: 'cancel' });
  assert.deepEqual(planReminder({ ...base, status: 'open' }, true, now), { kind: 'cancel' });
  assert.deepEqual(planReminder({ ...base, status: 'proving' }, true, now), { kind: 'cancel' });
  assert.deepEqual(planReminder({ ...base, status: 'unopened' }, true, now, fixed(180)), { kind: 'schedule', at: at('2026-12-02T06:00:00Z'), number: 42, streak: 0 });
});

/** a scheduler that remembers what is pending, like the OS */
function fakeScheduler() {
  const pending = new Map<string, { at: number; content: ReminderContent }>();
  const calls: string[] = [];
  const s: ReminderScheduler = {
    cancel: async (id) => { calls.push(`cancel ${id}`); pending.delete(id); },
    schedule: async (id, when, content) => { calls.push(`schedule ${id}`); pending.set(id, { at: when, content }); },
  };
  return { s, pending, calls };
}
const content = (n: number, streak: number, title?: string) => ({ title: 'Morning', body: `#${n}${title ? ` ${title}` : ''}${streak ? ` · ${streak}` : ''}` });

test('apply: cancel-then-schedule, idempotent, at most one pending', async () => {
  const now = at('2026-12-01T17:00:00Z');
  const plan = planReminder({ number: 41, msToNext: msToNextIstanbul(now), status: 'solved', streak: 5, nextTitle: 'Ice' }, true, now, fixed(180));
  const f = fakeScheduler();
  await applyReminderPlan(f.s, plan, content);
  await applyReminderPlan(f.s, plan, content);
  await applyReminderPlan(f.s, plan, content);
  assert.equal(f.pending.size, 1);
  assert.deepEqual(f.calls.slice(0, 2), [`cancel ${REMINDER_ID}`, `schedule ${REMINDER_ID}`]);
  const p = f.pending.get(REMINDER_ID)!;
  assert.equal(p.at, at('2026-12-02T06:00:00Z'));
  assert.equal(p.content.body, '#42 Ice · 5');
  assert.deepEqual(p.content.data, { url: REMINDER_ROUTE, kind: 'cold_case', number: 42 });
});

test('apply: off cancels the pending one; unopened replaces it with one for tomorrow', async () => {
  const now = at('2026-12-01T17:00:00Z');
  const input = { number: 41, msToNext: msToNextIstanbul(now), status: 'solved' as const, streak: 1 };
  const f = fakeScheduler();
  await applyReminderPlan(f.s, planReminder(input, true, now), content);
  assert.equal(f.pending.size, 1);
  await applyReminderPlan(f.s, planReminder({ ...input, status: 'unopened' }, true, now), content);
  assert.equal(f.pending.size, 1, 'unopened: still exactly one');
  assert.equal(f.pending.get(REMINDER_ID)!.content.body, '#42', 'no streak promised for a day not yet played');
  // keep (no longer produced by the plan) still touches nothing
  await applyReminderPlan(f.s, { kind: 'keep' }, content);
  assert.equal(f.pending.size, 1);
  await applyReminderPlan(f.s, planReminder(input, false, now), content);
  assert.equal(f.pending.size, 0, 'off cancels');
});

test('W29-F: the note names the file and the day the streak would make', () => {
  assert.deepEqual(reminderCopy(0, 'Cash only'), { title: 'daily.notify.title', body: 'daily.notify.titled', vars: { title: 'Cash only', streak: 0, next: 1 } });
  assert.equal(reminderCopy(5, 'Cash only').body, 'daily.notify.titledStreak');
  assert.equal(reminderCopy(5, 'Cash only').vars.next, 6);
  assert.equal(reminderCopy(0).body, 'daily.notify.plain');
  assert.equal(reminderCopy(2).body, 'daily.notify.streak');
});
