// Wave 24: the eighth case, "Return to Sender" / "Göndericiye İade" (reperbanen-post: a retired schoolmaster who played
// chess by post with Gdańsk for forty-one years, found dead by his stove, and a card to Gdańsk that answers a move he
// never read). A two-day Detective Plus case. Its mechanic: a game by post to read (the card answers a move still
// sealed on the mat, with the line Halvor's own notepad calls a blunder), then a postmark to read (the card was stamped
// at the post office counter before the office opened). It plays end to end under the real rules in both languages,
// keeps two theories alive into day 2, never shows its truth, and every lie in it can be broken or is caught.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reperbanen } from '../cases/reperbanen.ts';
import { skarvoy } from '../cases/skarvoy.ts';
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

const def = reperbanen;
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

test('reperbanen-post is registered last, valid, a murder, a two-day Plus case', () => {
  const ids = ALL_CASES.map((c) => c.id);
  // W33: Dead Air (kaigata-radio) is the newest release now; Return to Sender comes right before it
  assert.equal(ids[ids.indexOf(def.id) + 1], 'kaigata-radio', 'followed by Dead Air');
  assert.equal(ids.indexOf(def.id), ids.indexOf(skarvoy.id) + 1);
  const r = validateCase(def);
  assert.deepEqual(r.errors, []);
  assert.equal(def.meta.tier, 'plus');
  assert.equal(def.meta.crime, 'murder');
  assert.equal(def.meta.contentStatus, 'final');
  assert.match(def.meta.caseNumber, /^HCID \d{2}-\d{4}$/);
  assert.deepEqual(def.meta.durationMinutes, [45, 70]);
  assert.equal(def.v2!.clock.days, 2);
  assert.equal(def.suspects.length, 4);
  assert.equal(def.truth.killerId, 'gunnar');
  assert.ok(def.v2!.deductions.some((d) => d.kind === 'timeline'));
  assert.ok(def.v2!.deductions.every((d) => tx(d.conclusion, 'en') && tx(d.conclusion, 'tr')), 'every deduction has a short conclusion');
  assert.ok(def.v2!.finale.rounds.filter((r) => r.pair).length >= 2, 'two pair rounds');
  assert.ok(def.v2!.finale.rounds.every((r) => (r.decoys ?? []).length >= 2), 'decoys on every round');
  assert.equal(def.v2!.finale.counter?.afterRound, 'r-rp-opportunity');
  assert.ok(def.analyses.length >= 6, 'lab jobs');
  assert.equal(def.v2!.nightEvents!.filter((n) => n.choice).length, 1, 'a fork after the night');
  for (const f of def.v2!.facts) if (f.time) assert.match(f.time, /^\d{2}:\d{2}$/, f.id);
  for (const s of def.statements) if (s.time) assert.match(s.time, /^\d{2}:\d{2}$/, s.id);
  // the hook, natively in both languages
  assert.match(tx(def.meta.tagline, 'en'), /move/);
  assert.match(tx(def.meta.tagline, 'tr'), /hamle/);
  // art is keyed by suspect, evidence and zone ids: none may collide with another case
  const others = ALL_CASES.filter((c) => c !== def);
  const keys = (c: CaseDefinition) => new Set([...c.suspects.map((s) => s.id), ...c.evidence.map((e) => e.id), ...(c.v2?.scenes ?? []).flatMap((sc) => sc.zones.map((z) => z.id))]);
  const mine = keys(def);
  for (const o of others) for (const id of keys(o)) assert.ok(!mine.has(id), `art key ${id} is also used by ${o.id}`);
  // no one shares a name with anyone in another case
  const names = new Set(others.flatMap((c) => [...c.suspects.map((s) => s.name), ...c.people.map((p) => p.name)]));
  for (const x of [...def.suspects, ...def.people]) assert.ok(!names.has(x.name), `${x.name} already exists`);
});

test('once Dead Air (W33) is closed, a Plus player is offered Return to Sender next; a free player gets its teaser', () => {
  const cat = ALL_CASES.map((c) => ({ id: c.id, tier: c.meta.tier ?? 'free', tutorial: !!c.meta.tutorial } as { id: string; tier: 'free' | 'plus'; tutorial?: boolean; session?: { id: string; status: 'active' | 'closed' } }));
  const closed = (ids: string[]) => cat.map((c) => (ids.includes(c.id) ? { ...c, session: { id: `s-${c.id}`, status: 'closed' as const } } : c)) as never[];
  const tutorial = ALL_CASES.find((c) => c.meta.tutorial)!.id;
  assert.deepEqual(nextCase(closed([tutorial, 'kaigata-radio']), { plus: true, after: tutorial }), { kind: 'case', id: def.id });
  assert.equal(newCaseId(cat as never[]), 'kaigata-radio', 'the "new" badge has moved on to Dead Air');
  const free = ALL_CASES.filter((c) => c.meta.tier === 'free' && !c.meta.tutorial).map((c) => c.id);
  assert.deepEqual(nextCase(closed([tutorial, ...free, 'kaigata-radio']), { plus: false, after: free[free.length - 1] }), { kind: 'teaser', id: def.id });
});

