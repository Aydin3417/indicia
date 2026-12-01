// Wave 11 (stream F): the fourth case, "The Voicemail" / "Sesli Mesaj" (skarnes-point, a murder made to look like a
// fall), plays end to end under the real rules, keeps the who open into day 2, never shows its truth, and every lie
// in it can be broken or caught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { voicemail } from '../cases/voicemail.ts';
import { fennick } from '../cases/fennick.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import { newSessionState } from './state.ts';
import { validateCase } from './validate.ts';
import * as A from './v2/actions.ts';
import { FINALE_DECOYS, projectV2 } from './v2/projection.ts';
import { budgetChecks, exhaustive, IDEAL_MAX_SHARE, runPath } from './v2/validate.ts';
import { claimsOf, proofNeeds, totalBudget } from './v2/state.ts';
import { markedFacts, tx } from './i18n.ts';

const def = voicemail;
const path = def.v2!.idealPath;

/** Replay the ideal path up to (not including) the first step matching `stop`. */
function upTo(stop: (s: PathStep) => boolean, locale: 'en' | 'tr' = 'en') {
  const i = path.findIndex(stop);
  const r = runPath(def, path.slice(0, i < 0 ? path.length : i));
  assert.deepEqual(r.failures, []);
  let now = 70_000;
  const ctx = (): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx };
}

const finaleStep = path.find((x) => x.do === 'finale') as { do: 'finale'; accused: string; answers: string[] };

test('skarnes-point is registered after Ash and Glaze, valid, a murder and a Detective Plus case', () => {
  const ids = ALL_CASES.map((c) => c.id);
  assert.equal(ids.indexOf(def.id), ids.indexOf(fennick.id) + 1, 'listed right after Ash and Glaze');
  const r = validateCase(def);
  assert.deepEqual(r.errors, []);
  assert.equal(def.meta.tier, 'plus');
  assert.equal(def.meta.crime, 'murder');
  assert.equal(def.meta.contentStatus, 'final');
  assert.match(def.meta.caseNumber, /^HCID \d{2}-\d{4}$/);
  assert.equal(def.v2!.clock.days, 2);
  assert.equal(def.suspects.length, 4);
  assert.equal(def.truth.killerId, 'maren');
  assert.ok(def.v2!.deductions.some((d) => d.kind === 'timeline'));
  assert.ok(def.v2!.finale.rounds.filter((r) => r.pair).length >= 1, 'a pair round');
  assert.ok(def.v2!.finale.rounds.every((r) => (r.decoys ?? []).length >= 2), 'decoys on every round');
  assert.equal(def.v2!.finale.counter?.afterRound, 'r-vm-opportunity');
  // art is keyed by suspect, evidence and zone ids: none may collide with another case
  const others = ALL_CASES.filter((c) => c !== def);
  const keys = (c: CaseDefinition) => new Set([...c.suspects.map((s) => s.id), ...c.evidence.map((e) => e.id), ...(c.v2?.scenes ?? []).flatMap((sc) => sc.zones.map((z) => z.id))]);
  const mine = keys(def);
  for (const o of others) for (const id of keys(o)) assert.ok(!mine.has(id), `art key ${id} is also used by ${o.id}`);
});

