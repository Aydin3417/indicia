// Wave 33: the ninth case, "Dead Air" / "Ölü Yayın" (kaigata-radio: a late-night request show on Radio Hallstedt,
// the stand-in presenter dead at the microphone, four minutes of silence over the whole town). A two-day Detective
// Plus case. Its shape: the victim was never the target. Day 1 reads like a poisoned flask in a building full of
// people who disliked him; day 2 turns the flask inside out (the powder is in the honey, the honey is in every spoon of
// the jar at home, and only the presenter who lost her voice eats that honey). It plays end to end under the real rules
// in both languages, keeps two theories alive into day 2, never shows its truth, and every lie in it can be broken or
// is caught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kaigata } from '../cases/kaigata.ts';
import { reperbanen } from '../cases/reperbanen.ts';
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

const def = kaigata;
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
      case 'press': A.press(ctx(), step.suspect, step.claim); break;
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

const endDay1 = path.findIndex((x) => x.do === 'endDay');
const finaleStep = path.find((x) => x.do === 'finale') as { do: 'finale'; accused: string; answers: string[] };

test('kaigata-radio is registered last, valid, a murder, a two-day Plus case', () => {
  const ids = ALL_CASES.map((c) => c.id);
  assert.equal(ids[ids.length - 1], def.id, 'the newest release');
  assert.equal(ids.indexOf(def.id), ids.indexOf(reperbanen.id) + 1);
  const r = validateCase(def);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings ?? [], []);
  assert.equal(def.meta.tier, 'plus');
  assert.equal(def.meta.crime, 'murder');
  assert.equal(def.meta.contentStatus, 'final');
  assert.match(def.meta.caseNumber, /^HCID \d{2}-\d{4}$/);
  assert.deepEqual(def.meta.durationMinutes, [45, 70]);
  assert.equal(def.v2!.clock.days, 2);
  assert.equal(def.suspects.length, 4);
  assert.equal(def.truth.killerId, 'torbjorn');
  assert.ok(def.v2!.deductions.some((d) => d.kind === 'timeline'));
  assert.ok(def.v2!.deductions.every((d) => tx(d.conclusion, 'en') && tx(d.conclusion, 'tr')), 'every deduction has a short conclusion');
  assert.ok(def.v2!.finale.rounds.filter((r) => r.pair).length >= 2, 'two pair rounds');
  assert.ok(def.v2!.finale.rounds.every((r) => (r.decoys ?? []).length >= 2), 'decoys on every round');
  assert.equal(def.v2!.finale.counter?.afterRound, 'r-lr-opportunity');
  assert.ok(def.analyses.length >= 6, 'lab jobs');
  assert.equal(def.v2!.nightEvents!.filter((n) => n.choice).length, 1, 'a fork after the night');
  for (const f of def.v2!.facts) if (f.time) assert.match(f.time, /^\d{2}:\d{2}$/, f.id);
  for (const s of def.statements) if (s.time) assert.match(s.time, /^\d{2}:\d{2}$/, s.id);
  // the hook, natively in both languages
  assert.match(tx(def.meta.tagline, 'en'), /silence/);
  assert.match(tx(def.meta.tagline, 'tr'), /sessizli/);
  // art is keyed by suspect, evidence and zone ids: none may collide with another case
  const others = ALL_CASES.filter((c) => c !== def);
  const keys = (c: CaseDefinition) => new Set([...c.suspects.map((s) => s.id), ...c.evidence.map((e) => e.id), ...(c.v2?.scenes ?? []).flatMap((sc) => sc.zones.map((z) => z.id))]);
  const mine = keys(def);
  for (const o of others) for (const id of keys(o)) assert.ok(!mine.has(id), `art key ${id} is also used by ${o.id}`);
  // no one shares a name with anyone in another case
  const names = new Set(others.flatMap((c) => [...c.suspects.map((s) => s.name), ...c.people.map((p) => p.name)]));
  for (const x of [...def.suspects, ...def.people]) assert.ok(!names.has(x.name), `${x.name} already exists`);
});

