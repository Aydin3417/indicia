// W22: the Case Board — the player's investigation as a corkboard. Pure derivation from the InvestigationView the
// server already projects (no RN imports, so it runs under node:test). Nothing here can show more than the view holds:
// every card is built from something the player has found, said or filed.
//
// Assist levels: Guided draws "auto" strings the notebook already implies (a fact → the people it is about, an item →
// its people and the document it came from). Detective draws only the player's own work: a confirmed deduction → the
// pieces filed in it, a lie caught → the piece that caught it. Card placement is the same at both levels (by where a
// thing came from), so switching levels never reshuffles the board.
import type { DeductionView, EvidenceV2View, FactView, InvestigationView, SuspectV2View } from '../../../shared/api';

export type CardKind = 'victim' | 'suspect' | 'person' | 'place' | 'evidence' | 'fact' | 'deduction' | 'contradiction';

/** Where tapping a card's "open" takes the player (never an action that costs time). */
export type BoardNav =
  /** W24: with `zoneId`, the scene opens on that spot's close-up (only a spot already examined, so it is free) */
  | { to: 'scene'; locationId: string; zoneId?: string }
  | { to: 'person'; suspectId: string }
  /** W24: with `personId`, the People tab scrolls to that person and marks them */
  | { to: 'people'; personId?: string }
  /** W23: with `evidenceId`, the notebook opens on that item (the document reader), not just the tab */
  | { to: 'notebook'; evidenceId?: string }
  /** W24: with `deductionId`, the book scrolls to that question and marks it */
  | { to: 'deductions'; deductionId?: string }
  | { to: 'briefing' }
  | { to: 'map' };

export interface BoardCard {
  /** unique on the board: "<kind>:<ref>" */
  id: string;
  kind: CardKind;
  /** the id of the thing in the view (fact id, evidence id, suspect id, claim id …) */
  ref: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** small deterministic tilt, degrees */
  tilt: number;
  title: string;
  body?: string;
  /** a short source/meta line ("Workshop · bench") */
  meta?: string;
  /** fact time, evidence code */
  tag?: string;
  /** fact source type (for the label) */
  source?: FactView['source']['type'];
  status?: 'open' | 'confirmed' | 'broken' | 'caught';
  /** people (suspects / cast / victim ids) this card concerns, for the focus filter */
  people: string[];
  isNew: boolean;
  nav: BoardNav;
  /** portrait / art inputs */
  art?: { id: string; initials?: string; tone?: string; stage?: SuspectV2View['composure']; kind?: string };
}

export type LinkKind = 'about' | 'found' | 'support' | 'refutes';

export interface BoardLink {
  id: string;
  from: string;
  to: string;
  kind: LinkKind;
  /** true = drawn from what the notebook implies (Guided only); false = the player's own work */
  auto: boolean;
}

export interface TimelineSlot {
  time: string;
  /** sort key: minutes from noon, so a night reads 21:40 → 01:10 */
  order: number;
  x: number;
  y: number;
  facts: { id: string; text: string; card: string }[];
}

export interface BoardSection { key: 'people' | 'deductions' | 'places' | 'files' | 'timeline'; y: number }

export interface Board {
  width: number;
  height: number;
  cards: BoardCard[];
  links: BoardLink[];
  timeline: { y: number; h: number; slots: TimelineSlot[] };
  sections: BoardSection[];
  /** suspect columns (for the focus chips and camera jumps) */
  columns: { id: string; kind: 'victim' | 'suspect' | 'person'; x: number }[];
  detective: boolean;
}

// ── geometry (board units = points at zoom 1)
export const G = {
  margin: 44,
  col: 184,
  cw: 160,
  gap: 14,
  top: 78,
  portraitH: 214,
  personH: 120,
  placeH: 148,
  factH: 92,
  evidenceH: 104,
  contraH: 96,
  dedW: 236,
  dedH: 136,
  dedOpenH: 96,
  sectionGap: 76,
  slotW: 128,
  slotH: 118,
} as const;

/** FNV-1a, for stable tilts (the same card leans the same way every time). */
export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
const tiltOf = (id: string, max = 2.4) => ((hash(id) % 1000) / 1000 - 0.5) * 2 * max;