test('the ideal run: a confession with three stars, comfortably inside the budget, and doing everything does not fit', () => {
  const r = runPath(def, path);
  assert.deepEqual(r.failures, []);
  const f = r.st.v2!.finale!;
  assert.equal(f.accusedId, 'maren');
  assert.equal(f.outcome, 'confession');
  assert.deepEqual(f.stars, { truth: true, proof: true, clock: true });
  assert.ok('s-vm-maren-confession' in r.st.statements);
  const budget = totalBudget(def.v2!);
  assert.ok(r.spent >= budget * 0.55 && r.spent <= budget * (IDEAL_MAX_SHARE - 0.03), `ideal ${r.spent}/${budget}`);
  const confirmed = Object.values(r.st.v2!.deductions).filter((d) => d.confirmed).length;
  assert.ok(confirmed >= proofNeeds(def.v2!).deductions);
  assert.ok(confirmed < def.v2!.deductions.length, 'the perfect run still skips the side question');
  const ex = exhaustive(def);
  assert.ok(ex.spent >= budget * 1.25, `exhaustive ${ex.spent}/${budget}`);
  assert.equal(Object.values(ex.st.v2!.deductions).filter((d) => d.confirmed).length, def.v2!.deductions.length);
  // day 2 carries real work, and no gate hangs on one suspect's hours
  const bc = budgetChecks(def);
  assert.deepEqual(bc.emptyDays, []);
  assert.ok(bc.perDay[1] >= 0.25 * (bc.perDay[0] + bc.perDay[1]), JSON.stringify(bc.perDay));
  assert.deepEqual(bc.singleRouteGates, []);
});

test('the who stays open into day 2: at the end of day 1 three people are still in the frame', () => {
  const { st, s } = upTo((x) => x.do === 'endDay');
  // day 1 made it a murder, proved the message is not from that night, and put a Sundby Line car on the point
  for (const d of ['d-vm-fall', 'd-vm-voice', 'd-vm-time', 'd-vm-estate']) assert.ok(s.deductions[d]?.confirmed, d);
  // …but nothing yet says whose car, and the friend who had the message has not been heard
  for (const d of ['d-vm-car', 'd-vm-henrik', 'd-vm-ida', 'd-vm-recorded', 'd-vm-motive']) assert.ok(!s.deductions[d]?.confirmed, d);
  for (const f of ['f-vm-sl1-2352', 'f-vm-sl2-1748', 'f-vm-board-drove', 'f-vm-maren-recorded', 'f-vm-onair']) assert.ok(!(f in s.facts), f);
  assert.ok('f-vm-original-ida' in s.facts, 'the extraction points at Ida first');
  assert.equal(st.suspects.maren.tiers['t-night'] ?? -1, -1, 'Maren’s office story is untouched');
  // Ida cannot be questioned before Sunday's ferry
  assert.equal(A.suspectAvailableNow(def.v2!, { ...s, sim: false, day: 1, minute: 300 }, 'ida'), false);
});

test('the central clue: the horn on the message against the cancelled 23:00 ferry', () => {
  const st = newSessionState(def, 'h', 0);
  let now = 1;
  const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'en' });
  const s = st.v2!;
  // the horn is a tappable line of the transcript, the bracketed sound description
  const body = def.evidence.find((e) => e.id === 'ev-vm-voicemail')!.body!;
  const line = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-vm-horn'));
  assert.ok(line >= 0);
  assert.match(tx(body[line], 'en'), /\[in the background: a ship’s horn/);
  assert.match(tx(body[line], 'tr'), /\[arkada: bir gemi düdüğü/);
  A.collect(ctx(), 'ev-vm-voicemail', String(line));
  assert.ok('f-vm-horn' in s.facts);
  // the question is open, but the horn alone is not enough: it needs the eleven o'clock and that night's harbour
  const v = projectV2(def, st, 'x');
  const d = v.deductions.find((x) => x.id === 'd-vm-voice')!;
  assert.equal(d.status, 'open');
  assert.match(d.notYet ?? '', /Not yet/);
  // the prompt never prints the conclusion
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(def.v2!.deductions.find((x) => x.id === 'd-vm-voice')!.prompt, l), /forward|fake|another night|başka bir gece|iletil|sahte/i);
});

test('the counter-move: she plays the message; the fake rebuts it, a wrong rebuttal twice overturns the night', () => {
  // rebutted
  let g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'maren');
  let e = A.finaleAnswer(g.ctx(), 'd-vm-car');
  assert.equal(e.outcome, 'won');
  assert.match(e.message ?? '', /23:14/);
  assert.equal(A.finaleAnswer(g.ctx(), 'd-vm-voice').outcome, 'counter_won');
  // overturned
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'maren');
  A.finaleAnswer(g.ctx(), 'd-vm-car');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-vm-timetable').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-vm-timetable').outcome, 'counter_lost');
  const rs = g.st.v2!.finale!.rounds[0];
  assert.equal(rs.result, 'lost');
  assert.equal(rs.overturned, true);
  // the two-piece rounds: the conclusion alone is half
  assert.equal(A.finaleAnswer(g.ctx(), 'd-vm-fall').outcome, 'half');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-vm-time').outcome, 'retry', 'another conclusion is not the second piece');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-vm-balusters').outcome, 'won');
});