test('the ideal run: a confession with three stars, inside the budget, and doing everything does not fit', () => {
  const r = runPath(def, path);
  assert.deepEqual(r.failures, []);
  const f = r.st.v2!.finale!;
  assert.equal(f.accusedId, 'gunnar');
  assert.equal(f.outcome, 'confession');
  assert.deepEqual(f.stars, { truth: true, proof: true, clock: true });
  assert.ok('s-rp-gunnar-confession' in r.st.statements);
  const budget = totalBudget(def.v2!);
  assert.ok(r.spent >= budget * 0.5 && r.spent <= budget * IDEAL_MAX_SHARE, `ideal ${r.spent}/${budget}`);
  const confirmed = Object.values(r.st.v2!.deductions).filter((d) => d.confirmed).length;
  assert.ok(confirmed >= proofNeeds(def.v2!).deductions);
  assert.ok(!r.st.v2!.deductions['d-rp-figure']?.confirmed, 'the perfect run still skips the side question');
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

test('two theories survive day 1: the carer alone with him in the morning, the grandson in the house at night', () => {
  const { st, s } = upTo((x) => path.indexOf(x) === endDay1);
  // the card is not his and he died before the post: the evening is gone, the morning is open
  for (const d of ['d-rp-pushed', 'd-rp-reply', 'd-rp-morning', 'd-rp-call', 'd-rp-visitor']) assert.ok(s.deductions[d]?.confirmed, d);
  // …but nothing yet says where the card was stamped, who was there at a quarter past eleven, or why
  for (const d of ['d-rp-stamp', 'd-rp-derya', 'd-rp-sindre', 'd-rp-sender', 'd-rp-why']) assert.ok(!s.deductions[d]?.confirmed, d);
  for (const f of ['f-rp-jerzy-machine', 'f-rp-gap', 'f-rp-box-1141', 'f-rp-derya-letter', 'f-rp-bike-gate', 'f-rp-carbon', 'f-rp-pawn']) assert.ok(!(f in s.facts), f);
  // the carer's log is on record and unbroken; the grandson admits the night, not the morning
  assert.equal(st.suspects.derya.tiers['t-visit'], 0, 'the carer still says nine o’clock');
  assert.equal(st.suspects.sindre.tiers['t-night'], 1, 'the grandson admits the back door');
  assert.equal(st.suspects.sindre.tiers['t-morning'], 0, 'the grandson has no morning');
  // the postmaster is a helpful witness whose card "came out of the box" the grandson walked past
  assert.equal(st.suspects.gunnar.tiers['t-card'], 0);
  assert.ok('s-rp-gunnar-box' in st.statements, 'the box story is on record');
  for (const f of ['f-rp-bodil-2140', 'f-rp-counter-stamp']) assert.ok(f in s.facts, f);
  // Gdańsk and the phone company work overnight
  for (const a of ['a-rp-jerzy', 'a-rp-phone']) assert.ok(s.lab.some((j) => j.analysisId === a && !j.collected), a);
});

test('the twist: the card answers a move still sealed on the mat, with the line Halvor called a blunder', () => {
  const d = def.v2!.deductions.find((x) => x.id === 'd-rp-reply')!;
  assert.deepEqual(d.blanks!.find((b) => b.id === 'note')!.accept, ['f-rp-pad-plan', 'f-rp-sindre-blunder'], 'two roads: the notepad, or the grandson');
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(d.prompt, l), /Gunnar|postmaster|müdür|forged|sahte/i, 'the prompt never prints the conclusion');
  // the card and the chess are filed under nobody
  for (const f of ['f-rp-card-re1', 'f-rp-nf4', 'f-rp-pad-plan', 'f-rp-unopened', 'f-rp-counter-stamp']) assert.deepEqual(def.v2!.facts.find((x) => x.id === f)!.about ?? [], [], f);
  // a wrong reading is refused
  const g = upTo((x) => x.do === 'deduce' && x.deduction === 'd-rp-reply');
  assert.notEqual(A.deduce(g.ctx(), 'd-rp-reply', { fills: { move: 'f-rp-nf4', card: 'f-rp-card-re1', note: 'f-rp-pad-plan', who: 'o-tired' } }).outcome, 'confirmed');
  // the postmark is there on day 1, unmarked; it means something only once Gdańsk has shown the other sixty
  const card = def.evidence.find((e) => e.id === 'ev-rp-card')!.body!;
  assert.ok(card.some((l) => tx(l, 'en').includes('{{?f-rp-counter-stamp|')));
  assert.deepEqual(def.v2!.deductions.find((x) => x.id === 'd-rp-stamp')!.requires, { deductions: ['d-rp-reply'], facts: ['f-rp-jerzy-machine'] });
});

test('the red herrings: the grandson and the carer look guilty and are cleared; wrong accusations are thrown out, then wrongful', () => {
  // the grandson's clearing needs his morning, which his mother gives away
  const ds = def.v2!.deductions.find((x) => x.id === 'd-rp-sindre')!;
  assert.deepEqual(ds.blanks!.find((b) => b.id === 'pawn')!.accept, ['f-rp-pawn']);
  const morning = def.suspects.find((s) => s.id === 'sindre')!.topics.find((t) => t.id === 't-morning')!;
  assert.deepEqual(morning.tiers[0].claims![0].breaks![0].by, ['f-rp-sindre-rang']);
  for (const [first, second] of [['sindre', 'derya'], ['derya', 'ingrid'], ['ingrid', 'sindre']]) {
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

test('the counter-move: he lays down the neighbour’s “every Thursday”; the bike at the gate rebuts it', () => {
  let g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'gunnar');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-rp-sender').outcome, 'won');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-rp-bike-gate').outcome, 'counter_won');
  // the deduction that says "at number 14" answers it as well (PLAYTEST_V13)
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'gunnar');
  A.finaleAnswer(g.ctx(), 'f-rp-gap');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-rp-sender').outcome, 'counter_won');
  g = upTo((x) => x.do === 'finale');
  A.finaleStart(g.ctx(), 'gunnar');
  A.finaleAnswer(g.ctx(), 'd-rp-sender');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-rp-bodil-2140').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-rp-bodil-2140').outcome, 'counter_lost');
  const rs = g.st.v2!.finale!.rounds[0];
  assert.equal(rs.result, 'lost');
  assert.equal(rs.overturned, true);
  // the two-piece round: the conclusion alone is half; another conclusion is not the second piece
  assert.equal(A.finaleAnswer(g.ctx(), 'd-rp-pushed').outcome, 'half');
  assert.equal(A.finaleAnswer(g.ctx(), 'd-rp-morning').outcome, 'retry');
  assert.equal(A.finaleAnswer(g.ctx(), 'f-rp-grip-hands').outcome, 'won');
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
  // second routes: the daughter's and the postmaster's first stories are on record from the papers
  const rec = def.v2!.facts.filter((f) => f.records?.length).flatMap((f) => f.records!);
  for (const x of ['s-rp-ingrid-call', 's-rp-gunnar-box']) assert.ok(rec.includes(x), x);
});

