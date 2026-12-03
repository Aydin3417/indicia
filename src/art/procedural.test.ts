// W20-A: the code-drawn stand-ins are deterministic, well formed and keep every tappable spot on its drawing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bustSvg, caseLook, coverSvg, detailSvg, itemAccent, itemSvg, planSvg, svgDataUri, type Motif, type PlanScene } from './procedural/index.ts';
import { classify, roomLook } from './procedural/rooms.ts';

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
  for (const id of ['simon', 'nora', 'astrid', 'konrad', 'p-vera', 'someone-new', 'jorunn', 'liv', 'arne', 'p-rakel', 'henny', 'viggo', 'marit', 'p-tor', 'p-bjork']) {
    const drawn = STAGES.map((stage) => bustSvg(id, { stage, tone: '#3d4447', initials: 'SE' }));
    drawn.forEach(wellFormed);
    assert.equal(new Set(drawn).size, 4, `${id}: four stages`);
    assert.equal(drawn[0], bustSvg(id, { stage: 'composed', tone: '#3d4447', initials: 'SE' }));
    wellFormed(bustSvg(id, { crop: 'face' }));
    wellFormed(bustSvg(id, { frame: { aspect: 343 / 233, anchorY: 0.4 } }));
  }
  assert.notEqual(bustSvg('simon'), bustSvg('nora'));
  // W24: Night Passage's hand-set looks: the warden has short white hair and binoculars (her victim card had shown a
  // man), the volunteer her hood up, the boatman his watch cap; the cover is the lighthouse, not the generic magnifier
  assert.ok(bustSvg('p-rakel').includes('#A9A598'), 'white hair');
  assert.ok(caseLook('skarvoy-station').motif === 'lighthouse' && caseLook('skarvoy-station').second === 'notebook');
  wellFormed(coverSvg('skarvoy-station', 300, 400, { caseNumber: 'HCID 52-1008' }));
  // W24-N: First Snow's hand-set looks (Viggo's reddish beard, Marit's white-blonde ponytail) and its pier cover
  assert.ok(bustSvg('viggo').includes('#7A5038') && bustSvg('marit').includes('#CDC3A2'));
  assert.ok(caseLook('nordbad-pier').motif === 'pier' && caseLook('nordbad-pier').second === 'keypad');
  wellFormed(coverSvg('nordbad-pier', 300, 400, { caseNumber: 'HCID 52-1211' }));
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

// W21-S: the drawn rooms. Two real rooms (geometry copied from the case files, which the client may not import).
const box = (x1: number, y1: number, x2: number, y2: number): PlanScene['plan'] => [
  { t: 'wall', x1, y1, x2, y2: y1 }, { t: 'wall', x1: x2, y1, x2, y2 }, { t: 'wall', x1: x2, y1: y2, x2: x1, y2 }, { t: 'wall', x1, y1: y2, x2: x1, y2: y1 },
];
const deck: PlanScene = {
  locationId: 'loc-nb-deck', name: 'The bathhouse: deck and sauna',
  plan: [
    ...box(0.04, 0.06, 0.96, 0.94),
    { t: 'rect', x: 0.06, y: 0.1, w: 0.36, h: 0.32, label: 'SAUNA' }, { t: 'rect', x: 0.1, y: 0.14, w: 0.22, h: 0.24, label: 'STOVE' },
    { t: 'rect', x: 0.5, y: 0.08, w: 0.46, h: 0.84, dashed: true, label: 'DECK' }, { t: 'rect', x: 0.82, y: 0.44, w: 0.1, h: 0.16, label: 'LADDER' },
    { t: 'rect', x: 0.62, y: 0.2, w: 0.14, h: 0.08, label: 'BENCH' }, { t: 'rect', x: 0.62, y: 0.64, w: 0.14, h: 0.08, label: 'PEGS' },
    { t: 'rect', x: 0.6, y: 0.82, w: 0.3, h: 0.06, label: 'RAIL' }, { t: 'door', x: 0.42, y: 0.3, r: 0.06, angle: 0 },
    { t: 'body', x: 0.78, y: 0.52, angle: 90 }, { t: 'text', x: 0.84, y: 0.03, text: 'SEA →' },
  ],
  zones: [
    { id: 'z-nb-ladder', label: 'Ladder and gate', shape: { kind: 'rect', x: 0.82, y: 0.44, w: 0.1, h: 0.16 }, reveal: 'visible' },
    { id: 'z-nb-bench', label: 'Bench', shape: { kind: 'rect', x: 0.62, y: 0.2, w: 0.14, h: 0.08 }, reveal: 'visible' },
    { id: 'z-nb-thermo', label: 'Thermometer', shape: { kind: 'rect', x: 0.34, y: 0.14, w: 0.06, h: 0.08 }, reveal: 'visible' },
    { id: 'z-nb-hidden', label: 'Mark', shape: { kind: 'rect', x: 0.7, y: 0.4, w: 0.05, h: 0.05 }, reveal: 'uv' },
  ],
};
const store: PlanScene = {
  locationId: 'loc-mt-store', name: 'Basement: the iron dry store',
  plan: [
    ...box(0.04, 0.06, 0.96, 0.94),
    { t: 'rect', x: 0.06, y: 0.06, w: 0.6, h: 0.34, label: 'DRY STORE' }, { t: 'rect', x: 0.1, y: 0.1, w: 0.14, h: 0.12, label: 'DRAWER 6' },
    { t: 'rect', x: 0.1, y: 0.26, w: 0.34, h: 0.1, label: 'DRAWERS 1–12' }, { t: 'rect', x: 0.06, y: 0.42, w: 0.9, h: 0.18, dashed: true, label: 'CORRIDOR' },
    { t: 'rect', x: 0.82, y: 0.44, w: 0.12, h: 0.18, label: 'LOADING BAY' }, { t: 'door', x: 0.36, y: 0.4, r: 0.06, angle: 90 },
  ],
  zones: [
    { id: 'z-mt-storedoor', label: 'Store door', shape: { kind: 'rect', x: 0.3, y: 0.36, w: 0.12, h: 0.1 }, reveal: 'visible' },
    { id: 'z-mt-held', label: 'Outside', shape: { kind: 'circle', x: 0.36, y: 0.49, r: 0.035 }, reveal: 'dust' },
  ],
};
const elements = (svg: string) => (svg.match(/<[a-zA-Z]/g) ?? []).length;