test('finale shelf: the answer sits among same-kind decoys, and the ideal answers win every round', () => {
  const g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), finaleStep.accused);
  const rounds = def.v2!.finale.rounds;
  for (const answer of finaleStep.answers) {
    const f = g.st.v2!.finale!;
    const r = rounds[f.index];
    if (r && f.counter?.status !== 'current') {
      const shelf = projectV2(def, g.st, 'sess', 'h').finale!.rounds[f.index].suggested;
      if (shelf.length) {
        const right = (id: string) => r.accept.includes(id) || !!r.pair?.accept.includes(id);
        assert.ok(shelf.some(right), `${r.id}: the answer is on the shelf`);
        assert.ok(shelf.length >= 2 && shelf.length <= 2 + FINALE_DECOYS, `${r.id}: ${shelf.length}`);
      }
    }
    if (g.st.v2!.finale!.status === 'running') A.finaleAnswer(g.ctx(), answer);
  }
  assert.equal(g.st.v2!.finale!.outcome, 'confession');
});

test('a wrong accusation: the first name is thrown out, the second ends it; every innocent has an alibi', () => {
  for (const [first, second] of [['aksel', 'ida'], ['henrik', 'aksel'], ['ida', 'henrik']]) {
    const st = newSessionState(def, 'h', 0);
    let now = 1;
    const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'tr' });
    for (let d = 0; d < def.v2!.clock.days; d++) A.endDay(ctx());
    assert.equal(A.finaleStart(ctx(), first).outcome, 'thrown_out');
    const e = A.finaleStart(ctx(), second);
    assert.equal(e.outcome, 'wrongful');
    assert.ok(e.message && e.message.length > 40, 'the collapse is told');
    assert.equal(st.result!.culpritCorrect, false);
  }
});

test('being right is never punished: every lie in the case can be broken or is caught for the confrontation', () => {
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((tier, i) => {
    const lie = tier.stance === 'lie' || (tier.statements ?? []).some((x) => def.statements.find((y) => y.id === x)?.truthful === false);
    if (!lie) return;
    for (const c of claimsOf(s, t, i)) {
      const last = i === t.tiers.length - 1;
      if (last) assert.ok(c.caught && c.refutedBy?.length, `${c.id}: a lie kept for the finale has a caught line`);
      else assert.ok((c.breaks ?? []).length || i < t.tiers.length - 1, c.id);
    }
    // a lie tier that is not the last must have at least one claim that breaks
    if (i < t.tiers.length - 1) assert.ok(claimsOf(s, t, i).some((c) => c.breaks?.length), `${s.id}/${t.id}#${i} cannot be broken`);
  });
  // second routes: Maren's office story and Henrik's quay story are also on record through the mother's statement
  const rec = def.v2!.facts.filter((f) => f.records?.length).flatMap((f) => f.records!);
  assert.ok(rec.includes('s-vm-maren-office') && rec.includes('s-vm-henrik-quay'));
});

