// W37-C: content fairness and dynamics (DYNAMICS_AUDIT §3, package C). The data must not give the culprit away
// (cast order, patience, reliability stamps), every full case carries slips and night forks with consequences, the
// tutorial's text points at the right control, a follow-up about Jonas's copy is in scope once he has told you, and
// the free path climbs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ALL_CASES } from '../cases/index.ts';
import { catalogueTells, metaTells } from './validate.ts';
import { dynamicsErrors, exhaustive, forkOnlyFacts, reachableStage, runPath } from './v2/validate.ts';
import { claimsOf } from './v2/state.ts';
import { newSessionState } from './state.ts';
import * as A from './v2/actions.ts';
import { classifyOffline } from './matcher.ts';
import { tx } from './i18n.ts';
import { COMPOSURE_STEPS } from './interrogation.ts';
import type { CaseDefinition, ClaimDef, Locale } from './types.ts';

const FULL = ALL_CASES.filter((c) => !c.meta.tutorial);
const byId = (id: string) => ALL_CASES.find((c) => c.id === id)!;
const mutate = (def: CaseDefinition, fn: (d: CaseDefinition) => void) => { const d = structuredClone(def); fn(d); return d; };
const slipsOf = (def: CaseDefinition) => def.suspects.flatMap((s) => s.topics.flatMap((t) => t.tiers.flatMap((_x, i) =>
  claimsOf(s, t, i).filter((c) => c.slip).map((c) => ({ suspect: s, topic: t, tier: i, claim: c as ClaimDef & { slip: NonNullable<ClaimDef['slip']> } })))));

// ── C1: cast order
test('C1: the culprit is never first in the cast, and its place varies across the catalogue', () => {
  for (const def of ALL_CASES) assert.notEqual(def.suspects[0].id, def.truth.killerId, `${def.id}: the lineup's No. 1 is the culprit`);
  assert.equal(byId('first-watch').suspects[0].id, 'nils', 'the tutorial lists Nils first');
  const positions = new Set(FULL.map((c) => c.suspects.findIndex((s) => s.id === c.truth.killerId)));
  assert.ok(positions.size >= 3, `positions used: ${[...positions].map((p) => p + 1).join(', ')}`);
  assert.deepEqual(catalogueTells(ALL_CASES), []);
  // the rules catch it coming back
  const kessler = byId('kessler-workshop');
  const first = mutate(kessler, (d) => { d.suspects.sort((a) => (a.id === d.truth.killerId ? -1 : 1)); });
  assert.ok(metaTells(first).some((e) => e.startsWith('cast order')));
  const habit = ALL_CASES.map((c) => mutate(c, (d) => { const k = d.suspects.findIndex((s) => s.id === d.truth.killerId); const [x] = d.suspects.splice(k, 1); d.suspects.splice(1, 0, x); }));
  assert.ok(catalogueTells(habit).length > 0, 'the culprit always second is a habit too');
});

// ── C2: patience
test('C2: no case makes the culprit the one suspect with the fewest patience pips; patience stays 3–5', () => {
  for (const def of ALL_CASES) {
    const p = (id: string) => def.suspects.find((s) => s.id === id)!.v2?.patience ?? 4;
    const others = def.suspects.filter((s) => s.id !== def.truth.killerId).map((s) => p(s.id));
    assert.ok(!others.every((x) => x > p(def.truth.killerId)), `${def.id}: culprit ${p(def.truth.killerId)} vs ${others.join('/')}`);
    for (const s of def.suspects) assert.ok(p(s.id) >= 3 && p(s.id) <= 5, `${def.id}/${s.id}: patience ${p(s.id)}`);
  }
  const nordbad = byId('nordbad-pier');
  const low = mutate(nordbad, (d) => { for (const s of d.suspects) s.v2 = { ...s.v2, patience: s.id === d.truth.killerId ? 3 : 4 }; });
  assert.ok(metaTells(low).some((e) => e.startsWith('patience')));
});