/** "21:40" → minutes from noon (01:10 sorts after 23:50). Non-times sort last. */
export function timeOrder(t: string): number {
  const m = /^(\d{1,2})[:.](\d{2})$/.exec(t.trim());
  if (!m) return 10_000;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return ((h + 12) % 24) * 60 + min;
}

const seqOf = (g: { day: number; minute: number }) => g.day * 10_000 + g.minute;

/** The suspect who made a claim (by its id), from the topics the view lists or the interview log. */
function claimOwner(view: InvestigationView, claimId: string | undefined): string | undefined {
  if (!claimId) return undefined;
  for (const s of view.suspects) {
    if (s.topics.some((t) => t.claims.some((c) => c.id === claimId))) return s.id;
    if (s.log.some((l) => l.claimId === claimId)) return s.id;
  }
  return undefined;
}

/** The item a caught / broken claim was refuted with: the last thing the player put to that claim that landed. */
function refuterOf(s: SuspectV2View, claimId: string, broken: boolean): string | undefined {
  let hit: string | undefined;
  s.log.forEach((l, i) => {
    if (l.from !== 'player' || l.action !== 'present' || l.claimId !== claimId || !l.itemId) return;
    const next = s.log[i + 1];
    const landed = l.outcome === 'break' || next?.outcome === 'caught' || next?.outcome === 'break';
    if (landed || broken) hit = l.itemId;
  });
  return hit;
}

