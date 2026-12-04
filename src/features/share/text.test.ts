// Wave 19 (stream S): the share text builders and the card layout (pure; node:test).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clockSpent, dailyCard, dailyCells, dailyText, verdictCard, verdictLine, verdictText, type VerdictShareInput } from './text.ts';
import { CARD_SIZE, layoutDaily, layoutVerdict, printed, wrap } from './layout.ts';

const base: VerdictShareInput = {
  locale: 'en', caseId: 'fennick-yard', title: 'Ash and Glaze', caseNumber: 'HCID 41-1004', offence: 'arson',
  outcome: 'charged', culpritCorrect: true, stars: { truth: true, proof: false, clock: true }, day: 2, days: 3, elapsed: 615,
  rank: 'Detective', link: 'https://indicia.example/case/fennick-yard',
};

test('the verdict one-liner names the kind of culprit, never a person', () => {
  assert.equal(verdictLine(base), 'Named the arsonist on day 2');
  assert.equal(verdictLine({ ...base, locale: 'tr' }), '2. günde kundakçıyı buldum');
  assert.equal(verdictLine({ ...base, offence: 'murder', outcome: 'confession' }), 'Got a confession on day 2');
  assert.equal(verdictLine({ ...base, culpritCorrect: false, outcome: 'charged' }), 'Charged the wrong person on day 2');
  assert.equal(verdictLine({ ...base, locale: 'tr', offence: 'theft', day: 3 }), '3. günde hırsızı buldum');
});

test('the verdict text: title, line with stars, invite and link', () => {
  assert.equal(verdictText(base), 'Indicia · Ash and Glaze\nNamed the arsonist on day 2 · ★☆★ 2/3\nCan you close it faster? https://indicia.example/case/fennick-yard');
  const card = verdictCard({ ...base, locale: 'tr' });
  assert.equal(card.eyebrow, 'DOSYA KAPANDI');
  assert.equal(card.starsLabel, '3 yıldızdan 2');
  assert.deepEqual(card.stats.map((s) => s.v), ['2/3', '10 sa 15 dk', 'Detective']);
  assert.equal(clockSpent(45, 'en'), '45 min');
  assert.equal(clockSpent(120, 'en'), '2 h');
});

test('daily cells: misses, the hit, empty slots; a failed day ends red', () => {
  assert.deepEqual(dailyCells({ picks: [false, true], maxAttempts: 3, solved: true }), ['miss', 'hit', 'empty']);
  assert.deepEqual(dailyCells({ picks: [false, false, false], maxAttempts: 3, solved: false }), ['miss', 'miss', 'fail']);
  const card = dailyCard({ locale: 'tr', number: 41, solved: true, picks: [false, true], maxAttempts: 3, proof: true, seconds: 130, streak: 5, link: 'x/daily' });
  assert.equal(card.status, 'ÇÖZÜLDÜ');
  assert.deepEqual(card.stats.map((s) => s.v), ['2/3', '2 dk', '5 gün']);
  assert.equal(dailyText('Indicia #41 🔎🟩⭐ · 2 dk · 🔥5', 'https://a.b/daily'), 'Indicia #41 🔎🟩⭐ · 2 dk · 🔥5\nhttps://a.b/daily');
});

test('layouts stay inside the canvas and wrap long titles to two lines', () => {
  assert.equal(wrap('A very long case title that will not fit on one line at all', 'serif', 104, 920, 2).length, 2);
  for (const format of ['story', 'square'] as const) {
    const { w, h } = CARD_SIZE[format];
    const ops = [...layoutVerdict(verdictCard(base), format, { w: 900, h: 1200 }), ...layoutDaily(dailyCard({ locale: 'en', number: 3, solved: false, picks: [false, false, false], maxAttempts: 3, streak: 0, link: 'l' }), format)];
    for (const o of ops) {
      if (o.k === 'text') assert.ok(o.x >= 0 && o.x <= w && o.y > 0 && o.y <= h, `${format}: "${o.text}" at ${o.x},${o.y}`);
    }
    assert.ok(printed(ops).includes('INDICIA'));
  }
});

// W30-G: the exported card keeps its own copy of the palette (no React Native in the layout); it must not drift again
test('share card palette matches the theme tokens', async () => {
  const { C } = await import('./layout.ts');
  const { color, material } = await import('../../theme/tokens.ts');
  for (const [k, v] of Object.entries(C)) {
    const want = k === 'typed' ? material.typed : (color as Record<string, string>)[k];
    assert.equal(v, want, `C.${k}`);
  }
});
