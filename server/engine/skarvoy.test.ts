// Wave 22: the seventh case, "Night Passage" / "Gece Göçü" (skarvoy-station: a bird observatory on an island off
// Hallstedt, a warden who fell from her own lighthouse, and a notebook in which everyone is a bird). The Detective Plus
// flagship: three days, a coded notebook to decode, a count sheet to reconcile with a recorder on the heath, and a moral
// fork. It plays end to end under the real rules in both languages, keeps two theories alive into day 2 (and two into
// day 3), never shows its truth, and every lie in it can be broken or is caught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { skarvoy } from '../cases/skarvoy.ts';
import { nordbad } from '../cases/nordbad.ts';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, PathStep } from './types.ts';
import { newSessionState } from './state.ts';
import { validateCase } from './validate.ts';
import * as A from './v2/actions.ts';
import { FINALE_DECOYS, projectV2 } from './v2/projection.ts';
import { budgetChecks, exhaustive, IDEAL_MAX_SHARE, runPath } from './v2/validate.ts';
import { claimsOf, proofNeeds, totalBudget } from './v2/state.ts';
import { markedFacts, tx } from './i18n.ts';
import { newCaseId, nextCase } from '../../src/state/catalog.ts';

const def = skarvoy;
const path = def.v2!.idealPath;

/** Replay the ideal path up to (not including) the first step matching `stop`. */
function upTo(stop: (s: PathStep) => boolean, locale: 'en' | 'tr' = 'en') {
  const i = path.findIndex(stop);
  const r = runPath(def, path.slice(0, i < 0 ? path.length : i));
  assert.deepEqual(r.failures, []);
  let now = 80_000;
  const ctx = (): A.Ctx => ({ def, st: r.st, now: now++, locale });
  return { st: r.st, s: r.st.v2!, ctx };
}

/** The ideal path replayed step by step with the actions in one locale (runPath always speaks English). */
function playIn(locale: 'en' | 'tr') {
  const st = newSessionState(def, 'h', 0);
  let now = 1;
  const ctx = (): A.Ctx => ({ def, st, now: now++, locale });
  const keyOf = (evidence: string, fact: string) => {
    let key: string | undefined;
    def.evidence.find((e) => e.id === evidence)?.body?.forEach((line, li) => markedFacts(tx(line, 'en')).forEach((f, n) => { if (f === fact && !key) key = `${li}.${n}`; }));
    return key!;
  };
  const messages: string[] = [];
  for (const step of path) {
    switch (step.do) {
      case 'travel': A.travel(ctx(), step.to); break;
      case 'inspect': A.inspect(ctx(), step.zone); break;
      case 'detail': A.detail(ctx(), step.zone, step.detail); break;
      case 'collect': A.collect(ctx(), step.evidence, keyOf(step.evidence, step.fact)); break;
      case 'lab': A.labSubmit(ctx(), step.analysis); break;
      case 'labCollect': A.labCollect(ctx()); break;
      case 'interview': A.interviewStart(ctx(), step.suspect); break;
      case 'leave': A.interviewLeave(ctx(), step.suspect); break;
      case 'topic': A.openTopic(ctx(), step.suspect, step.topic); break;
      case 'present': assert.equal(A.present(ctx(), step.suspect, step.claim, step.item).outcome, 'break', `${locale}: ${step.claim}`); break;
      case 'deduce': assert.equal(A.deduce(ctx(), step.deduction, { fills: step.fills, order: step.order, outlier: step.outlier }).outcome, 'confirmed', `${locale}: ${step.deduction}`); break;
      case 'endDay': A.endDay(ctx()); break;
      case 'nightChoice': A.nightChoice(ctx(), step.option); break;
      case 'wait': A.wait(ctx(), { minutes: step.minutes, until: step.until }); break;
      case 'finale': {
        A.finaleStart(ctx(), step.accused);
        for (const a of step.answers) if (st.v2!.finale?.status === 'running') { const e = A.finaleAnswer(ctx(), a); if (e.message) messages.push(e.message); }
        break;
      }
      default: throw new Error(`step ${step.do} not in the ideal path`);
    }
  }
  return { st, messages };
}

const endDays = path.flatMap((x, i) => (x.do === 'endDay' ? [i] : []));
const endOfDay = (n: number) => (x: PathStep) => path.indexOf(x) === endDays[n - 1];
const finaleStep = path.find((x) => x.do === 'finale') as { do: 'finale'; accused: string; answers: string[] };