// ── C3: reliability
test('C3: every witness statement is unverified and nothing is stamped questionable', () => {
  let statements = 0;
  for (const def of ALL_CASES) for (const e of def.evidence) {
    assert.notEqual(e.reliability, 'questionable', `${def.id}/${e.id}`);
    if (e.kind === 'testimony') { statements++; assert.equal(e.reliability, 'unverified', `${def.id}/${e.id}`); }
  }
  assert.ok(statements >= 15, `${statements} statements`);
  const kaigata = byId('kaigata-radio');
  const back = mutate(kaigata, (d) => { d.evidence.find((e) => e.id === 'ev-lr-oda1')!.reliability = 'questionable'; });
  assert.ok(metaTells(back).some((e) => e.includes('ev-lr-oda1')));
  for (const def of ALL_CASES) assert.deepEqual(metaTells(def), [], def.id);
});

// ── C4: slips
test('C4: every full case has a slip on the culprit and one on an innocent; 16+ in all, each reachable and native', () => {
  let total = 0;
  for (const def of FULL) {
    const slips = slipsOf(def);
    total += slips.length;
    const k = def.truth.killerId;
    assert.ok(slips.some((x) => x.suspect.id === k && ['strained', 'breaking'].includes(x.claim.slip.at)), `${def.id}: culprit slip`);
    assert.ok(slips.some((x) => x.suspect.id !== k && ['uneasy', 'strained'].includes(x.claim.slip.at)), `${def.id}: innocent slip`);
    for (const x of slips) {
      const line = x.claim.slip.line;
      for (const l of ['en', 'tr', 'de'] as Locale[]) assert.ok(typeof line !== 'string' && line[l]?.trim(), `${x.claim.id}: ${l}`);
      assert.ok(x.claim.slip.facts === undefined || x.claim.slip.facts.length <= 1, `${x.claim.id}: at most one fact`);
      const order = ['composed', 'uneasy', 'strained', 'breaking'];
      assert.ok(order.indexOf(reachableStage(def, x.suspect.id, x.topic.id, x.tier)) >= order.indexOf(x.claim.slip.at), `${x.claim.id}: stage reachable`);
    }
    assert.deepEqual(dynamicsErrors(def), [], def.id);
  }
  assert.ok(total >= 16, `${total} slips`);
});

test('C4: the slip rules catch an unreachable stage, a slip that is the only route to a fact, and a case without slips', () => {
  const nordbad = byId('nordbad-pier');
  // Marit has one break: "breaking" is out of reach while her swim is still heard
  const tooHigh = mutate(nordbad, (d) => { slipsOf(d).find((x) => x.claim.id === 'c-nb-marit-swim')!.claim.slip.at = 'breaking'; });
  assert.ok(dynamicsErrors(tooHigh).some((e) => e.includes('c-nb-marit-swim') && e.includes('only reach')));
  const only = mutate(nordbad, (d) => {
    d.v2!.facts.push({ id: 'f-test-only', text: { en: 'x', tr: 'x', de: 'x' } });
    slipsOf(d).find((x) => x.claim.id === 'c-nb-marit-swim')!.claim.slip.facts = ['f-test-only'];
  });
  assert.ok(dynamicsErrors(only).some((e) => e.includes('no other source')));
  const none = mutate(nordbad, (d) => { for (const x of slipsOf(d)) delete (x.claim as ClaimDef).slip; });
  assert.ok(dynamicsErrors(none).some((e) => e.startsWith('slips: a full case needs a slip on the culprit')));
});

// Behaviour (package A, A3): pressing the claim at its stage yields the slip once. Runs once A's engine reads slips.
const ENGINE = readFileSync(new URL('./v2/actions.ts', import.meta.url), 'utf8');
const ENGINE_SLIPS = /\.slip\b/.test(ENGINE);
const ENGINE_OPENINGS = /openingIf/.test(ENGINE);

for (const def of FULL) {
  test(`C4: ${def.id}: pressing at the slip's stage yields it (needs W37-A)`, { skip: ENGINE_SLIPS ? false : 'W37-A slips not merged yet' }, () => {
    for (const x of slipsOf(def)) {
      const st = newSessionState(def, 'sim', 0);
      st.v2!.sim = true;
      const ss = st.suspects[x.suspect.id];
      const stage = ['uneasy', 'strained', 'breaking'].indexOf(x.claim.slip.at);
      ss.stress = COMPOSURE_STEPS[stage];
      ss.tiers[x.topic.id] = x.tier;
      let now = 1;
      const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'en' });
      A.interviewStart(ctx(), x.suspect.id);
      const ev = A.press(ctx(), x.suspect.id, x.claim.id);
      assert.equal(ev.slip, true, `${x.claim.id}: slip`);
      assert.ok(ev.line?.text.includes(tx(x.claim.slip.line, 'en')), `${x.claim.id}: the slip's line`);
      for (const f of x.claim.slip.facts ?? []) assert.ok(f in st.v2!.facts, `${x.claim.id}: ${f}`);
    }
  });
}