test('drawn rooms: objects by kind, exact footprints, deterministic, inside a complexity budget', () => {
  for (const sc of [deck, store, gallery]) {
    const svg = planSvg(sc);
    wellFormed(svg);
    assert.equal(svg, planSvg(JSON.parse(JSON.stringify(sc))), 'same room, same plate (also through the cache)');
    // every visible zone rectangle is drawn at exactly its tap rectangle (plan units)
    for (const z of sc.zones) {
      if (z.shape.kind !== 'rect' || (z.reveal && z.reveal !== 'visible')) continue;
      const s = z.shape;
      const r = (v: number) => String(Math.round(v * 10) / 10);
      assert.ok(svg.includes(`x="${r(s.x * 1000)}" y="${r(s.y * 820)}" width="${r(s.w * 1000)}" height="${r(s.h * 820)}"`), `${sc.locationId}/${z.id} footprint`);
    }
    // budget: a plate stays a light, static drawing
    assert.ok(svg.length < 90_000, `${sc.locationId}: ${svg.length} bytes`);
    assert.ok(elements(svg) < 600, `${sc.locationId}: ${elements(svg)} elements`);
    for (const z of sc.zones) wellFormed(detailSvg(sc, z.id, { index: 1 }));
  }
  // hidden (UV) spots never show on the plate
  assert.ok(!planSvg(deck).includes('x="700" y="328"'));
});

test('drawn rooms: kinds come from the room config, then from label words in either language', () => {
  const look = roomLook('loc-nb-deck', []);
  assert.equal(look.outdoor, true);
  assert.equal(classify(look, { x: 0.82, y: 0.44, w: 0.1, h: 0.16 }, ['LADDER'], 'z-nb-ladder'), 'ladder');
  const plain = roomLook('a-room-written-tomorrow', ['DESK']);
  assert.equal(classify(plain, { x: 0.1, y: 0.1, w: 0.2, h: 0.1 }, ['MERDİVEN']), 'ladder');
  assert.equal(classify(plain, { x: 0.1, y: 0.1, w: 0.2, h: 0.1 }, ['Yangın kapısı']), 'firedoor');
  assert.equal(classify(plain, { x: 0.1, y: 0.1, w: 0.2, h: 0.1 }, ['Members’ book shelf']), 'shelf');
  assert.equal(classify(plain, { x: 0.1, y: 0.1, w: 0.2, h: 0.1 }, ['Something odd']), 'generic');
  assert.equal(classify(plain, { x: 0.1, y: 0.1, w: 0.6, h: 0.4 }, ['OFFICE'], undefined, true), 'room');
  assert.equal(roomLook('somewhere', ['CAR PARK', 'PIER']).outdoor, true);
  // a room nobody configured still draws, well formed
  wellFormed(planSvg({ ...deck, locationId: 'loc-unknown' }));
});

test('drawn evidence items: every object draws on its own card, deterministic, ids distinct per item', () => {
  const motifs: Motif[] = ['thermometer', 'printout', 'hook', 'keypad', 'ring', 'recorder', 'screen', 'plotter', 'sdcard', 'letter', 'notebook', 'key', 'meteorite', 'pier'];
  for (const m of motifs) {
    const svg = itemSvg(m, `ev-nb-${m}`);
    wellFormed(svg);
    assert.equal(svg, itemSvg(m, `ev-nb-${m}`));
  }
  // two cards on one screen never share a gradient id
  assert.notEqual(itemSvg('screen', 'ev-sv-pc').match(/id="([^"]+)-lamp"/)?.[1], itemSvg('screen', 'ev-sv-pclog').match(/id="([^"]+)-lamp"/)?.[1]);
});

test('W26-F: every drawn-art case gives its evidence its cover accent (case 8 rp included), else the lamp colour', () => {
  const byPrefix: Record<string, string> = {
    nb: 'nordbad-pier', sv: 'skarvoy-station', mt: 'meteorite-gallery', vm: 'skarnes-point', rp: 'reperbanen-post',
  };
  for (const [p, caseId] of Object.entries(byPrefix)) assert.equal(itemAccent(`ev-${p}-card`), caseLook(caseId).accent, p);
  assert.notEqual(itemAccent('ev-rp-warrant'), itemAccent('ev-zz-warrant'));
});