test('skarvoy-station is registered after Nothing Was Stolen, valid, a murder, a three-day Plus case', () => {
  const ids = ALL_CASES.map((c) => c.id);
  // W37-C (C7): First Snow moved up the free path; the Plus cases keep their release order
  assert.ok(ids.indexOf(def.id) > ids.indexOf(nordbad.id));
  assert.equal(ids.indexOf(def.id), ids.indexOf('meteorite-gallery') + 1);
  const r = validateCase(def);
  assert.deepEqual(r.errors, []);
  assert.equal(def.meta.tier, 'plus');
  assert.equal(def.meta.crime, 'murder');
  assert.equal(def.meta.contentStatus, 'final');
  assert.match(def.meta.caseNumber, /^HCID \d{2}-\d{4}$/);
  assert.deepEqual(def.meta.durationMinutes, [60, 90]);
  assert.equal(def.v2!.clock.days, 3);
  assert.equal(def.suspects.length, 4);
  assert.equal(def.truth.killerId, 'jorunn');
  assert.ok(def.v2!.deductions.some((d) => d.kind === 'timeline'));
  assert.ok(def.v2!.deductions.every((d) => tx(d.conclusion, 'en') && tx(d.conclusion, 'tr')), 'every deduction has a short conclusion');
  assert.ok(def.v2!.finale.rounds.filter((r) => r.pair).length >= 2, 'two pair rounds');
  assert.ok(def.v2!.finale.rounds.every((r) => (r.decoys ?? []).length >= 2), 'decoys on every round');
  assert.equal(def.v2!.finale.counter?.afterRound, 'r-sv-opportunity');
  assert.ok(def.analyses.length >= 6, 'lab jobs');
  assert.equal(def.v2!.nightEvents!.filter((n) => n.choice).length, 2, 'a fork after each night');
  for (const f of def.v2!.facts) if (f.time) assert.match(f.time, /^\d{2}:\d{2}$/, f.id);
  for (const s of def.statements) if (s.time) assert.match(s.time, /^\d{2}:\d{2}$/, s.id);
  // the hook, natively in both languages
  assert.match(tx(def.meta.tagline, 'en'), /bird/);
  assert.match(tx(def.meta.tagline, 'tr'), /kuş/);
  // art is keyed by suspect, evidence and zone ids: none may collide with another case
  const others = ALL_CASES.filter((c) => c !== def);
  const keys = (c: CaseDefinition) => new Set([...c.suspects.map((s) => s.id), ...c.evidence.map((e) => e.id), ...(c.v2?.scenes ?? []).flatMap((sc) => sc.zones.map((z) => z.id))]);
  const mine = keys(def);
  for (const o of others) for (const id of keys(o)) assert.ok(!mine.has(id), `art key ${id} is also used by ${o.id}`);
  // no suspect shares a name with anyone in another case
  const names = new Set(others.flatMap((c) => [...c.suspects.map((s) => s.name), ...c.people.map((p) => p.name)]));
  for (const s of def.suspects) assert.ok(!names.has(s.name), `${s.name} already exists`);
});

test('the newest Plus case is offered to a Plus player first and wears the "new" badge; a free player still gets the teaser after the free cases', () => {
  const cat = ALL_CASES.map((c) => ({ id: c.id, tier: c.meta.tier ?? 'free', tutorial: !!c.meta.tutorial } as { id: string; tier: 'free' | 'plus'; tutorial?: boolean; session?: { id: string; status: 'active' | 'closed' } }));
  const closed = (ids: string[]) => cat.map((c) => (ids.includes(c.id) ? { ...c, session: { id: `s-${c.id}`, status: 'closed' as const } } : c)) as never[];
  const tutorial = ALL_CASES.find((c) => c.meta.tutorial)!.id;
  // wave 24: the badge and the first offer moved to the newest Plus case (Return to Sender)
  const newestPlus = [...ALL_CASES].reverse().find((c) => c.meta.tier === 'plus')!.id;
  assert.deepEqual(nextCase(closed([tutorial]), { plus: true, after: tutorial }), { kind: 'case', id: newestPlus });
  assert.equal(newCaseId(cat as never[]), ALL_CASES[ALL_CASES.length - 1].id);
  // a free player is never offered a Plus case, only the teaser once the free cases are done
  const free = ALL_CASES.filter((c) => c.meta.tier === 'free' && !c.meta.tutorial).map((c) => c.id);
  assert.deepEqual(nextCase(closed([tutorial, ...free]), { plus: false, after: free[free.length - 1] }), { kind: 'teaser', id: newestPlus });
});

test('Henny Sørli returns from First Snow as a witness, with the same name and her night log', () => {
  const henny = nordbad.suspects.find((s) => s.id === 'henny')!;
  const p = def.people.find((x) => x.id === 'henny')!;
  assert.equal(p.name, henny.name);
  assert.ok(!def.suspects.some((s) => s.name === henny.name), 'a witness here');
  const log = def.evidence.find((e) => e.id === 'ev-sv-wardlog')!;
  assert.ok(log.relatedPeople.includes('henny'));
  assert.match(tx(log.body![log.body!.length - 1], 'en'), /H\. Sørli, night nurse/);
});