export function buildBoard(view: InvestigationView): Board {
  const detective = view.assistLevel === 'detective';
  const facts = view.notebook.facts;
  const evidence = view.notebook.evidence;
  const victim = view.briefing.victim;
  const suspectIds = new Set(view.suspects.map((s) => s.id));
  const evById = new Map(evidence.map((e) => [e.id, e] as const));
  const placeIds = new Set(view.map.places.map((p) => p.id));

  // ── which place a scene spot belongs to (only spots the view lists)
  const zonePlace = new Map<string, string>();
  for (const sc of view.scenes) for (const z of sc.zones) zonePlace.set(z.id, sc.locationId);
  const evidencePlace = (e: EvidenceV2View | undefined): string | undefined => {
    if (!e) return undefined;
    if (e.locationId && placeIds.has(e.locationId)) return e.locationId;
    // older servers: match the place by name
    return e.locationName ? view.map.places.find((p) => p.name === e.locationName)?.id : undefined;
  };
  const labEvidence = (analysisId: string | undefined) => evidence.find((e) => e.analyses.some((a) => a.id === analysisId));

  // ── confirmed deductions: what the player filed in them
  const confirmed = view.deductions.filter((d) => d.status === 'confirmed');
  const filedIds = new Set(confirmed.flatMap((d) => (d.blanks ?? []).map((b) => b.filled).filter((x): x is string => !!x)));

  // ── contradictions: claims the player broke or caught
  type Contra = { suspect: SuspectV2View; claimId: string; text: string; status: 'broken' | 'caught'; by?: string };
  const contras: Contra[] = [];
  for (const s of view.suspects) {
    for (const t of s.topics) {
      for (const c of t.claims) {
        if (c.status === 'broken' || c.caught) {
          contras.push({ suspect: s, claimId: c.id, text: c.text, status: c.status === 'broken' ? 'broken' : 'caught', by: refuterOf(s, c.id, c.status === 'broken') });
        }
      }
    }
  }

  // ── the cast on the board: the victim, every suspect (the file opens with them), and only those other people
  // something found or filed names
  const named = new Set<string>([
    ...facts.flatMap((f) => f.about),
    ...evidence.flatMap((e) => e.relatedPeople.map((p) => p.id)),
    ...filedIds,
  ]);
  const others = view.people.filter((p) => p.id !== victim.id && !suspectIds.has(p.id) && named.has(p.id));

  // ── anchors: which column a fact / evidence item hangs under
  type Anchor = { band: 'people' | 'places'; col: string };
  const factAnchor = (f: FactView): Anchor => {
    const src = f.source;
    if (src.type === 'claim' || src.type === 'press') {
      const who = claimOwner(view, src.ref);
      if (who) return { band: 'people', col: who };
    }
    if (src.type === 'start') return { band: 'people', col: victim.id };
    if (src.type === 'scene') {
      const loc = zonePlace.get(String(src.ref ?? '').split('/')[0]);
      if (loc && placeIds.has(loc)) return { band: 'places', col: loc };
    }
    if (src.type === 'document') {
      const loc = evidencePlace(evById.get(src.ref ?? ''));
      if (loc) return { band: 'places', col: loc };
    }
    if (src.type === 'lab') {
      const loc = evidencePlace(labEvidence(src.ref));
      if (loc) return { band: 'places', col: loc };
    }
    return { band: 'places', col: '@elsewhere' };
  };

  const cards: BoardCard[] = [];
  const links: BoardLink[] = [];
  const add = (c: BoardCard) => { cards.push(c); return c; };
  const columns: Board['columns'] = [];

  // ── band 1: people (victim, suspects, named others) with what they said and the lies caught
  const headCols: { id: string; kind: 'victim' | 'suspect' | 'person' }[] = [
    { id: victim.id, kind: 'victim' },
    ...view.suspects.map((s) => ({ id: s.id, kind: 'suspect' as const })),
    ...others.map((p) => ({ id: p.id, kind: 'person' as const })),
  ];
  const colX = new Map<string, number>();
  headCols.forEach((c, i) => {
    const x = G.margin + i * G.col;
    colX.set(c.id, x);
    columns.push({ id: c.id, kind: c.kind, x });
  });
  const headH = (k: 'victim' | 'suspect' | 'person') => (k === 'person' ? G.personH : G.portraitH);
  const stackY = new Map<string, number>();
  for (const c of headCols) {
    const x = colX.get(c.id)!;
    if (c.kind === 'victim') {
      add({
        id: `victim:${victim.id}`, kind: 'victim', ref: victim.id, x, y: G.top, w: G.cw, h: G.portraitH, tilt: tiltOf(victim.id, 1.6),
        title: victim.name, body: victim.summary, people: [victim.id], isNew: false, nav: { to: 'briefing' },
        art: { id: victim.id, initials: victim.name.split(' ').map((w) => w[0]).join('').slice(0, 2) },
      });
    } else if (c.kind === 'suspect') {
      const s = view.suspects.find((x) => x.id === c.id)!;
      add({
        id: `suspect:${s.id}`, kind: 'suspect', ref: s.id, x, y: G.top, w: G.cw, h: G.portraitH, tilt: tiltOf(s.id, 1.6),
        title: s.name, body: s.relationship, meta: s.occupation, people: [s.id], isNew: false, nav: { to: 'person', suspectId: s.id },
        art: { id: s.id, initials: s.initials, tone: s.portraitTone, stage: s.composure },
      });
    } else {
      const p = others.find((x) => x.id === c.id)!;
      add({
        id: `person:${p.id}`, kind: 'person', ref: p.id, x, y: G.top, w: G.cw, h: G.personH, tilt: tiltOf(p.id, 1.6),
        title: p.name, meta: p.role, body: p.description, people: [p.id], isNew: false, nav: { to: 'people', personId: p.id },
        art: { id: p.id, initials: p.name.split(' ').map((w) => w[0]).join('').slice(0, 2) },
      });
    }
    stackY.set(c.id, G.top + headH(c.kind) + 30);
  }
  const push = (col: string, h: number) => {
    const y = stackY.get(col)!;
    stackY.set(col, y + h + G.gap);
    return y;
  };

  // contradictions first, under the person who said it
  for (const k of contras) {
    const x = colX.get(k.suspect.id)!;
    const y = push(k.suspect.id, G.contraH);
    const c = add({
      id: `contradiction:${k.claimId}`, kind: 'contradiction', ref: k.claimId, x, y, w: G.cw, h: G.contraH, tilt: tiltOf(k.claimId, 3),
      title: k.text, status: k.status, people: [k.suspect.id], isNew: false, nav: { to: 'person', suspectId: k.suspect.id },
    });
    if (k.by) links.push({ id: `refutes:${k.claimId}`, from: c.id, to: k.by, kind: 'refutes', auto: false });
  }

  const factCard = (f: FactView, x: number, y: number): BoardCard => add({
    id: `fact:${f.id}`, kind: 'fact', ref: f.id, x, y, w: G.cw, h: G.factH, tilt: tiltOf(f.id),
    title: f.text, meta: f.source.label, tag: f.time, source: f.source.type,
    people: [...new Set([...f.about, ...(f.source.type === 'claim' || f.source.type === 'press' ? [claimOwner(view, f.source.ref)].filter((x): x is string => !!x) : [])])],
    isNew: f.isNew, nav: factNav(view, f, zonePlace),
  });

  const anchored = facts.map((f) => [f, factAnchor(f)] as const);
  for (const [f, a] of anchored) {
    if (a.band !== 'people') continue;
    factCard(f, colX.get(a.col)!, push(a.col, G.factH));
  }
  const band1Bottom = Math.max(...[...stackY.values()], G.top + G.portraitH) + G.sectionGap - G.gap;

  // ── band 2: deductions (confirmed index cards first, then the open questions in pencil)
  const dedTop = band1Bottom + 34;
  const ordered: DeductionView[] = [...confirmed, ...view.deductions.filter((d) => d.status !== 'confirmed')];
  const placeCols = [...view.map.places.map((p) => p.id)];
  const nCols = Math.max(headCols.length, placeCols.length, 2);
  const innerW = nCols * G.col - (G.col - G.cw);
  const perRow = Math.max(1, Math.floor((innerW + 24) / (G.dedW + 24)));
  let dy = dedTop;
  for (let i = 0; i < ordered.length; i += perRow) {
    const row = ordered.slice(i, i + perRow);
    let rowH = 0;
    row.forEach((d, j) => {
      const done = d.status === 'confirmed';
      const h = done ? G.dedH : G.dedOpenH;
      rowH = Math.max(rowH, h);
      const filled = (d.blanks ?? []).map((b) => b.filled).filter((x): x is string => !!x);
      const c = add({
        id: `deduction:${d.id}`, kind: 'deduction', ref: d.id, x: G.margin + j * (G.dedW + 24), y: dy, w: G.dedW, h, tilt: tiltOf(d.id, 1.8),
        title: done ? (d.conclusion || d.title) : d.title, body: done ? d.title : undefined, status: done ? 'confirmed' : 'open',
        people: filled.filter((id) => id === victim.id || suspectIds.has(id) || view.people.some((p) => p.id === id)),
        isNew: d.isNew, nav: { to: 'deductions', deductionId: d.id },
      });
      // the player's own strings: a confirmed deduction pins every piece filed in it
      if (done) for (const v of new Set(filled)) links.push({ id: `support:${d.id}:${v}`, from: c.id, to: v, kind: 'support', auto: false });
    });
    dy += rowH + 22;
  }
  const dedBottom = ordered.length ? dy - 22 : dedTop;

  // ── what hangs under a place (or in the loose files): groups that stay together — a spot finding, or an item
  // followed by what it said
  type Item = { kind: 'fact'; f: FactView } | { kind: 'evidence'; e: EvidenceV2View };
  const groups = new Map<string, Item[][]>();
  const group = (col: string, g: Item[]) => groups.set(col, [...(groups.get(col) ?? []), g]);
  const placed = new Set<string>();
  for (const [f, a] of anchored) {
    if (a.band !== 'places' || f.source.type !== 'scene') continue;
    group(a.col, [{ kind: 'fact', f }]);
    placed.add(f.id);
  }
  for (const e of evidence) {
    const col = evidencePlace(e) ?? '@elsewhere';
    const g: Item[] = [{ kind: 'evidence', e }];
    for (const [f, a] of anchored) {
      if (placed.has(f.id) || a.band !== 'places' || a.col !== col) continue;
      const fromThis = (f.source.type === 'document' && f.source.ref === e.id) || (f.source.type === 'lab' && labEvidence(f.source.ref)?.id === e.id);
      if (!fromThis) continue;
      g.push({ kind: 'fact', f });
      placed.add(f.id);
    }
    group(col, g);
  }
  for (const [f, a] of anchored) {
    if (placed.has(f.id) || a.band !== 'places') continue;
    group(a.col, [{ kind: 'fact', f }]);
    placed.add(f.id);
  }
  const itemH = (it: Item) => (it.kind === 'fact' ? G.factH : G.evidenceH);
  const drop = (it: Item, x: number, y: number) => {
    if (it.kind === 'fact') { factCard(it.f, x, y); return; }
    const e = it.e;
    add({
      id: `evidence:${e.id}`, kind: 'evidence', ref: e.id, x, y, w: G.cw, h: G.evidenceH, tilt: tiltOf(e.id),
      title: e.name, tag: e.code, meta: e.foundAt, body: e.description, people: e.relatedPeople.map((p) => p.id), isNew: e.isNew, nav: { to: 'notebook', evidenceId: e.id },
      art: { id: e.id, kind: e.kind },
    });
  };

  // ── band 3: places, each with what was found there
  const placeTop = dedBottom + G.sectionGap + 34;
  let placeBottom = placeTop + G.placeH;
  placeCols.forEach((id, i) => {
    const x = G.margin + i * G.col;
    const p = view.map.places.find((q) => q.id === id)!;
    add({
      id: `place:${id}`, kind: 'place', ref: id, x, y: placeTop, w: G.cw, h: G.placeH, tilt: tiltOf(id, 1.4),
      title: p.name, body: p.summary, people: [], isNew: false, nav: p.hasScene ? { to: 'scene', locationId: id } : { to: 'map' },
    });
    let y = placeTop + G.placeH + 26;
    for (const g of groups.get(id) ?? []) for (const it of g) { drop(it, x, y); y += itemH(it) + G.gap; }
    placeBottom = Math.max(placeBottom, y - G.gap);
  });

  // ── band 3b: the loose files (items with no place, night news, reasoning) — a masonry of groups across the board
  const loose = groups.get('@elsewhere') ?? [];
  const filesTop = placeBottom + G.sectionGap + 34;
  const fy = Array.from({ length: nCols }, () => filesTop);
  for (const g of loose) {
    let c = 0;
    for (let i = 1; i < nCols; i++) if (fy[i] < fy[c]) c = i;
    for (const it of g) { drop(it, G.margin + c * G.col, fy[c]); fy[c] += itemH(it) + G.gap; }
    fy[c] += 10;
  }
  const filesBottom = loose.length ? Math.max(...fy) - G.gap - 10 : placeBottom;

  // ── Guided only: the strings the notebook already implies
  const byId = new Map(cards.map((c) => [c.id, c] as const));
  const personCard = (id: string) => byId.get(`suspect:${id}`) ?? byId.get(`victim:${id}`) ?? byId.get(`person:${id}`);
  if (!detective) {
    for (const f of facts) {
      const fc = byId.get(`fact:${f.id}`);
      if (!fc) continue;
      for (const who of new Set(f.about)) {
        const pc = personCard(who);
        // a fact already hanging in that person's column needs no string to them
        if (!pc || Math.abs(pc.x - fc.x) < 1) continue;
        links.push({ id: `about:${f.id}:${who}`, from: fc.id, to: pc.id, kind: 'about', auto: true });
      }
    }
    for (const e of evidence) {
      for (const p of e.relatedPeople) {
        const pc = personCard(p.id);
        if (pc) links.push({ id: `about:${e.id}:${p.id}`, from: `evidence:${e.id}`, to: pc.id, kind: 'about', auto: true });
      }
    }
  }

  // resolve link targets given as raw ids (filed pieces, refuting items) to card ids; drop what is not on the board
  const resolve = (ref: string): string | undefined => {
    if (byId.has(ref)) return ref;
    for (const k of ['fact', 'evidence', 'deduction', 'suspect', 'victim', 'person', 'place'] as const) if (byId.has(`${k}:${ref}`)) return `${k}:${ref}`;
    return undefined;
  };
  const seen = new Set<string>();
  const kept: BoardLink[] = [];
  for (const l of links) {
    const from = resolve(l.from);
    const to = resolve(l.to);
    if (!from || !to || from === to) continue;
    const key = [from, to].sort().join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push({ ...l, from, to });
  }

  // ── band 4: the timeline strip (facts that carry a time), left to right, wrapping like a ledger tape
  const tlTop = filesBottom + G.sectionGap + 34;
  const byTime = new Map<string, FactView[]>();
  for (const f of [...facts].sort((a, b) => seqOf(a.found) - seqOf(b.found))) {
    if (!f.time) continue;
    const g = byTime.get(f.time) ?? [];
    g.push(f);
    byTime.set(f.time, g);
  }
  const times = [...byTime.keys()].sort((a, b) => timeOrder(a) - timeOrder(b) || a.localeCompare(b));
  const width0 = G.margin * 2 + innerW;
  const perStrip = Math.max(2, Math.floor((width0 - G.margin * 2) / G.slotW));
  const slots: TimelineSlot[] = times.map((time, i) => ({
    time, order: timeOrder(time),
    x: G.margin + (i % perStrip) * G.slotW,
    y: tlTop + Math.floor(i / perStrip) * (G.slotH + 20),
    facts: byTime.get(time)!.map((f) => ({ id: f.id, text: f.text, card: `fact:${f.id}` })),
  }));
  const tlRows = Math.max(1, Math.ceil(times.length / perStrip));
  const tlH = tlRows * (G.slotH + 20);

  const sections: BoardSection[] = [
    { key: 'people', y: G.top - 40 },
    { key: 'deductions', y: dedTop - 34 },
    { key: 'places', y: placeTop - 34 },
    ...(loose.length ? [{ key: 'files' as const, y: filesTop - 34 }] : []),
    { key: 'timeline', y: tlTop - 34 },
  ];

  return {
    width: width0,
    height: tlTop + tlH + G.margin,
    cards,
    links: kept,
    timeline: { y: tlTop, h: tlH, slots },
    sections,
    columns,
    detective,
  };
}