test('the postmaster on day 1: the box story breaks on the reading of the card, and the stamping story is caught for free', () => {
  const g = upTo((x) => x.do === 'interview' && x.suspect === 'gunnar');
  A.interviewStart(g.ctx(), 'gunnar');
  A.openTopic(g.ctx(), 'gunnar', 't-card');
  const p = g.s.interviews.gunnar.patience;
  assert.equal(A.present(g.ctx(), 'gunnar', 'c-rp-gunnar-box', 'f-rp-bodil-2140').outcome, 'wrong');
  assert.equal(g.s.interviews.gunnar.patience, p - 1);
  assert.equal(A.present(g.ctx(), 'gunnar', 'c-rp-gunnar-box', 'd-rp-reply').outcome, 'break');
  assert.equal(g.st.suspects.gunnar.tiers['t-card'], 1, 'someone else posted it; he only stamped it');
  // day 2: Gdańsk's shoebox catches "I always stamp his cards" for nothing
  const h = upTo((x) => x.do === 'interview' && x.suspect === 'gunnar' && path.indexOf(x) > endDay1);
  A.interviewStart(h.ctx(), 'gunnar');
  A.present(h.ctx(), 'gunnar', 'c-rp-gunnar-box', 'd-rp-stamp');
  const before = h.s.minute;
  const c = A.present(h.ctx(), 'gunnar', 'c-rp-gunnar-always', 'f-rp-jerzy-machine');
  assert.equal(c.outcome, 'caught');
  assert.equal(c.cost, 0);
  assert.equal(h.s.minute, before, 'being right costs no time');
});

