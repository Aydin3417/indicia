// W22 (stream B): the Case Board (src/features/board/model.ts) is built only from what the player has found. For every
// case, at several points along its ideal path, in both languages and both assist levels: no card, string or timeline
// note names an unfound fact, an unfound item, a hidden question or a closed place; Detective play draws no "auto"
// strings (only confirmed deductions and lies the player caught); the layout is deterministic and cards in a column
// never overlap. (Lives under server/ because it replays the case files; the builder it tests is client code.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CASES } from '../cases/index.ts';
import type { CaseDefinition, Locale } from './types.ts';
import { projectV2 } from './v2/projection.ts';
import { runPath } from './v2/validate.ts';
import { tx } from './i18n.ts';
import { buildBoard, focusSet, type Board } from '../../src/features/board/model.ts';

const LOCALES: Locale[] = ['en', 'tr'];

/** The ideal path up to the finale, cut at a share of its steps. */
function at(def: CaseDefinition, share: number) {
  const path = def.v2!.idealPath;
  const end = path.findIndex((s) => s.do === 'finale');
  const steps = path.slice(0, Math.round((end < 0 ? path.length : end) * share));
  const r = runPath(def, steps);
  assert.deepEqual(r.failures, [], `${def.id} @${share}`);
  return r.st;
}

const texts = (b: Board) => [
  ...b.cards.flatMap((c) => [c.title, c.body ?? '', c.meta ?? '', c.tag ?? '']),
  ...b.timeline.slots.flatMap((s) => s.facts.map((f) => f.text)),
];

for (const def of ALL_CASES) {
  test(`board of ${def.id}: nothing unfound leaks, at every stage, both languages and assist levels`, () => {
    const v2 = def.v2!;
    for (const share of [0, 0.3, 0.6, 1]) {
      const st = at(def, share);
      const s = st.v2!;
      for (const level of ['guided', 'detective'] as const) {
        s.assist = { [st.hostId]: level };
        for (const locale of LOCALES) {
          const view = projectV2(def, st, 'sess', st.hostId, [], locale);
          const b = buildBoard(view);
          const where = `${def.id} @${share} ${level} ${locale}`;
          const found = new Set(Object.keys(s.facts));
          const held = new Set(Object.keys(st.evidence));
          const visibleDed = new Set(view.deductions.map((d) => d.id));
          const openPlaces = new Set(view.map.places.map((p) => p.id));
          for (const c of b.cards) {
            if (c.kind === 'fact') assert.ok(found.has(c.ref), `${where}: unfound fact ${c.ref}`);
            if (c.kind === 'evidence') assert.ok(held.has(c.ref), `${where}: unfound item ${c.ref}`);
            if (c.kind === 'deduction') assert.ok(visibleDed.has(c.ref), `${where}: hidden question ${c.ref}`);
            if (c.kind === 'place') assert.ok(openPlaces.has(c.ref), `${where}: closed place ${c.ref}`);
            if (c.kind === 'contradiction') {
              const cs = s.claims[c.ref];
              assert.ok(cs?.broken || cs?.caught, `${where}: a claim the player did not catch: ${c.ref}`);
            }
            if (c.kind === 'deduction' && c.status === 'confirmed') assert.ok(s.deductions[c.ref]?.confirmed, `${where}: ${c.ref} shown confirmed`);
          }
          for (const sl of b.timeline.slots) for (const f of sl.facts) assert.ok(found.has(f.id), `${where}: timeline leaks ${f.id}`);
          // the words of unfound facts and unheld items appear nowhere on the board
          const all = texts(b);
          const foundTexts = new Set(view.notebook.facts.map((f) => f.text));
          for (const f of v2.facts) {
            if (found.has(f.id)) continue;
            const t = tx(f.text, locale);
            if (t.length < 24 || foundTexts.has(t)) continue;
            assert.ok(!all.some((x) => x.includes(t)), `${where}: unfound fact text "${t}"`);
          }
          const heldNames = new Set(view.notebook.evidence.map((e) => e.name));
          for (const e of def.evidence) {
            if (held.has(e.id)) continue;
            const n = tx(e.name, locale);
            if (heldNames.has(n)) continue;
            assert.ok(!b.cards.some((c) => c.title === n), `${where}: unheld item "${n}"`);
          }
          // every string ends on two cards that are on the board
          const ids = new Set(b.cards.map((c) => c.id));
          for (const l of b.links) assert.ok(ids.has(l.from) && ids.has(l.to), `${where}: dangling string ${l.id}`);
          // Detective: only the player's own work is strung
          if (level === 'detective') {
            for (const l of b.links) {
              assert.equal(l.auto, false, `${where}: auto string ${l.id}`);
              assert.ok(l.kind === 'support' || l.kind === 'refutes', `${where}: ${l.kind} string in Detective`);
              if (l.kind === 'support') {
                const d = b.cards.find((c) => (c.id === l.from || c.id === l.to) && c.kind === 'deduction');
                assert.equal(d?.status, 'confirmed', `${where}: string from an open question`);
              }
            }
          } else {
            for (const l of b.links) if (l.kind === 'support') assert.ok(s.deductions[b.cards.find((c) => c.id === l.from)!.ref]?.confirmed, `${where}: support from an open question`);
          }
          // cards hanging in one column never overlap
          const byCol = new Map<number, typeof b.cards>();
          for (const c of b.cards) if (c.kind !== 'deduction') byCol.set(c.x, [...(byCol.get(c.x) ?? []), c]);
          for (const [, col] of byCol) {
            const sorted = [...col].sort((a, c) => a.y - c.y);
            for (let i = 1; i < sorted.length; i++) assert.ok(sorted[i].y >= sorted[i - 1].y + sorted[i - 1].h, `${where}: ${sorted[i - 1].id} overlaps ${sorted[i].id}`);
          }
          // deterministic
          assert.deepEqual(buildBoard(view), b, `${where}: not deterministic`);
        }
      }
      s.assist = undefined;
    }
  });
}

test('the board grows: more cards mid-case than at the start, strings once deductions are confirmed', () => {
  for (const def of ALL_CASES) {
    const early = buildBoard(projectV2(def, at(def, 0), 'x'));
    const late = buildBoard(projectV2(def, at(def, 1), 'x'));
    assert.ok(late.cards.length > early.cards.length, def.id);
    assert.ok(late.links.some((l) => l.kind === 'support'), `${def.id}: no deduction strings late in the case`);
    // a late board stays a board: 40+ cards fit a deterministic grid no wider than its columns
    assert.ok(late.width <= 44 * 2 + 12 * 184, `${def.id}: board too wide (${late.width})`);
  }
});

test('focus on a suspect lights their own cards and the strings that touch them', () => {
  const def = ALL_CASES.find((c) => c.id === 'kessler-workshop') ?? ALL_CASES[0];
  const b = buildBoard(projectV2(def, at(def, 1), 'x'));
  const sus = def.suspects[0].id;
  const f = focusSet(b, sus);
  assert.ok(f.cards.has(`suspect:${sus}`));
  for (const id of f.links) {
    const l = b.links.find((x) => x.id === id)!;
    assert.ok(f.cards.has(l.from) && f.cards.has(l.to));
  }
});
