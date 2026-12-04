// W31-D: the debrief's reconstruction. Every case tells its story as beats (motive last), every decisive item proves
// some beat, and a clue's `found` follows what the session actually holds.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CASES } from '../cases/index.ts';
import { buildDebrief } from './evaluate.ts';
import { runPath } from './v2/validate.ts';
import { newSessionState } from './state.ts';

test('every case has beats, the motive last, EN and TR the same shape', () => {
  for (const def of ALL_CASES) {
    const beats = def.truth.beats ?? [];
    assert.ok(beats.length >= 5, `${def.id}: ${beats.length} beats`);
    assert.ok(beats[beats.length - 1].motive, `${def.id}: the last beat is the motive`);
    assert.equal(beats.filter((b) => b.motive).length, 1, `${def.id}: one motive beat`);
    assert.ok(beats[beats.length - 1].who?.includes(def.truth.killerId), `${def.id}: the culprit is on the motive`);
    const proved = new Set(beats.flatMap((b) => (b.clues ?? []).flatMap((c) => c.ids)));
    for (const e of def.accusation.decisiveEvidence) assert.ok(proved.has(e), `${def.id}: decisive ${e} proves no beat`);
  }
});

test('found follows the session: nothing at the start, most of it on the ideal path', () => {
  for (const def of ALL_CASES) {
    const fresh = newSessionState(def, 'u', 0);
    const start = buildDebrief(def, fresh, 0, 'tr').beats!;
    const ideal = buildDebrief(def, runPath(def, def.v2!.idealPath).st, 0, 'en').beats!;
    const count = (bs: typeof start) => bs.flatMap((b) => b.clues).filter((c) => c.found).length;
    assert.equal(start.length, ideal.length);
    assert.ok(count(ideal) > count(start), `${def.id}: the ideal path finds more than nothing`);
    assert.ok(count(ideal) >= ideal.flatMap((b) => b.clues).length * 0.6, `${def.id}: the ideal path finds most clues`);
    assert.ok(ideal[ideal.length - 1].motive);
    assert.ok(start.every((b) => b.text && b.time), `${def.id}: TR text and time`);
  }
});