// PLAYTEST_V13: the hall phone's redial (day 1, on the scene) breaks the carer's "nine o'clock" as well as the phone
// company's list, so a player who did not send the call list on day 1 can still clear her on day 2; the daughter's lie
// never knows what was in a letter nobody opened; a slow day 1 still leaves room for Gdańsk and the round on day 2
test('playtest V13: the redial breaks the carer’s log, the daughter never names the knight, day 2 survives a late Gdańsk', () => {
  // in the hall on day 1, the phone already looked at
  const g = upTo((x) => x.do === 'deduce' && x.deduction === 'd-rp-call');
  A.detail(g.ctx(), 'z-rp-phone', 'dt-rp-redial');
  assert.ok('f-rp-last-dialled' in g.s.facts);
  A.interviewStart(g.ctx(), 'derya');
  A.openTopic(g.ctx(), 'derya', 't-visit');
  assert.equal(A.present(g.ctx(), 'derya', 'c-rp-derya-log', 'f-rp-last-dialled').outcome, 'break');
  assert.equal(g.st.suspects.derya.tiers['t-visit'], 1, 'she came at a quarter to eleven');
  // nobody read Jerzy's letter: the daughter's invented call cannot know his move
  const ingrid = def.suspects.find((x) => x.id === 'ingrid')!;
  for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(ingrid.topics.find((t) => t.id === 't-call')!.tiers[0].line, l), /knight|atı/i);
  // the labs that gate day 2 (Gdańsk, then the round) fit inside one day even when Gdańsk is only sent on day 2 at nine
  const mins = (id: string) => def.analyses.find((a) => a.id === id)!.v2!.minutes!;
  assert.ok(mins('a-rp-jerzy') + mins('a-rp-scanner') <= 6 * 60, 'Gdańsk + Posten within six hours');
});

test('the night fork: the stove rail overnight, or the morning round beside the postmaster; both lead on', () => {
  const n = def.v2!.nightEvents!.find((x) => x.id === 'n1-rp-fork')!;
  assert.equal(n.choice!.options[0].lab, 'a-rp-fender');
  const walk = upTo((x) => x.do === 'nightChoice');
  const e = A.nightChoice(walk.ctx(), 'fk-rp-round');
  assert.equal(e.cost, 120);
  assert.ok('ev-rp-ride' in walk.st.evidence);
  const body = def.evidence.find((x) => x.id === 'ev-rp-ride')!.body!;
  const li = body.findIndex((l) => markedFacts(tx(l, 'en')).includes('f-rp-bodil-nowave'));
  A.collect(walk.ctx(), 'ev-rp-ride', `${li}.0`);
  assert.ok('f-rp-bodil-nowave' in walk.s.facts, 'the neighbour says he rode past her on Thursday');
  assert.ok(def.v2!.finale.counter!.accept.includes('f-rp-bodil-nowave'), '…which answers the counter-move too');
  for (const o of n.choice!.options) for (const l of ['en', 'tr'] as const) assert.doesNotMatch(tx(o.text, l), /right|wrong|doğru|yanlış/i);
});

test('the confession: one image of the act, the personal truth, the loss — and no lawyer', () => {
  for (const l of ['en', 'tr'] as const) {
    const line = tx(def.v2!.finale.confession.line, l);
    assert.doesNotMatch(line, /lawyer|solicitor|avukat/i);
    assert.match(line, l === 'en' ? /paper knife/ : /kâğıt bıçağı/);
    assert.match(line, l === 'en' ? /never once looked at the game/ : /oyuna bir kez bile bakmadım/);
    assert.ok(line.split(/\s+/).length <= 80, 'short enough for the screen');
  }
});

test('the view never contains the truth: not at the start, not at the end of day 1, not in the finale', () => {
  const secrets = [
    'killerId', 'truthful', '"accept"', '"breaks"', '"press":{', '"outlier"', '"order"', 'idealPath', 'innocents', 'actualWhereabouts',
    'narrative', 'motiveId', '"assist"', 'toTier', 'children’s birthday money', 'doğum günü harçlığıyla',
  ];
  const check = (json: string, extra: string[] = []) => { for (const x of [...secrets, ...extra]) assert.ok(!json.includes(x), `view leaks ${x}`); };
  const st = newSessionState(def, 'h', 0);
  check(JSON.stringify(projectV2(def, st, 'x')), ['f-rp-gunnar-took', 'Solbakken', 'steamed', '"k1","k2"']);
  check(JSON.stringify(projectV2(def, st, 'x', undefined, [], 'tr')), ['buharla']);
  const mid = upTo((x) => path.indexOf(x) === endDay1);
  check(JSON.stringify(projectV2(def, mid.st, 'x')), ['f-rp-gunnar-took', 'Group Security', 'M.S. 500']);
  const pre = upTo((x) => x.do === 'finale');
  A.finaleStart(pre.ctx(), 'gunnar');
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