// ── C5: forks
test('C5: every night fork grants a world fact per option, and the road that costs the morning reaches someone', () => {
  let forks = 0;
  for (const def of ALL_CASES) {
    const readers = new Set(def.suspects.flatMap((s) => (s.v2?.openingIf ?? []).flatMap((o) => o.requires.facts ?? [])));
    for (const n of def.v2!.nightEvents ?? []) {
      if (!n.choice) continue;
      forks++;
      const own = n.choice.options.map((o) => (o.grants?.facts ?? []).filter((f) => !n.choice!.options.some((x) => x !== o && x.grants?.facts?.includes(f))));
      own.forEach((list, i) => assert.ok(list.length >= 1, `${def.id}/${n.choice!.options[i].id}: a world fact of its own`));
      n.choice.options.forEach((o, i) => { if ((o.minutes ?? 0) > 0) assert.ok(own[i].some((f) => readers.has(f)), `${def.id}/${o.id}: someone reacts`); });
    }
  }
  assert.equal(forks, 11, 'Kessler ×2, Fennick ×2, Skarnes, Meteorite, Nordbad, Skarvøy ×2, Reperbanen, Kaigata');
});

test('C5: the fork rules catch a fork that only trades minutes, and a chase nobody notices', () => {
  const kaigata = byId('kaigata-radio');
  const flat = mutate(kaigata, (d) => { for (const o of d.v2!.nightEvents!.find((n) => n.choice)!.choice!.options) o.grants = { facts: ['f-w-lr-signed'] }; });
  assert.ok(dynamicsErrors(flat).some((e) => e.includes('world fact of its own')));
  const deaf = mutate(kaigata, (d) => { for (const s of d.suspects) if (s.v2) delete s.v2.openingIf; });
  assert.ok(dynamicsErrors(deaf).some((e) => e.includes('changes nothing in the world')));
});

test('C5: both roads of every fork still leave the case solvable (every finale round answerable)', () => {
  for (const def of ALL_CASES) {
    const f = def.v2!.finale;
    for (const n of def.v2!.nightEvents ?? []) {
      if (!n.choice) continue;
      for (const o of n.choice.options) {
        const ex = exhaustive(def, undefined, { forks: { [n.id]: o.id } });
        const s = ex.st.v2!;
        const reach = (a: string) => a in s.facts || a in ex.st.evidence || !!s.deductions[a]?.confirmed;
        for (const r of f.rounds) {
          assert.ok(r.accept.some(reach), `${def.id} ${o.id}: round ${r.id}`);
          if (r.pair) assert.ok(r.pair.accept.some(reach), `${def.id} ${o.id}: round ${r.id} pair`);
        }
        if (f.counter) assert.ok(f.counter.accept.some(reach), `${def.id} ${o.id}: counter`);
        // the road's own world fact is in the notebook
        assert.ok((o.grants?.facts ?? []).every((x) => x in s.facts), `${def.id} ${o.id}: world fact granted`);
      }
    }
  }
});

test('C5: with the fork consequences in place, every ideal path still ends in a three-star confession', () => {
  for (const def of ALL_CASES) {
    const r = runPath(def, def.v2!.idealPath);
    const fin = r.st.v2!.finale!;
    assert.deepEqual(r.failures, [], def.id);
    assert.equal(fin.outcome, 'confession', def.id);
    assert.deepEqual(fin.stars, { truth: true, proof: true, clock: true }, def.id);
  }
});

test('C5: world facts that only a fork grants are known as such (the validator checks them through the fork rules)', () => {
  const kessler = byId('kessler-workshop');
  const only = forkOnlyFacts(kessler);
  for (const id of ['f-w-volvo-quiet', 'f-w-volvo-watched', 'f-w-geneva-fax', 'f-w-geneva-rang']) assert.ok(only.has(id), id);
  assert.ok(!only.has('f-jonas-told'), 'a fact with an interview source is not fork-only');
});

