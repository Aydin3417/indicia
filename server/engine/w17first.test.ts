// W17-F: a newcomer's first ten minutes (docs/handoff/W17-F.md) and the one English player title.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { firstWatch } from '../cases/first-watch.ts';
import { ALL_CASES } from '../cases/index.ts';
import { COLD_CASES } from '../cold/cases/index.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import * as A from './v2/actions.ts';
import { projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';

function upTo(def: CaseDefinition, stop: (s: PathStep) => boolean) {
  const steps = def.v2!.idealPath;
  const i = steps.findIndex(stop);
  assert.ok(i >= 0, `${def.id}: step not in the ideal path`);
  const r = runPath(def, steps.slice(0, i));
  assert.deepEqual(r.failures, [], def.id);
  let now = 90_000;
  const ctx = (locale: 'en' | 'tr' = 'en'): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, ctx };
}

test('First Watch: the guard’s desk close-up carries the log, so it can be read where it lies', () => {
  const { st } = upTo(firstWatch, (x) => x.do === 'collect');
  const v = projectV2(firstWatch, st, 'x');
  const desk = v.scenes[0].zones.find((z) => z.id === 'z-fw-desk')!;
  assert.deepEqual(desk.closeUp?.documents, ['ev-logbook']);
  // the document is in the notebook with a line still to note
  const log = v.notebook.evidence.find((e) => e.id === 'ev-logbook')!;
  assert.ok(log.body!.some((l) => l.some((seg) => seg.key && !seg.collected && seg.mark === 'underline')));
  // the case's own close-up (no document) carries none
  assert.equal(v.scenes[0].zones.find((z) => z.id === 'z-fw-case')!.closeUp?.documents, undefined);
});

test('First Watch: the "who" card says where to look while it waits, and the first wrong filing names the blank', () => {
  const before = upTo(firstWatch, (x) => x.do === 'interview' && x.suspect === 'nils');
  const tr = projectV2(firstWatch, before.st, 'x', undefined, [], 'tr');
  assert.match(tr.deductions.find((d) => d.id === 'd-fw-who')!.notYet!, /Nils/);
  // with the bag from Nils, file the scratch-free lock as the proof (a newcomer's kind of first mistake)
  const { ctx } = upTo(firstWatch, (x) => x.do === 'interview' && x.suspect === 'ada');
  const wrong = A.deduce(ctx('tr'), 'd-fw-who', { fills: { who: 'ada', time: '01:10', proof: 'f-case-key' } });
  assert.equal(wrong.outcome, 'wrong');
  assert.match(wrong.message!, /“kanıt”/, 'the tutorial names the blank on the first miss');
});

test('one English title: no English line calls the player "Komiser"; Turkish keeps it', () => {
  // the player-facing text of one language: every { en, tr } pair's side (author notes are plain English strings)
  const side = (v: unknown, k: 'en' | 'tr') => {
    const out: string[] = [];
    JSON.stringify(v, (_k, x) => { if (x && typeof x === 'object' && typeof x.en === 'string' && typeof x.tr === 'string') out.push(x[k]); return x; });
    return out.join(' | ');
  };
  const en = (v: unknown) => side(v, 'en');
  const tr = (v: unknown) => side(v, 'tr');
  for (const def of ALL_CASES) {
    assert.ok(!en(def).includes('Komiser'), `${def.id}: English says Detective`);
    assert.ok(!/Detective(?! Plus)/.test(tr(def)), `${def.id}: Turkish says Komiser`);
  }
  for (const c of COLD_CASES) {
    assert.ok(!en(c).includes('Komiser'), `cold ${c.id}: English says Detective`);
  }
  assert.ok(COLD_CASES.some((c) => en(c).includes('Detective')), 'the cold statements address the Detective');
});