test('a Plus player is offered Dead Air first; it wears the "new" badge; a free player gets the teaser', () => {
  const cat = ALL_CASES.map((c) => ({ id: c.id, tier: c.meta.tier ?? 'free', tutorial: !!c.meta.tutorial } as { id: string; tier: 'free' | 'plus'; tutorial?: boolean; session?: { id: string; status: 'active' | 'closed' } }));
  const closed = (ids: string[]) => cat.map((c) => (ids.includes(c.id) ? { ...c, session: { id: `s-${c.id}`, status: 'closed' as const } } : c)) as never[];
  const tutorial = ALL_CASES.find((c) => c.meta.tutorial)!.id;
  assert.deepEqual(nextCase(closed([tutorial]), { plus: true, after: tutorial }), { kind: 'case', id: def.id });
  assert.equal(newCaseId(cat as never[]), def.id);
  const free = ALL_CASES.filter((c) => c.meta.tier === 'free' && !c.meta.tutorial).map((c) => c.id);
  assert.deepEqual(nextCase(closed([tutorial, ...free]), { plus: false, after: free[free.length - 1] }), { kind: 'teaser', id: def.id });
});

test('the ideal run: a confession with three stars, inside the budget, and doing everything does not fit', () => {
  const r = runPath(def, path);
  assert.deepEqual(r.failures, []);
  const f = r.st.v2!.finale!;
  assert.equal(f.accusedId, 'torbjorn');
  assert.equal(f.outcome, 'confession');
  assert.deepEqual(f.stars, { truth: true, proof: true, clock: true });
  assert.ok('s-lr-tor-confession' in r.st.statements);
  const budget = totalBudget(def.v2!);
  assert.ok(r.spent >= budget * 0.5 && r.spent <= budget * IDEAL_MAX_SHARE, `ideal ${r.spent}/${budget}`);
  const confirmed = Object.values(r.st.v2!.deductions).filter((d) => d.confirmed).length;
  assert.ok(confirmed >= proofNeeds(def.v2!).deductions);
  assert.ok(!r.st.v2!.deductions['d-lr-silence']?.confirmed, 'the perfect run still skips the side question');
  const ex = exhaustive(def);
  assert.ok(ex.spent >= budget * 1.25, `exhaustive ${ex.spent}/${budget}`);
  assert.equal(Object.values(ex.st.v2!.deductions).filter((d) => d.confirmed).length, def.v2!.deductions.length);
  const bc = budgetChecks(def);
  assert.deepEqual(bc.emptyDays, []);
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

test('two theories survive day 1: Lise’s own flask, or a hand at the studio door; the honey is not yet a question', () => {
  const { st, s } = upTo((x) => path.indexOf(x) === endDay1);
  // he was poisoned, from her flask, and the building's two absences are accounted for
  for (const d of ['d-lr-swap', 'd-lr-poisoned', 'd-lr-flask', 'd-lr-kris', 'd-lr-deadair']) assert.ok(s.deductions[d]?.confirmed, d);
  // …but nothing yet says where in the flask, who it was meant for, or why
  for (const d of ['d-lr-honey', 'd-lr-target', 'd-lr-jar', 'd-lr-door', 'd-lr-blue', 'd-lr-why', 'd-lr-night']) assert.ok(!s.deductions[d]?.confirmed, d);
  for (const f of ['f-lr-sediment', 'f-lr-jar-dosed', 'f-lr-receipt', 'f-lr-gerd-bottle', 'f-lr-hr-enquiry', 'f-lr-pad-note', 'f-lr-mortar']) assert.ok(!(f in s.facts), f);
  // Lise has given up "I forgot it" and says she lent it; her husband is on tape at the door, asking for it back
  assert.equal(st.suspects.lise.tiers['t-flask'], 1, 'she lent Peder the flask');
  for (const f of ['f-lr-tape-lent', 'f-lr-tape-torbjorn', 'f-lr-made-1730']) assert.ok(f in s.facts, f);
  assert.ok(!(st.suspects.torbjorn?.tiers?.['t-evening']), 'the husband has not been heard yet');
  // the flask and the jar go to Bergen overnight
  for (const a of ['a-lr-flask', 'a-lr-jar']) assert.ok(s.lab.some((j) => j.analysisId === a && !j.collected), a);
});

test('the twist: the powder sat under the tea in the honey, the jar is dosed through, and only Lise eats it', () => {
  const d = def.v2!.deductions.find((x) => x.id === 'd-lr-target')!;
  assert.deepEqual(d.blanks!.find((b) => b.id === 'eats')!.accept, ['f-lr-lise-honey', 'f-lr-hates-honey'], 'two roads: her habit, or his dislike');
  for (const id of ['d-lr-honey', 'd-lr-target', 'd-lr-jar']) {
    const x = def.v2!.deductions.find((y) => y.id === id)!;
    for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(x.prompt, l), /Torbjørn|husband|kocası|Lise eats|Lise yer/i, `${id}: the prompt never prints the conclusion`);
  }
  // the honey facts are filed under nobody
  for (const f of ['f-lr-sediment', 'f-lr-jar-dosed']) assert.deepEqual(def.v2!.facts.find((x) => x.id === f)!.about ?? [], [], f);
  // a wrong reading is refused: the studio, not the kitchen
  const g = upTo((x) => x.do === 'deduce' && x.deduction === 'd-lr-honey');
  const wrongWhen = def.v2!.deductions.find((x) => x.id === 'd-lr-honey')!.blanks!.find((b) => b.id === 'when')!;
  const other = (wrongWhen.options ?? []).map((o) => o.id).find((o) => o !== 'o-home');
  assert.ok(other, 'a wrong place to choose');
  assert.notEqual(A.deduce(g.ctx(), 'd-lr-honey', { fills: { where: 'f-lr-sediment', made: 'f-lr-made-1730', when: other! } }).outcome, 'confirmed');
  // the target is only askable once the flask has been read
  assert.ok(JSON.stringify(def.v2!.deductions.find((x) => x.id === 'd-lr-jar')!.requires).includes('d-lr-honey'));
});

test('the red herrings: Lise, Oda and the newsreader look guilty and are cleared; wrong accusations are thrown out, then wrongful', () => {
  for (const [first, second] of [['lise', 'oda'], ['oda', 'kristoffer'], ['kristoffer', 'lise']]) {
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

test('the counter-move: he lays down Lise’s own statement; the receipt in his jacket rebuts it', () => {
  let g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'torbjorn');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-lr-honey').outcome, 'won');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-lr-receipt').outcome, 'counter_won');
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'torbjorn');
  A.finaleAnswer(g.ctx(), 'd-lr-honey');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-lr-voice-2205').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-lr-voice-2205').outcome, 'counter_lost');
  const rs = g.st.v2!.finale!.rounds[0];
  assert.equal(rs.result, 'lost');
  assert.equal(rs.overturned, true);
  // the two-piece round: the conclusion alone is half; another conclusion is not the second piece
  assert.equal(A.finaleAnswer(g.ctx(), 'd-lr-blue').outcome, 'half');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-lr-door').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-lr-gerd-bottle').outcome, 'won');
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
  // a second route: the technician's first story is on record from the papers
  const rec = def.v2!.facts.filter((f) => f.records?.length).flatMap((f) => f.records!);
  assert.ok(rec.includes('s-lr-oda-desk'));
});