test('the ideal run: a confession with three stars, inside the budget, and doing everything does not fit', () => {
  const r = runPath(def, path);
  assert.deepEqual(r.failures, []);
  const f = r.st.v2!.finale!;
  assert.equal(f.accusedId, 'jorunn');
  assert.equal(f.outcome, 'confession');
  assert.deepEqual(f.stars, { truth: true, proof: true, clock: true });
  assert.ok('s-sv-jorunn-confession' in r.st.statements);
  const budget = totalBudget(def.v2!);
  assert.ok(r.spent >= budget * 0.5 && r.spent <= budget * IDEAL_MAX_SHARE, `ideal ${r.spent}/${budget}`);
  const confirmed = Object.values(r.st.v2!.deductions).filter((d) => d.confirmed).length;
  assert.ok(confirmed >= proofNeeds(def.v2!).deductions);
  assert.ok(!r.st.v2!.deductions['d-sv-ring']?.confirmed, 'the perfect run still skips the side question');
  const ex = exhaustive(def);
  assert.ok(ex.spent >= budget * 1.25, `exhaustive ${ex.spent}/${budget}`);
  assert.equal(Object.values(ex.st.v2!.deductions).filter((d) => d.confirmed).length, def.v2!.deductions.length);
  const bc = budgetChecks(def);
  assert.deepEqual(bc.emptyDays, []);
  assert.ok(bc.perDay[2] >= 0.15 * bc.perDay.reduce((a, b) => a + b, 0), JSON.stringify(bc.perDay));
  assert.deepEqual(bc.singleRouteGates, []);
});

test('the ideal run in English and in Turkish: the same three-star confession, told in each language', () => {
  for (const locale of ['en', 'tr'] as const) {
    const { st, messages } = playIn(locale);
    const f = st.v2!.finale!;
    assert.equal(f.outcome, 'confession', locale);
    assert.deepEqual(f.stars, { truth: true, proof: true, clock: true }, locale);
    const view = projectV2(def, st, 'x', undefined, [], locale).finale!;
    const said = JSON.stringify(view) + messages.join('\n');
    const head = (l: 'en' | 'tr') => tx(def.v2!.finale.confession.line, l).slice(0, 40);
    assert.ok(said.includes(head(locale)), `${locale}: the confession is told in ${locale}`);
    assert.ok(!said.includes(head(locale === 'en' ? 'tr' : 'en')), `${locale}: not in the other language`);
  }
});

test('two theories survive day 1: the scientist named as the Cuckoo, and the boat that went out in the gale', () => {
  const { st, s } = upTo(endOfDay(1));
  for (const d of ['d-sv-pushed', 'd-sv-birds', 'd-sv-copy', 'd-sv-boat']) assert.ok(s.deductions[d]?.confirmed, d);
  // …but nothing yet says the count was written, when she fell, who anyone is in the notebook, or why
  for (const d of ['d-sv-count', 'd-sv-time', 'd-sv-key', 'd-sv-cuckoo', 'd-sv-wryneck', 'd-sv-rings', 'd-sv-arne', 'd-sv-liv']) assert.ok(!s.deductions[d]?.confirmed, d);
  for (const f of ['f-sv-rec-thud', 'f-sv-rule', 'f-sv-first-2014', 'f-sv-recovery', 'f-sv-track', 'f-sv-hut-empty']) assert.ok(!(f in s.facts), f);
  // the misreading is on the desk: the assistant warden says the Cuckoo is Mats, and the Cuckoo brought the coffee
  for (const f of ['f-sv-jorunn-key', 'f-sv-nb-coffee', 'f-sv-nb-tomorrow', 'f-sv-tally-0030', 'f-sv-cards']) assert.ok(f in s.facts, f);
  assert.equal(st.suspects.mats.tiers['t-night'], 1, 'the scientist admits the copy, not where he went');
  assert.equal(st.suspects.arne.tiers['t-night'], 1, 'the boatman admits the boat went out, not where');
  assert.equal(st.suspects.jorunn.tiers['t-night'], 0, 'the assistant warden is not yet broken');
  assert.equal(st.suspects.liv.tiers['t-night'] ?? -1, -1, 'the volunteer has not been questioned');
  // the recording comes with the night
  assert.ok(s.lab.some((j) => j.analysisId === 'a-sv-audio' && !j.collected));
});

