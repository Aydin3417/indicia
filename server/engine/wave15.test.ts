// Wave 15 (stream G): the engine/content items of docs/PLAYTEST_V7.md — a day-1 throw-out costs no time (Kessler's
// Clara still fits into day 1), a warrant lab job is not offered while tonight's call brings the signature anyway,
// the finale intro names no time of day, written times are "HH:MM", vocative commas in The Voicemail, and a softer
// day-1 tell in Nothing Was Stolen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kessler } from '../cases/kessler.ts';
import { fennick } from '../cases/fennick.ts';
import { meteorite } from '../cases/meteorite.ts';
import { voicemail } from '../cases/voicemail.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, PathStep, Text } from './types.ts';
import { newSessionState } from './state.ts';
import { tx } from './i18n.ts';
import * as A from './v2/actions.ts';
import { projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';

function upTo(def: CaseDefinition, stop: (s: PathStep) => boolean, include = false) {
  const steps = def.v2!.idealPath;
  const i = steps.findIndex(stop);
  assert.ok(i >= 0, `${def.id}: step not in the ideal path`);
  const r = runPath(def, steps.slice(0, include ? i + 1 : i));
  assert.deepEqual(r.failures, [], def.id);
  let now = 80_000;
  const ctx = (locale: 'en' | 'tr' = 'en'): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx };
}

// ───────────────────────────── 1 · a throw-out before the first night costs no time

test('a thrown-out charge before the first night costs no time, in every case (the Proof star still goes)', () => {
  for (const def of ALL_CASES) {
    const st = newSessionState(def, 'h', 0);
    const s = st.v2!;
    assert.equal(s.day, 1);
    assert.equal(A.thrownOutCost(def.v2!, s), 0, def.id);
    if (def.v2!.clock.days > 1) {
      s.day = 2;
      assert.ok(A.thrownOutCost(def.v2!, s) >= 15, `${def.id}: after a night it costs time again`);
    }
  }
  // the sentence for a free throw-out names no time
  const st = newSessionState(kessler, 'h', 0);
  st.v2!.deductions['d-not-fall'] = { confirmed: true, attempts: 1, day: 1 };
  let now = 1;
  const e = A.finaleStart({ def: kessler, st, now: now++, locale: 'en' }, 'jonas');
  assert.equal(e.outcome, 'thrown_out');
  assert.equal(e.cost, 0);
  assert.equal(st.v2!.minute, 0);
  assert.doesNotMatch(e.message!, /hour|minute|lost,/);
  assert.match(e.message!, /Proof star/);
});

test('Kessler: the ideal day 1 with a throw-out after the first deduction still reaches Clara on day 1', () => {
  const ideal = kessler.v2!.idealPath;
  const first = ideal.findIndex((p) => p.do === 'deduce');
  const claraLeaves = ideal.findIndex((p) => p.do === 'leave' && p.suspect === 'clara');
  assert.ok(first >= 0 && claraLeaves > first);
  const path: PathStep[] = [...ideal.slice(0, first + 1), { do: 'finale', accused: 'jonas', answers: [] }, ...ideal.slice(first + 1, claraLeaves + 1)];
  const r = runPath(kessler, path);
  assert.deepEqual(r.failures, [], 'every day-1 step, Clara included, still fits');
  const s = r.st.v2!;
  assert.equal(s.day, 1, 'Clara was met on day 1');
  assert.equal(s.thrownOut?.length, 1);
  assert.equal(s.thrownOut![0].day, 1);
  assert.ok(r.st.suspects.clara.tiers['t-evening'] !== undefined || 'f-clara-2304' in s.facts);
  // and the same day-1 throw-out leaves the ideal day's slack untouched
  const plain = runPath(kessler, ideal.slice(0, claraLeaves + 1));
  assert.equal(s.minute, plain.st.v2!.minute);
});

// ───────────────────────────── 2 · no warrant lab job while tonight's call brings the signature

test('Ash and Glaze: the warrant lab job is not offered on Sunday once the timeline is filed (the judge signs tonight)', () => {
  const { st, s, ctx } = upTo(fennick, (x) => x.do === 'deduce' && x.deduction === 'd-timeline', true);
  assert.equal(s.day, 2);
  assert.ok(s.deductions['d-timeline']?.confirmed);
  assert.equal(A.overnightNight(fennick, st, 'a-warrant')?.id, 'n2-warrant');
  assert.equal(A.labStatus(ctx(), 'a-warrant'), 'locked');
  for (const locale of ['en', 'tr'] as const) {
    const v = projectV2(fennick, st, 'x', 'h', [], locale);
    const job = v.notebook.evidence.find((e) => e.id === 'ev-warrantreq')!.analyses.find((a) => a.id === 'a-warrant')!;
    assert.equal(job.status, 'locked');
    assert.match(job.lockedReason!, locale === 'en' ? /signs tonight/ : /bu gece imzalıyor/);
  }
  assert.throws(() => A.labSubmit(ctx(), 'a-warrant'), /signs tonight/);
  assert.ok(!s.lab.some((j) => j.analysisId === 'a-warrant'));
  // the night brings it
  A.endDay(ctx());
  assert.equal(s.reports.at(-1)?.night?.id, 'n2-warrant');
  assert.ok('ev-warrant' in st.evidence);
});