test('the husband on day 2: the receipt breaks “never bought honey”, and “anyone could have got at it” is caught for free', () => {
  const h = upTo((x) => x.do === 'interview' && x.suspect === 'torbjorn');
  A.interviewStart(h.ctx(), 'torbjorn');
  A.openTopic(h.ctx(), 'torbjorn', 't-honey');
  const p = h.s.interviews.torbjorn.patience;
  assert.equal(A.present(h.ctx(), 'torbjorn', 'c-lr-tor-never', 'f-lr-voice-2205').outcome, 'wrong');
  assert.equal(h.s.interviews.torbjorn.patience, p - 1);
  assert.equal(A.present(h.ctx(), 'torbjorn', 'c-lr-tor-never', 'f-lr-receipt').outcome, 'break');
  assert.equal(h.st.suspects.torbjorn.tiers['t-honey'], 1, 'he bought it, as a kindness');
  const before = h.s.minute;
  const c = A.present(h.ctx(), 'torbjorn', 'c-lr-tor-anyone', 'f-lr-jar-dosed');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(h.s.minute, before, 'being right costs no time');
});

test('the night fork: the flask’s prints overnight, or dawn on Bakkevei before the bin lorry; both lead on', () => {
  const n = def.v2!.nightEvents!.find((x) => x.id === 'n1-lr-fork')!;
  assert.equal(n.choice!.options[0].lab, 'a-lr-prints');
  const walk = upTo((x) => x.do === 'nightChoice');
  const e = A.nightChoice(walk.ctx(), 'fk-lr-dawn');
  assert.equal(e.cost, 120);
  assert.ok('ev-lr-bag' in walk.st.evidence);
  const body = def.evidence.find((x) => x.id === 'ev-lr-bag')!.body!;
  const li = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-lr-mortar'));
  A.collect(walk.ctx(), 'ev-lr-bag', `${li}.0`);
  assert.ok('f-lr-mortar' in walk.s.facts, 'a mortar with blue dust, out with the rubbish');
  assert.ok(def.v2!.finale.rounds.find((r) => r.id === 'r-lr-means')!.pair!.accept.includes('f-lr-mortar'), '…which answers the means round too');
  for (const o of n.choice!.options) for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(o.text, l), /right|wrong|doğru|yanlış/i);
});