test('two theories into day 3: the scientist off on the jetty with no proof yet, the assistant warden alone in a hut that was empty', () => {
  const { st, s } = upTo(endOfDay(2));
  // W24: the Wryneck is day 2's second test of the rule (Mats is the Wryneck, so the Cuckoo is somebody else)
  for (const d of ['d-sv-count', 'd-sv-time', 'd-sv-liv', 'd-sv-arne', 'd-sv-key', 'd-sv-wryneck']) assert.ok(s.deductions[d]?.confirmed, d);
  for (const d of ['d-sv-cuckoo', 'd-sv-mats', 'd-sv-rings']) assert.ok(!s.deductions[d]?.confirmed, d);
  assert.ok(!s.claims['c-sv-jorunn-key']?.broken, 'who the Cuckoo is still waits for the archive');
  assert.equal(st.suspects.mats.tiers['t-night'], 2, 'he says he was on the jetty');
  for (const f of ['f-sv-mats-jetty', 'f-sv-hut-empty']) assert.ok(f in s.facts, f);
  for (const f of ['f-sv-mast-mats', 'f-sv-first-2014', 'f-sv-first-2019']) assert.ok(!(f in s.facts), f);
});

test('the twist: the rule of her books decodes the Cuckoo as the woman who named someone else', () => {
  // the rule is in Rakel's first notebook, and the decode needs two dates nobody on day 1 thought to put together
  const rule = def.v2!.scenes.flatMap((sc) => sc.zones).find((z) => z.id === 'z-sv-shelf')!;
  assert.deepEqual(rule.requires?.deductions, ['d-sv-birds']);
  const d = def.v2!.deductions.find((x) => x.id === 'd-sv-cuckoo')!;
  assert.deepEqual(d.requires?.deductions, ['d-sv-key']);
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(d.prompt, l), /Jorunn|Mats|assistant|yardımcı/i, 'the prompt never names anyone');
  // the day-1 lines about the Cuckoo are plain notebook phrases, filed under nobody
  for (const f of ['f-sv-nb-coffee', 'f-sv-nb-tomorrow', 'f-sv-nb-july', 'f-sv-nb-boat']) assert.deepEqual(def.v2!.facts.find((x) => x.id === f)!.about ?? [], [], f);
  // the false key is a claim that breaks only on the decode
  const g = upTo((x) => x.do === 'present' && x.suspect === 'jorunn' && x.claim === 'c-sv-jorunn-key');
  A.interviewStart(g.ctx(), 'jorunn');
  const p = g.s.interviews.jorunn.patience;
  assert.equal(A.present(g.ctx(), 'jorunn', 'c-sv-jorunn-key', 'f-sv-copy-screen').outcome, 'wrong');
  assert.equal(g.s.interviews.jorunn.patience, p - 1);
  assert.equal(A.present(g.ctx(), 'jorunn', 'c-sv-jorunn-key', 'd-sv-cuckoo').outcome, 'break');
  assert.ok('f-sv-jorunn-knew' in g.s.facts, 'she knew the rule all along');
});

test('the red herring: the scientist looks guilty, the mast clears him; wrong accusations are thrown out, then wrongful', () => {
  const { s, ctx } = upTo((x) => x.do === 'deduce' && x.deduction === 'd-sv-cuckoo');
  // a wrong decode is refused: the Cuckoo is not the scientist
  assert.notEqual(A.deduce(ctx(), 'd-sv-cuckoo', { fills: { first: 'f-sv-first-2014', arr: 'f-sv-arr-mats', coffee: 'f-sv-nb-coffee', who: 'mats' } }).outcome, 'confirmed');
  // his clearing has two roads: the phone company's mast, or the boatman on the crossing (the moral fork)
  const dm = def.v2!.deductions.find((x) => x.id === 'd-sv-mats')!;
  assert.deepEqual(dm.blanks!.find((b) => b.id === 'call')!.accept, ['f-sv-mast-mats', 'f-sv-mats-seen']);
  assert.ok(s.lab.some((j) => j.analysisId === 'a-sv-mast'), 'the mast is being read');
  for (const [first, second] of [['mats', 'arne'], ['liv', 'mats'], ['arne', 'liv']]) {
    const st = newSessionState(def, 'h', 0);
    let now = 1;
    const c = (): A.Ctx => ({ def, st, now: now++, locale: 'tr' });
    for (let d = 0; d < def.v2!.clock.days; d++) A.endDay(c());
    assert.equal(A.finaleStart(c(), first).outcome, 'thrown_out');
    const e = A.finaleStart(c(), second);
    assert.equal(e.outcome, 'wrongful');
    assert.ok(e.message && e.message.length > 40, 'the collapse is told');
    assert.equal(st.result!.culpritCorrect, false);
  }
});

