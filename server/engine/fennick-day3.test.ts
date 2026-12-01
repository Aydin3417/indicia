// Wave 13 (W13-F): Ash and Glaze's last day carries real work. The night's timeline sends a warrant application to the
// duty judge; the signed warrant arrives with the Sunday-night call, so Dahl's desk, lease files and house are Monday's
// work — the motive (d-motive) is filed on day 3, and Dahl sees his own sale agreement before he leaves at 11:00.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fennick } from '../cases/fennick.ts';
import type { PathStep } from './types.ts';
import * as A from './v2/actions.ts';
import { budgetChecks, runPath } from './v2/validate.ts';

function upTo(stop: (s: PathStep) => boolean) {
  const steps = fennick.v2!.idealPath;
  const i = steps.findIndex(stop);
  const r = runPath(fennick, steps.slice(0, i < 0 ? steps.length : i));
  assert.deepEqual(r.failures, []);
  let now = 70_000;
  const ctx = (): A.Ctx => ({ def: fennick, st: r.st, now: now++, locale: 'en' });
  return { st: r.st, s: r.st.v2!, ctx };
}

const timeline = (x: PathStep) => x.do === 'deduce' && x.deduction === 'd-timeline';

test('the ideal path spends real time on day 3, and the motive is confirmed there', () => {
  const b = budgetChecks(fennick);
  assert.deepEqual(b.emptyDays, []);
  assert.ok(b.perDay[2] >= 60, JSON.stringify(b.perDay));
  const r = runPath(fennick, fennick.v2!.idealPath);
  assert.deepEqual(r.failures, []);
  assert.equal(r.st.v2!.deductions['d-motive']?.day, 3);
  assert.equal(r.st.v2!.deductions['d-timeline']?.day, 2);
  assert.deepEqual(r.st.v2!.finale?.stars, { truth: true, proof: true, clock: true });
});

test('a Sunday timeline files the application; the desk opens only with the signed warrant on Monday morning', () => {
  const { st, s, ctx } = upTo((x) => x.do === 'endDay' && st0Day(x) === 2);
  assert.equal(s.day, 2);
  assert.ok(s.deductions['d-timeline']?.confirmed);
  assert.ok('ev-warrantreq' in st.evidence, 'the application is in the file');
  assert.ok(!('ev-warrant' in st.evidence), 'not signed yet');
  assert.equal(s.location, 'loc-office');
  assert.throws(() => A.inspect(ctx(), 'z-ho-desk'));
  A.endDay(ctx());
  assert.equal(s.day, 3);
  assert.equal(s.reports.at(-1)?.night?.id, 'n2-warrant');
  assert.ok('ev-warrant' in st.evidence, 'the judge signed overnight');
  A.nightChoice(ctx(), 'fk-seal');
  assert.equal(A.inspect(ctx(), 'z-ho-desk').ok, true);
});

test('a timeline filed on Monday still gets its warrant — from the lab line, four hours later', () => {
  const { st, s, ctx } = upTo(timeline);
  assert.equal(s.day, 2);
  A.endDay(ctx());
  // no timeline yet: the plain prosecutor's call, no warrant
  assert.equal(s.reports.at(-1)?.night?.id, 'n-day2');
  assert.ok(!('ev-warrant' in st.evidence));
  A.nightChoice(ctx(), 'fk-seal');
  const step = fennick.v2!.idealPath.find(timeline)!;
  assert.equal(A.deduce(ctx(), 'd-timeline', { order: step.do === 'deduce' ? step.order : undefined, outlier: step.do === 'deduce' ? step.outlier : undefined }).outcome, 'confirmed');
  assert.throws(() => A.inspect(ctx(), 'z-ho-desk'));
  A.labSubmit(ctx(), 'a-warrant');
  const job = s.lab.find((j) => j.analysisId === 'a-warrant')!;
  assert.equal(job.readyAt - job.submittedAt, 240);
  A.wait(ctx(), { until: 'lab' });
  // the heater (fk-seal) is due at noon too; collect until the warrant is in
  while (!('ev-warrant' in st.evidence)) { A.labCollect(ctx()); if (!('ev-warrant' in st.evidence)) A.wait(ctx(), { until: 'lab' }); }
  assert.equal(A.inspect(ctx(), 'z-ho-desk').ok, true);
});

/** the day an ideal-path step falls on (counts the endDay steps before it) */
function st0Day(step: PathStep): number {
  const path = fennick.v2!.idealPath;
  return path.slice(0, path.indexOf(step)).filter((x) => x.do === 'endDay').length + 1;
}