// Behaviour (package A, A6): the chased road changes the next morning's opening. Runs once A's engine reads openingIf.
test('C5: Kessler, Clara the morning after "go tonight": the lawyer line and one patience fewer (needs W37-A)', { skip: ENGINE_OPENINGS ? false : 'W37-A openingIf not merged yet' }, () => {
  const def = byId('kessler-workshop');
  for (const [option, expectLine] of [['fk-tonight', true], ['fk-morning', false]] as const) {
    const st = newSessionState(def, 'sim', 0);
    st.v2!.sim = true;
    let now = 1;
    const ctx = (): A.Ctx => ({ def, st, now: now++, locale: 'en' });
    const n = def.v2!.nightEvents!.find((x) => x.id === 'n1-volvo')!;
    A.applyForkOption(ctx(), n, n.choice!.options.find((o) => o.id === option)!);
    const ev = A.interviewStart(ctx(), 'clara');
    const clara = def.suspects.find((s) => s.id === 'clara')!;
    const lawyer = tx(clara.v2!.openingIf!.find((o) => o.requires.facts?.includes('f-w-volvo-watched'))!.line, 'en');
    assert.equal(ev.line?.text === lawyer, expectLine, option);
    assert.equal(ev.patience, (clara.v2?.patience ?? 4) - (expectLine ? 1 : 0), option);
  }
});

// ── C6: text and follow-ups
test('C6: the tutorial confirm text points at the door, not a gavel (EN/TR/DE)', () => {
  const fw = byId('first-watch');
  const texts = fw.v2!.deductions.map((d) => d.confirmText);
  const all = texts.flatMap((t) => (typeof t === 'string' ? [t] : [t.en, t.tr ?? '', t.de ?? ''])).join('\n');
  assert.doesNotMatch(all, /gavel|tokmak|Richterhammer/i);
  assert.match(all, /the door, top right/);
  assert.match(all, /sağ üstteki kapı/);
  assert.match(all, /die Tür, oben rechts/);
});

test('C6: once Jonas has told you about the 22:43 call, "why did Clara want a copy?" opens the copy (EN/TR/DE)', () => {
  const def = byId('kessler-workshop');
  const idx = def.v2!.idealPath.findIndex((s) => s.do === 'present' && s.claim === 'c-jonas-missed');
  assert.ok(idx > 0);
  const jonas = def.suspects.find((s) => s.id === 'jonas')!;
  for (const [locale, q] of [['en', 'Why did Clara want a copy?'], ['tr', 'Clara neden kopya istedi?'], ['de', 'Warum wollte Clara eine Kopie?']] as const) {
    const run = runPath(def, def.v2!.idealPath.slice(0, idx + 1));
    assert.deepEqual(run.failures, []);
    assert.ok('f-jonas-told' in run.st.v2!.facts, 'Jonas told you');
    let now = 1000;
    const ev = A.ask({ def, st: run.st, now: now++, locale }, 'jonas', q, classifyOffline(jonas, q));
    assert.equal(ev.outcome, 'opened', `${locale}: ${q}`);
    assert.equal(run.st.suspects.jonas.tiers['t-copy'], 0, locale);
  }
  // before the call is heard, the copy is out of scope
  const st = newSessionState(def, 'sim', 0);
  st.v2!.sim = true;
  const ctx: A.Ctx = { def, st, now: 1, locale: 'en' };
  assert.equal(A.topicAvailable(ctx, jonas, jonas.topics.find((t) => t.id === 't-copy')!), false);
});

// ── C7: the curve
test('C7: the free path climbs: First Watch, First Snow, the Kessler Workshop, then the Plus cases', () => {
  const free = ALL_CASES.filter((c) => c.meta.tier === 'free').map((c) => c.id);
  assert.deepEqual(free, ['first-watch', 'nordbad-pier', 'kessler-workshop']);
  const firstPlus = ALL_CASES.findIndex((c) => c.meta.tier === 'plus');
  assert.ok(ALL_CASES.slice(firstPlus).every((c) => c.meta.tier === 'plus'), 'Plus after the free path');
  assert.equal(ALL_CASES[ALL_CASES.length - 1].id, 'kaigata-radio', 'the newest Plus case stays last');
});