test('the duel on day 2: Maren breaks on the harbour gate, then on her sister’s watch', () => {
  const { st, s, ctx } = upTo((x) => x.do === 'interview' && x.suspect === 'maren' && path.indexOf(x) > path.findIndex((y) => y.do === 'endDay'));
  A.interviewStart(ctx(), 'maren');
  A.openTopic(ctx(), 'maren', 't-night');
  // the wrong item costs patience; the right one breaks
  const p = s.interviews.maren.patience;
  assert.equal(A.present(ctx(), 'maren', 'c-vm-maren-office', 'f-vm-timetable').outcome, 'wrong');
  assert.equal(s.interviews.maren.patience, p - 1);
  assert.equal(A.present(ctx(), 'maren', 'c-vm-maren-office', 'd-vm-car').outcome, 'break');
  assert.equal(A.present(ctx(), 'maren', 'c-vm-maren-alive', 'f-vm-watch-2250').outcome, 'break');
  assert.equal(st.suspects.maren.tiers['t-night'], 2);
  // her last story is kept for the confrontation: the right item is caught, free
  const before = s.minute;
  const c = A.present(ctx(), 'maren', 'c-vm-maren-found', 'f-vm-balusters');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(s.minute, before);
});

test('the confession: one image of the act, the personal truth, the loss — and no lawyer', () => {
  for (const l of ['en', 'tr'] as const) {
    const line = tx(def.v2!.finale.confession.line, l);
    assert.doesNotMatch(line, /lawyer|solicitor|avukat/i);
    assert.match(line, l === 'en' ? /alibi/ : /mazeret/);
    assert.ok(line.split(/\s+/).length <= 80, 'short enough for the screen');
  }
});

test('the voicemail view never contains the truth: not at the start, not at the end of day 1, not in the finale', () => {
  const secrets = [
    'killerId', 'truthful', '"accept"', '"breaks"', '"press":{', '"outlier"', '"order"', 'idealPath', 'innocents', 'actualWhereabouts',
    'narrative', 'motiveId', '"assist"', 'toTier', 'spent it on an alibi', 'bir mazerete harcadım', 'f-vm-maren-recorded', 'f-vm-print-maren',
  ];
  const check = (json: string, extra: string[] = []) => { for (const x of [...secrets, ...extra]) assert.ok(!json.includes(x), `view leaks ${x}`); };
  const st = newSessionState(def, 'h', 0);
  check(JSON.stringify(projectV2(def, st, 'x')), ['Rune Hals', 'SL-1', 'Conservatory', '"k1","k2"']);
  check(JSON.stringify(projectV2(def, st, 'x', undefined, [], 'tr')), ['Rune Hals', 'Konservatuvar']);
  const mid = upTo((x) => x.do === 'endDay');
  check(JSON.stringify(projectV2(def, mid.st, 'x')), ['Rune Hals']);
  const pre = upTo((x) => x.do === 'finale');
  A.finaleStart(pre.ctx(), 'maren');
  const fv = projectV2(def, pre.st, 'x');
  assert.equal(fv.finale!.rounds[1].defence, '');
  check(JSON.stringify(fv));
});

test('Turkish: register and glossary (narrator sen, no banned shapes)', () => {
  const banned = ['svap', 'Bayan ', 'izin belgesi', 'Müfettiş', 'müfettiş', 'Dedektif', 'korkarım', 'Korkarım', 'kastet', 'dair en ufak', 'hakkını aldı',
    'yokluğunu hissed', 'Olta', 'kaçırdım', 'bir virgül', 'stops writing', 'glass that isn', 'Close. Not close enough', 'I know how it looks', 'You’re guessing'];
  const json = JSON.stringify(def);
  for (const b of banned) assert.ok(!json.includes(b), `banned: ${b}`);
  // W17: English addresses the player as "Detective" (one EN title across the game); Turkish keeps "Komiser"
  const trOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.tr : v));
  assert.ok(!trOnly.includes('Detective'), 'banned in Turkish: Detective');
  const enOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.en : v));
  assert.ok(!enOnly.includes('Komiser'), 'English says Detective, not Komiser');
  // stage directions in Turkish never address the player with siz
  const tr = JSON.stringify(def.suspects.map((s) => s.topics.map((t) => t.tiers.map((x) => tx(x.line, 'tr')))));
  for (const m of tr.matchAll(/\(([^)]*)\)/g)) assert.doesNotMatch(m[1], /\bsize\b|\bsizin\b|sorunuz|defteriniz/i, m[1]);
});