test('the clock: the count sheet runs to half past twelve, the rain and the heath say it was written', () => {
  const tally = def.evidence.find((e) => e.id === 'ev-sv-tally')!.body!;
  assert.ok(tally.some((l) => markedFacts(tx(l, 'en')).includes('f-sv-tally-rain')));
  const d = def.v2!.deductions.find((x) => x.id === 'd-sv-count')!;
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(d.prompt, l), /written|yazıldı|Jorunn/i, 'the prompt never prints the conclusion');
  // the day-1 clues that the sheet is false are there, unmarked as such: the sevens and the rain rule
  const ids = def.v2!.scenes.flatMap((sc) => sc.zones.flatMap((z) => z.details.flatMap((x) => x.facts ?? [])));
  for (const f of ['f-sv-sevens', 'f-sv-rain-rule', 'f-sv-tue-rain', 'f-sv-hand-jv']) assert.ok(ids.includes(f), f);
  // the time of death is a second route: the recording, or the volunteer once she tells the truth
  assert.deepEqual(def.v2!.deductions.find((x) => x.id === 'd-sv-time')!.blanks!.find((b) => b.id === 'heard')!.accept, ['f-sv-rec-thud', 'f-sv-liv-2246']);
});

test('W24: the recorder is on the desk at nine, and the ideal day 1 no longer ends on it', () => {
  // the first officer's note points at it from the first minute
  const note = def.evidence.find((e) => e.id === 'ev-sv-incident')!.body!;
  for (const l of ['en', 'tr'] as const) assert.ok(note.some((x) => /recorder|kayıt cihazı/.test(tx(x, l))), l);
  // the ideal run sends the card before noon, and it still comes back with the night (the clock breaks on Friday)
  const i = path.findIndex((x) => x.do === 'lab' && x.analysis === 'a-sv-audio');
  const sent = runPath(def, path.slice(0, i + 1));
  assert.deepEqual(sent.failures, []);
  assert.ok(sent.st.v2!.day === 1 && sent.st.v2!.minute <= 150, `sent at ${sent.st.v2!.minute}`);
  const job = sent.st.v2!.lab.find((j) => j.analysisId === 'a-sv-audio')!;
  assert.ok(job.readyAt - job.submittedAt + sent.st.v2!.minute > def.v2!.clock.minutesPerDay, 'it comes with the night');
  assert.ok(i < endDays[0] - 30, 'the recorder is not the last thing on Thursday');
  const day1 = runPath(def, path.slice(0, endDays[0])).st.v2!.minute;
  assert.ok(day1 <= 0.88 * def.v2!.clock.minutesPerDay, `day 1 uses ${day1}`);
});

test('W24: a player who missed the recorder on Thursday still has the time of death on Friday morning', () => {
  const heath = (x: PathStep) => (x.do === 'travel' && x.to === 'loc-sv-heath') || ((x.do === 'inspect' || x.do === 'detail') && x.zone === 'z-sv-recorder') || (x.do === 'lab' && x.analysis === 'a-sv-audio');
  // Thursday as the ideal run plays it, but the walk to the heath is an hour lost elsewhere
  const day1 = path.slice(0, endDays[0] + 1).flatMap((x): PathStep[] => (x.do === 'travel' && x.to === 'loc-sv-heath' ? [{ do: 'wait', minutes: 40 }] : heath(x) ? [] : [x]));
  const friday: PathStep[] = [
    { do: 'nightChoice', option: 'fk-sv-seal' },
    { do: 'travel', to: 'loc-sv-heath' },
    { do: 'inspect', zone: 'z-sv-recorder' },
    { do: 'detail', zone: 'z-sv-recorder', detail: 'dt-sv-label' },
    { do: 'detail', zone: 'z-sv-recorder', detail: 'dt-sv-view' },
    { do: 'travel', to: 'loc-sv-house' },
    { do: 'interview', suspect: 'liv' },
    { do: 'topic', suspect: 'liv', topic: 't-night' },
    // her own name on the recorder breaks the story, and she hands the recording over herself
    { do: 'present', suspect: 'liv', claim: 'c-sv-liv-slept', item: 'f-sv-recorder-ls' },
    { do: 'leave', suspect: 'liv' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-quiet' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-thud' },
    { do: 'collect', evidence: 'ev-sv-recording', fact: 'f-sv-rec-latch2' },
    { do: 'deduce', deduction: 'd-sv-count', fills: { rain: '23:15', quiet: 'f-sv-rec-quiet', sheet: 'f-sv-tally-rain', so: 'o-ahead' } },
    { do: 'deduce', deduction: 'd-sv-time', fills: { cry: '22:46', heard: 'f-sv-rec-thud', latch: '22:52' } },
  ];
  const r = runPath(def, [...day1, ...friday]);
  assert.deepEqual(r.failures, []);
  assert.ok(r.st.v2!.deductions['d-sv-time']?.confirmed);
  assert.equal(r.st.v2!.day, 2);
  assert.ok(r.st.v2!.minute <= 150, `Friday ${r.st.v2!.minute} min in (by 11:30)`);
});

