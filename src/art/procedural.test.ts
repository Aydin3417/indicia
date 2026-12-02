// W20-A: the code-drawn stand-ins are deterministic, well formed and keep every tappable spot on its drawing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bustSvg, caseLook, coverSvg, detailSvg, planSvg, svgDataUri, type PlanScene } from './procedural/index.ts';

const STAGES = ['composed', 'uneasy', 'strained', 'breaking'] as const;
const wellFormed = (svg: string) => {
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="[-\d. ]+"/);
  assert.ok(svg.endsWith('</svg>'));
  assert.ok(!/NaN|undefined|Infinity/.test(svg), 'no broken numbers');
  // every gradient / clip it points at is defined in the same drawing
  for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes(`id="${id}"`), `missing def ${id}`);
};

const gallery: PlanScene = {
  locationId: 'loc-mt-gallery',
  name: 'The meteorite gallery',
  plan: [
    { t: 'wall', x1: 0.04, y1: 0.06, x2: 0.96, y2: 0.06 }, { t: 'wall', x1: 0.96, y1: 0.06, x2: 0.96, y2: 0.94 },
    { t: 'rect', x: 0.3, y: 0.3, w: 0.4, h: 0.3, label: 'CASES 1–14' }, { t: 'door', x: 0.04, y: 0.8, r: 0.07, angle: 0 },
    { t: 'body', x: 0.55, y: 0.25, angle: 0 }, { t: 'text', x: 0.82, y: 0.03, text: 'QUAY →' },
  ],
  zones: [
    { id: 'z-a', label: 'Cases', shape: { kind: 'rect', x: 0.3, y: 0.3, w: 0.4, h: 0.3 }, reveal: 'visible' },
    { id: 'z-b', label: 'Panel', shape: { kind: 'rect', x: 0.06, y: 0.08, w: 0.08, h: 0.08 }, reveal: 'visible' },
    { id: 'z-c', label: 'Palm', shape: { kind: 'circle', x: 0.36, y: 0.49, r: 0.035 }, reveal: 'dust' },
    { id: 'z-d', label: 'Edge', shape: { kind: 'poly', points: [[0.9, 0.9], [0.95, 0.92], [0.92, 0.96]] } },
  ],
};

test('covers: deterministic per case, distinct between cases, any aspect, the case number on the stamp', () => {
  const a = coverSvg('meteorite-gallery', 343, 336, { caseNumber: 'HCID 52-1128', clearTop: 0.3, clearBottom: 0.28 });
  assert.equal(a, coverSvg('meteorite-gallery', 343, 336, { caseNumber: 'HCID 52-1128', clearTop: 0.3, clearBottom: 0.28 }));
  assert.notEqual(a, coverSvg('a-case-written-tomorrow', 343, 336));
  assert.ok(a.includes('HCID 52-1128'));
  for (const [w, h] of [[92, 124], [36, 48], [1080, 1440], [760, 270], [343, 180]]) wellFormed(coverSvg('meteorite-gallery', w, h));
  // an unknown case still gets a motif and an accent (a new case ships looking deliberate)
  const look = caseLook('a-case-written-tomorrow');
  assert.ok(look.motif && /^#[0-9A-F]{6}$/i.test(look.accent));
  assert.equal(caseLook('meteorite-gallery').motif, 'meteorite');
  for (const id of ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8']) wellFormed(coverSvg(id, 300, 400, { caseNumber: 'HCID 00-0001' }));
  assert.ok(svgDataUri(a).startsWith('data:image/svg+xml;charset=utf-8,%3Csvg'));
});

test('busts: one per person, every composure stage a different drawing, a face crop for circles', () => {
  for (const id of ['simon', 'nora', 'astrid', 'konrad', 'p-vera', 'someone-new']) {
    const drawn = STAGES.map((stage) => bustSvg(id, { stage, tone: '#3d4447', initials: 'SE' }));
    drawn.forEach(wellFormed);
    assert.equal(new Set(drawn).size, 4, `${id}: four stages`);
    assert.equal(drawn[0], bustSvg(id, { stage: 'composed', tone: '#3d4447', initials: 'SE' }));
    wellFormed(bustSvg(id, { crop: 'face' }));
    wellFormed(bustSvg(id, { frame: { aspect: 343 / 233, anchorY: 0.4 } }));
  }
  assert.notEqual(bustSvg('simon'), bustSvg('nora'));
  // a bad tone never reaches the markup
  assert.ok(!bustSvg('x', { tone: '"><script>' }).includes('<script>'));
});

test('plan plates: every visible spot is drawn where it is tapped; hidden spots stay off the plan', () => {
  const svg = planSvg(gallery);
  wellFormed(svg);
  assert.ok(svg.includes('preserveAspectRatio="none"'), 'stretched to the canvas like a painted plate');
  // zone z-b is not in the plan's rects: it is still drawn, at its own rectangle (plan units 1000 × 820)
  assert.ok(svg.includes(`x="60" y="65.6" width="80" height="65.6"`), 'z-b drawn at its zone rect');
  assert.ok(!svg.includes('x="325"'), 'the dust-only palm is not drawn');
  assert.ok(svg.includes('THE METEORITE GALLERY'));
  assert.ok(!planSvg(gallery, { title: '' }).includes('PLAN ·'), 'thumbnails drop the title block');
  for (const z of gallery.zones) {
    const card = detailSvg(gallery, z.id, { index: 3, caseNumber: 'HCID 52-1128' });
    wellFormed(card);
    assert.ok(card.includes('ITEM 03'));
  }
});