function factNav(view: InvestigationView, f: FactView, zonePlace: Map<string, string>): BoardNav {
  const src = f.source;
  switch (src.type) {
    case 'scene': {
      const zoneId = String(src.ref ?? '').split('/')[0];
      const loc = zonePlace.get(zoneId);
      const p = loc ? view.map.places.find((x) => x.id === loc) : undefined;
      if (!p?.hasScene) return { to: 'notebook' };
      // the close-up opens only on a spot already examined (re-opening it is free; a fresh one would cost time)
      const z = view.scenes.find((x) => x.locationId === p.id)?.zones.find((x) => x.id === zoneId);
      return z?.inspected ? { to: 'scene', locationId: p.id, zoneId } : { to: 'scene', locationId: p.id };
    }
    case 'claim':
    case 'press': {
      const who = claimOwner(view, src.ref);
      if (who && view.suspects.some((x) => x.id === who)) return { to: 'person', suspectId: who };
      return who ? { to: 'people', personId: who } : { to: 'people' };
    }
    case 'deduction': {
      const d = src.ref ? view.deductions.find((x) => x.id === src.ref) : undefined;
      return d ? { to: 'deductions', deductionId: d.id } : { to: 'deductions' };
    }
    case 'start': return { to: 'briefing' };
    case 'document': {
      // a fact read off a document opens that document, when it is in the notebook
      const ev = src.ref ? view.notebook.evidence.find((e) => e.id === src.ref) : undefined;
      return ev ? { to: 'notebook', evidenceId: ev.id } : { to: 'notebook' };
    }
    default: return { to: 'notebook' };
  }
}