test('W24: the Wryneck is day 2, a second test of the rule on the scientist, and a different fill from the Cuckoo', () => {
  const g = upTo((x) => x.do === 'deduce' && x.deduction === 'd-sv-wryneck');
  assert.equal(g.s.day, 2);
  // one person, one bird: "she gave him two names" is refused
  assert.notEqual(A.deduce(g.ctx(), 'd-sv-wryneck', { fills: { called: 'f-sv-mats-wryneck', entry: 'f-sv-nb-wryneck', who: 'mats', cuckoo: 'o-both' } }).outcome, 'confirmed');
  assert.equal(A.deduce(g.ctx(), 'd-sv-wryneck', { fills: { called: 'f-sv-mats-wryneck', entry: 'f-sv-nb-wryneck', who: 'mats', cuckoo: 'o-other' } }).outcome, 'confirmed');
  const blanks = (id: string) => def.v2!.deductions.find((d) => d.id === id)!.blanks!.map((b) => b.id).join(',');
  assert.notEqual(blanks('d-sv-wryneck'), blanks('d-sv-cuckoo'));
  // day 3 decodes only the Cuckoo
  const day3 = path.slice(endDays[1]).filter((x) => x.do === 'deduce').map((x) => (x as { deduction: string }).deduction);
  assert.ok(day3.includes('d-sv-cuckoo') && !day3.includes('d-sv-wryneck'));
});

test('the counter-move: she lays down the boathouse door; the coffee an hour before death rebuts it', () => {
  let g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'jorunn');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-sv-time').outcome, 'won');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-sv-coffee-stomach').outcome, 'counter_won');
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'jorunn');
  A.finaleAnswer(g.ctx(), 'd-sv-time');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-sv-crib').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-sv-crib').outcome, 'counter_lost');
  const rs = g.st.v2!.finale!.rounds[0];
  assert.equal(rs.result, 'lost');
  assert.equal(rs.overturned, true);
  // the two-piece rounds: the conclusion alone is half; another conclusion is not the second piece
  assert.equal(A.finaleAnswer(g.ctx(), 'd-sv-pushed').outcome, 'half');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-sv-time').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-sv-grip').outcome, 'won');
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

test('being right is never punished: every lie in the case can be broken or is caught for the confrontation', () => {
  for (const s of def.suspects) for (const t of s.topics) t.tiers.forEach((tier, i) => {
    const lie = tier.stance === 'lie' || (tier.statements ?? []).some((x) => def.statements.find((y) => y.id === x)?.truthful === false);
    if (!lie) return;
    const last = i === t.tiers.length - 1;
    if (last) for (const c of claimsOf(s, t, i).filter((x) => x.refutedBy?.length || x.breaks?.length)) assert.ok(c.caught && c.refutedBy?.length, `${c.id}: a lie kept for the finale has a caught line`);
    else assert.ok(claimsOf(s, t, i).some((c) => c.breaks?.length), `${s.id}/${t.id}#${i} cannot be broken`);
  });
  // second routes: the assistant warden's and the volunteer's first stories are on record from the papers
  const rec = def.v2!.facts.filter((f) => f.records?.length).flatMap((f) => f.records!);
  for (const x of ['s-sv-jorunn-hut', 's-sv-liv-slept']) assert.ok(rec.includes(x), x);
});

test('the moral fork after day 1: keep the boat sealed, or take the boatman to his dying wife; both roads lead on', () => {
  const lab = upTo((x) => x.do === 'labCollect' && path.indexOf(x) > endDays[0] && path.indexOf(x) < endDays[1] && path[path.indexOf(x) + 1]?.do === 'collect' && (path[path.indexOf(x) + 1] as { evidence: string }).evidence === 'ev-sv-track');
  A.labCollect(lab.ctx());
  assert.ok('ev-sv-track' in lab.st.evidence, 'the plotter was read overnight');
  const walk = upTo((x) => x.do === 'nightChoice' && (x as { option: string }).option === 'fk-sv-seal');
  const e = A.nightChoice(walk.ctx(), 'fk-sv-cross');
  assert.equal(e.cost, 120);
  assert.ok('ev-sv-arne2' in walk.st.evidence);
  const body = def.evidence.find((x) => x.id === 'ev-sv-arne2')!.body!;
  const li = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-sv-mats-seen'));
  A.collect(walk.ctx(), 'ev-sv-arne2', `${li}.0`);
  assert.ok('f-sv-mats-seen' in walk.s.facts, 'on the crossing he says where the scientist was');
  // the second fork: the mast overnight, or the recording with the girl
  const n2 = def.v2!.nightEvents!.find((n) => n.id === 'n2-sv-fork')!;
  assert.equal(n2.choice!.options[0].lab, 'a-sv-mast');
  assert.ok(n2.choice!.options[1].grants?.evidence?.includes('ev-sv-liv2'));
  // the dilemma is put in neutral words: no option is called right or wrong
  for (const o of def.v2!.nightEvents!.find((n) => n.id === 'n1-sv-ward')!.choice!.options) for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(o.text, l), /right|wrong|doğru|yanlış/i);
});