test('the confession: one image of the act, the personal truth, the loss — and no lawyer', () => {
  for (const l of ['en', 'tr'] as const) {
    const line = tx(def.v2!.finale.confession.line, l);
    assert.doesNotMatch(line, /lawyer|solicitor|avukat/i);
    assert.match(line, l === 'en' ? /red light/ : /kırmızı ışık/);
    assert.match(line, l === 'en' ? /killed the wrong voice/ : /Yanlış sesi öldürdüm/);
    assert.ok(line.split(/\s+/).length <= 80, 'short enough for the screen');
  }
});

test('the view never contains the truth: not at the start, not at the end of day 1, not in the finale', () => {
  const secrets = [
    'killerId', 'truthful', '"accept"', '"breaks"', '"press":{', '"outlier"', '"order"', 'idealPath', 'innocents', 'actualWhereabouts',
    'narrative', 'motiveId', '"assist"', 'toTier', 'wrong voice', 'Yanlış sesi',
  ];
  const check = (json: string, extra: string[] = []) => { for (const x of [...secrets, ...extra]) assert.ok(!json.includes(x), `view leaks ${x}`); };
  const st = newSessionState(def, 'h', 0);
  check(JSON.stringify(projectV2(def, st, 'x')), ['f-lr-jar-dosed', 'f-lr-mortar', '"k1","k2"']);
  check(JSON.stringify(projectV2(def, st, 'x', undefined, [], 'tr')), ['f-lr-hr-enquiry']);
  const mid = upTo((x) => path.indexOf(x) === endDay1);
  check(JSON.stringify(projectV2(def, mid.st, 'x')), ['f-lr-mortar', 'f-lr-hr-enquiry', 'three years of her salary']);
  const pre = upTo((x) => x.do === 'finale');
  A.finaleStart(pre.ctx(), 'torbjorn');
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