/** Cards and strings that concern a person (focus filter): their own cards, and cards one string away from them. */
export function focusSet(board: Board, personId: string): { cards: Set<string>; links: Set<string> } {
  const cards = new Set(board.cards.filter((c) => c.people.includes(personId)).map((c) => c.id));
  const links = new Set<string>();
  for (const l of board.links) {
    if (cards.has(l.from) || cards.has(l.to)) links.add(l.id);
  }
  for (const l of board.links) if (links.has(l.id)) { cards.add(l.from); cards.add(l.to); }
  return { cards, links };
}

/** Cards and strings around one card (tap-selection). */
export function neighbourhood(board: Board, cardId: string): { cards: Set<string>; links: Set<string> } {
  const cards = new Set([cardId]);
  const links = new Set<string>();
  for (const l of board.links) {
    if (l.from === cardId || l.to === cardId) { links.add(l.id); cards.add(l.from); cards.add(l.to); }
  }
  return { cards, links };
}

/** The topmost card under a board point (cards are drawn in array order). */
export function hitCard(board: Board, x: number, y: number): BoardCard | undefined {
  for (let i = board.cards.length - 1; i >= 0; i--) {
    const c = board.cards[i];
    if (x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) return c;
  }
  return undefined;
}

/** A timeline note under a board point. */
export function hitSlot(board: Board, x: number, y: number): TimelineSlot | undefined {
  return board.timeline.slots.find((s) => x >= s.x && x <= s.x + G.slotW - 8 && y >= s.y && y <= s.y + G.slotH);
}