test('Ash and Glaze: a timeline filed on Monday still gets the lab line (no night ahead)', () => {
  const { st, s, ctx } = upTo(fennick, (x) => x.do === 'deduce' && x.deduction === 'd-timeline');
  A.endDay(ctx());
  A.nightChoice(ctx(), 'fk-seal');
  const step = fennick.v2!.idealPath.find((x) => x.do === 'deduce' && x.deduction === 'd-timeline')!;
  if (step.do !== 'deduce') throw new Error('unreachable');
  assert.equal(A.deduce(ctx(), 'd-timeline', { order: step.order, outlier: step.outlier }).outcome, 'confirmed');
  assert.equal(s.day, 3);
  assert.equal(A.overnightNight(fennick, st, 'a-warrant'), undefined);
  assert.equal(A.labStatus(ctx(), 'a-warrant'), 'available');
});

test('Nothing Was Stolen: same rule for the judge’s line once the van is filed on day 1', () => {
  const { st, s, ctx } = upTo(meteorite, (x) => x.do === 'deduce' && x.deduction === 'd-mt-van', true);
  assert.equal(s.day, 1);
  assert.equal(A.labStatus(ctx(), 'a-mt-warrant'), 'locked');
  const job = projectV2(meteorite, st, 'x', 'h', [], 'tr').notebook.evidence.find((e) => e.id === 'ev-mt-warrantreq')!.analyses.find((a) => a.id === 'a-mt-warrant')!;
  assert.match(job.lockedReason!, /bu akşam imzalıyor/);
});

// ───────────────────────────── 3 · the finale intro names no time of day

test('no finale intro names a weekday or a time of day (the prosecutor can be met at 11:30)', () => {
  const en = /\b(morning|afternoon|evening|tonight|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i;
  const tr = /(sabah|öğle|akşam|bu gece|pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar)/i;
  for (const def of ALL_CASES) {
    const intro = def.v2!.finale.intro;
    assert.doesNotMatch(tx(intro, 'en'), en, def.id);
    assert.doesNotMatch(tx(intro, 'tr'), tr, def.id);
  }
  // and it is what the charge opens with
  const { ctx, st } = upTo(meteorite, (x) => x.do === 'finale');
  const e = A.finaleStart(ctx('tr'), 'simon');
  assert.equal(e.message, tx(meteorite.v2!.finale.intro, 'tr'));
  assert.doesNotMatch(projectV2(meteorite, st, 'x', 'h', [], 'tr').finale!.intro, /akşam/);
});

// ───────────────────────────── 4 · written times are HH:MM

const DOTTED_TIME = /(?<![\d.,€])([01]\d|2[0-3])\.[0-5]\d(?![\d.])/;

test('deduction conclusions, stamp texts, prompts and facts write times as HH:MM, never HH.MM (EN + TR)', () => {
  for (const def of ALL_CASES) {
    const texts: [string, Text | undefined][] = [];
    for (const d of def.v2!.deductions) {
      texts.push([`${d.id}.conclusion`, d.conclusion], [`${d.id}.confirmText`, d.confirmText], [`${d.id}.prompt`, d.prompt]);
      for (const b of d.blanks ?? []) texts.push([`${d.id}.${b.id}`, b.label]);
      for (const c of d.cards ?? []) texts.push([`${d.id}.${c.id}`, c.text]);
    }
    for (const f of def.v2!.facts) texts.push([f.id, f.text]);
    for (const [where, t] of texts) {
      if (!t) continue;
      for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(t, l), DOTTED_TIME, `${def.id}/${where} [${l}]: ${tx(t, l)}`);
    }
  }
});

// ───────────────────────────── 5 · vocative commas

test('The Voicemail (TR): the confession and the address lines put a comma before the name they call', () => {
  const all = JSON.stringify(voicemail);
  assert.match(all, /Senin hiç hayatın olmadı, Maren\./);
  assert.doesNotMatch(all, /olmadı Maren/);
  assert.doesNotMatch(all, /[a-zçğıöşü] Komiser[.;!?]/);
  const mt = JSON.stringify(meteorite);
  for (const s of ['Teşekkür ederim, Nora', 'hep bir yerden çıkar, Nora.', 'bir terslik var, Astrid.', 'yalan söylemeyiz, Simon.']) assert.ok(mt.includes(s), s);
});

// ───────────────────────────── 6 · Nothing Was Stolen: a softer day-1 tell

test('Nothing Was Stolen: laying out trays is the deputy’s routine on the photo log; the drawer-9 fact only states times', () => {
  const body = meteorite.evidence.find((e) => e.id === 'ev-mt-photolog')!.body!;
  const lines = body.map((l) => tx(l, 'en'));
  assert.ok(lines.some((l) => /Wed .*laid out by S\.E\. and N\.F\./.test(l)), 'Wednesday’s trays were laid out by both');
  const fact = meteorite.v2!.facts.find((f) => f.id === 'f-mt-tray9-se')!;
  assert.doesNotMatch(tx(fact.text, 'en'), /before the photographer/);
  assert.doesNotMatch(tx(fact.text, 'tr'), /fotoğrafçı gelmeden/);
  assert.match(tx(fact.text, 'en'), /07:40.*08:05/);
  // the ideal path is untouched: the fact is still collected on day 1 and the case still ends in a 3★ confession
  const r = runPath(meteorite, meteorite.v2!.idealPath);
  assert.deepEqual(r.failures, []);
  assert.equal(r.st.v2!.facts['f-mt-tray9-se']?.day, 1);
  assert.deepEqual(r.st.v2!.finale?.stars, { truth: true, proof: true, clock: true });
});