test('W23: the moral fork has a consequence: the ward log comes with the crossing, and night 2 says how Eva died', () => {
  // the ideal run keeps the boat sealed: night 2 tells you Arne came by the launch, too late
  const ideal = runPath(def, path.slice(0, endDays[1] + 1));
  assert.deepEqual(ideal.failures, []);
  const nightOf = (st: typeof ideal.st, day: number) => st.v2!.reports.find((r) => r.day === day)?.night?.id;
  assert.equal(nightOf(ideal.st, 2), 'n2-sv-jorunn');
  // the same two days with the seal broken: the night nurse's log is in your hands, and Arne was holding her hand
  const alt = path.slice(0, endDays[1] + 1).map((x) => (x.do === 'nightChoice' && x.option === 'fk-sv-seal' ? { ...x, option: 'fk-sv-cross' } : x));
  const r = runPath(def, alt);
  assert.ok('ev-sv-wardlog' in r.st.evidence, 'you read the ward log at the nurses’ station');
  // nothing is lost but the plotter (the crossing replaces it), and the boatman can still be cleared
  for (const f of r.failures) assert.match(f.what, /ev-sv-track|f-sv-track|d-sv-arne/, JSON.stringify(f));
  assert.equal(nightOf(r.st, 2), 'n2-sv-jorunn-eva');
  const said = (id: string, l: 'en' | 'tr') => tx(def.v2!.nightEvents!.find((n) => n.id === id)!.text, l);
  assert.match(said('n2-sv-jorunn-eva', 'en'), /holding her hand/);
  assert.match(said('n2-sv-jorunn', 'en'), /launch brought Arne/);
  for (const id of ['n2-sv-jorunn-eva', 'n2-sv-jorunn', 'n-sv-day2-eva', 'n-sv-day2']) for (const l of ['en', 'tr'] as const) assert.doesNotMatch(said(id, l), /right|wrong|doğru|yanlış/i, id);
});

test('W23: the sharp day-1 reading of the notebook catches the false key for free; only the archive breaks it', () => {
  const g = upTo((x) => x.do === 'present' && x.suspect === 'jorunn' && x.claim === 'c-sv-jorunn-key');
  A.interviewStart(g.ctx(), 'jorunn');
  // the Wryneck wants the series: that is the scientist, so the Cuckoo is the other one off Monday's boat
  const body = def.evidence.find((x) => x.id === 'ev-sv-notebook')!.body!;
  const li = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-sv-nb-wryneck'));
  A.collect(g.ctx(), 'ev-sv-notebook', `${li}.0`);
  const p = g.s.interviews.jorunn.patience;
  const before = g.s.minute;
  const c = A.present(g.ctx(), 'jorunn', 'c-sv-jorunn-key', 'f-sv-nb-wryneck');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(g.s.minute, before, 'being right early costs no time');
  assert.equal(g.s.interviews.jorunn.patience, p, '…and no patience');
  assert.ok(g.s.claims['c-sv-jorunn-key']?.caught);
  assert.ok(!g.s.claims['c-sv-jorunn-key']?.broken, 'the decode still needs the archive');
});

test('the duel on day 3: the assistant warden breaks on the decode, and her last story is caught for free', () => {
  const { st, s, ctx } = upTo((x) => x.do === 'present' && x.suspect === 'jorunn' && x.claim === 'c-sv-jorunn-hut');
  A.interviewStart(ctx(), 'jorunn');
  const p = s.interviews.jorunn.patience;
  assert.equal(A.present(ctx(), 'jorunn', 'c-sv-jorunn-hut', 'f-sv-crib').outcome, 'wrong');
  assert.equal(s.interviews.jorunn.patience, p - 1);
  assert.equal(A.present(ctx(), 'jorunn', 'c-sv-jorunn-hut', 'd-sv-cuckoo').outcome, 'break');
  assert.equal(st.suspects.jorunn.tiers['t-night'], 1);
  const before = s.minute;
  const c = A.present(ctx(), 'jorunn', 'c-sv-jorunn-once', 'f-sv-hand-jv');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(s.minute, before);
});