// ── W24: where a card's button goes, and the camera maths (pure, so the tests can hold them)

/**
 * The desk route a card's button opens. `push` routes stack (scene, interview, briefing); `navigate` routes are desk
 * tabs. The deep-link params (`zone`, `focus`, `open`) are read once by the target screen and then cleared.
 * The board never spends time: an interview is resumed only when it is already open; otherwise People, on that person.
 */
export function navHref(view: InvestigationView, nav: BoardNav): { href: string; push: boolean } {
  const base = `/desk/${view.sessionId}`;
  const q = (k: string, v: string | undefined) => (v ? `?${k}=${encodeURIComponent(v)}` : '');
  switch (nav.to) {
    case 'scene': return { href: `${base}/scene/${nav.locationId}${q('zone', nav.zoneId)}`, push: true };
    case 'person':
      return view.suspects.find((x) => x.id === nav.suspectId)?.interview.open
        ? { href: `${base}/interview/${nav.suspectId}`, push: true }
        : { href: `${base}/people${q('focus', nav.suspectId)}`, push: false };
    case 'people': return { href: `${base}/people${q('focus', nav.personId)}`, push: false };
    case 'notebook': return { href: `${base}/notebook${q('open', nav.evidenceId)}`, push: false };
    case 'deductions': return { href: `${base}/deductions${q('open', nav.deductionId)}`, push: false };
    case 'briefing': return { href: `${base}/briefing`, push: true };
    case 'map': return { href: base, push: false };
  }
}

/** How far the board may be dragged past its edges (board units on screen). */
export const PAN_SLACK = 60;

/**
 * The allowed camera offset on one axis. A board wider than the window can be dragged until its far edge is in view
 * (plus a little slack); a board smaller than the window can move anywhere inside it, so a whole-board view can sit
 * centred. Runs on the UI thread too.
 */
export function panRange(view: number, content: number): [number, number] {
  'worklet';
  return [Math.min(0, view - content) - PAN_SLACK, Math.max(0, view - content) + PAN_SLACK];
}
export function clampPan(o: number, view: number, content: number): number {
  'worklet';
  const [lo, hi] = panRange(view, content);
  return Math.max(lo, Math.min(hi, o));
}

/** The closest the board zooms out to when reading, and the furthest it zooms in. */
export const READ_MIN_SCALE = 0.22;
export const MAX_SCALE = 2.2;

/** The whole board in the window, both ways, centred, with a small margin; never larger than 1:1. */
export function fitCamera(vw: number, vh: number, bw: number, bh: number, pad = 12): { s: number; x: number; y: number } {
  const s = Math.max(0.02, Math.min(1, (vw - pad * 2) / bw, (vh - pad * 2) / bh));
  return { s, x: (vw - bw * s) / 2, y: (vh - bh * s) / 2 };
}

/** The furthest out a pinch may go: the whole board, or the reading floor if the board is small. */
export function minScale(vw: number, vh: number, bw: number, bh: number): number {
  return Math.min(READ_MIN_SCALE, fitCamera(vw, vh, bw, bh).s);
}

/** A camera that brings one card to the middle of the window (a little above, the sheet sits low), at a readable zoom. */
export function cardCamera(card: Pick<BoardCard, 'x' | 'y' | 'w' | 'h'>, vw: number, vh: number, s: number): { s: number; x: number; y: number } {
  const k = Math.max(0.75, Math.min(MAX_SCALE, s));
  return { s: k, x: vw / 2 - (card.x + card.w / 2) * k, y: vh * 0.36 - (card.y + card.h / 2) * k };
}