test('the confession: one image of the act, the personal truth, the loss — and no lawyer', () => {
  for (const l of ['en', 'tr'] as const) {
    const line = tx(def.v2!.finale.confession.line, l);
    assert.doesNotMatch(line, /lawyer|solicitor|avukat/i);
    assert.match(line, l === 'en' ? /wrote her count/ : /sayımını/);
    assert.match(line, l === 'en' ? /dead than bought/ : /satın alınmış/);
    assert.ok(line.split(/\s+/).length <= 80, 'short enough for the screen');
  }
});

test('the view never contains the truth: not at the start, not at the end of day 1, not in the finale', () => {
  const secrets = [
    'killerId', 'truthful', '"accept"', '"breaks"', '"press":{', '"outlier"', '"order"', 'idealPath', 'innocents', 'actualWhereabouts',
    'narrative', 'motiveId', '"assist"', 'toTier', 'dead than bought', 'satın alınmış',
  ];
  const check = (json: string, extra: string[] = []) => { for (const x of [...secrets, ...extra]) assert.ok(!json.includes(x), `view leaks ${x}`); };
  const st = newSessionState(def, 'h', 0);
  check(JSON.stringify(projectV2(def, st, 'x')), ['f-sv-buyer', 'f-sv-jorunn-knew', 'The Cuckoo was her', 'sold the', '"k1","k2"']);
  check(JSON.stringify(projectV2(def, st, 'x', undefined, [], 'tr')), ['yavrularını sattı']);
  const mid = upTo(endOfDay(1));
  check(JSON.stringify(projectV2(def, mid.st, 'x')), ['f-sv-buyer', 'f-sv-jorunn-knew', 'House rule for my books', 'sixty thousand']);
  const pre = upTo((x) => x.do === 'finale');
  A.finaleStart(pre.ctx(), 'jorunn');
  const fv = projectV2(def, pre.st, 'x');
  assert.equal(fv.finale!.rounds[1].defence, '');
  check(JSON.stringify(fv));
});

test('Turkish: register and glossary (narrator sen, Komiser with a comma), and no stock line borrowed from another case', () => {
  const banned = ['svap', 'Bayan ', 'izin belgesi', 'Müfettiş', 'müfettiş', 'Dedektif', 'korkarım', 'Korkarım', 'kastet', 'dair en ufak', 'hakkını aldı',
    'yokluğunu hissed', 'Olta', 'kaçırdım', 'bir virgül', 'stops writing', 'glass that isn', 'Close. Not close enough', 'I know how it looks', 'You’re guessing', 'aracı'];
  const json = JSON.stringify(def);
  for (const b of banned) assert.ok(!json.includes(b), `banned: ${b}`);
  const trOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.tr : v));
  assert.ok(!trOnly.includes('Detective'), 'banned in Turkish: Detective');
  const enOnly = JSON.stringify(def, (_k, v) => (v && typeof v === 'object' && typeof v.en === 'string' && typeof v.tr === 'string' ? v.en : v));
  assert.ok(!enOnly.includes('Komiser'), 'English says Detective, not Komiser');
  for (const m of trOnly.matchAll(/[^\s"(]+ Komiser[^,.?!’;:]/g)) assert.fail(`Komiser without a comma: ${m[0]}`);
  const tr = JSON.stringify(def.suspects.map((s) => s.topics.map((t) => t.tiers.map((x) => tx(x.line, 'tr')))));
  for (const m of tr.matchAll(/\(([^)]*)\)/g)) assert.doesNotMatch(m[1], /\bsize\b|\bsizin\b|sorunuz|defteriniz/i, m[1]);
  const caught = JSON.stringify(def.suspects.flatMap((s) => s.topics.flatMap((t) => t.tiers.flatMap((x) => (x.claims ?? []).map((c) => (c.caught ? tx(c.caught, 'tr') : ''))))));
  for (const m of caught.matchAll(/\(([^)]*)\)/g)) assert.doesNotMatch(m[1], /\bsize\b|\bsizin\b|sorunuz|defteriniz/i, m[1]);
  const stock = (c: CaseDefinition) => c.suspects.flatMap((s) => [...s.dismissals, ...(s.resists ?? []), ...s.deflections, ...s.pushback].flatMap((x) => [tx(x, 'en'), tx(x, 'tr')]));
  const mine = new Set(stock(def));
  for (const o of ALL_CASES.filter((c) => c !== def)) for (const line of stock(o)) assert.ok(!mine.has(line), `shared stock line: ${line}`);
});
