// W20-A: the key objects for code-drawn covers, each drawn in ink with brass and a rim of the case's accent light.
// Every motif is laid out in a 200×200 box centred on (100, 100); the cover scales and places it.
import type { Motif } from './config';
import { INK, hatch, n, rng } from './svg';

export interface MotifCtx {
  /** unique id prefix for gradients / clip paths (several motifs can share one SVG) */
  id: string;
  accent: string;
  seed: number;
}

/** Shared gradients: brass in lamp light, dark iron, bone paper. */
function metalDefs(c: MotifCtx): string {
  return (
    `<linearGradient id="${c.id}-brass" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="${INK.brassHi}"/><stop offset="0.45" stop-color="${INK.brass}"/><stop offset="1" stop-color="#4A3A20"/></linearGradient>` +
    `<linearGradient id="${c.id}-iron" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#5C6266"/><stop offset="0.4" stop-color="#34383B"/><stop offset="1" stop-color="#151718"/></linearGradient>`
  );
}

/** A soft contact shadow under an object (no filters: stacked translucent ellipses read as a blur on every renderer). */
export function contactShadow(cx: number, cy: number, rx: number, ry: number): string {
  let s = '';
  for (let i = 0; i < 4; i++) {
    const k = 1 + i * 0.16;
    s += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx * k)}" ry="${n(ry * k)}" fill="#000" opacity="0.2"/>`;
  }
  return s;
}

function meteorite(c: MotifCtx): { defs: string; body: string } {
  const r = rng(c.seed);
  const pts: [number, number][] = [];
  const N = 15;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + (r() - 0.5) * 0.18;
    const rad = 1 - r() * 0.14;
    pts.push([100 + Math.cos(a) * 80 * rad, 100 + Math.sin(a) * 62 * rad]);
  }
  const poly = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y)}`).join('') + 'Z';
  // Widmanstätten lattice: three families of long, slightly wavering bands, clipped to the slice
  let lattice = '';
  let fine = '';
  for (const ang of [12, 72, 132]) {
    const rad = (ang * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    for (let o = -110; o <= 110; o += 9 + r() * 8) {
      const px = 100 - dy * o;
      const py = 100 + dx * o;
      const seg = `M${n(px - dx * 130)} ${n(py - dy * 130)}L${n(px + dx * 130)} ${n(py + dy * 130)}`;
      if (r() < 0.55) lattice += seg;
      else fine += seg;
    }
  }
  const defs =
    metalDefs(c) +
    `<clipPath id="${c.id}-slice"><path d="${poly}"/></clipPath>` +
    `<radialGradient id="${c.id}-sheen" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="${c.accent}" stop-opacity="0.45"/><stop offset="0.6" stop-color="${c.accent}" stop-opacity="0.06"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
  const body =
    contactShadow(104, 168, 86, 12) +
    `<path d="${poly}" fill="url(#${c.id}-iron)"/>` +
    `<g clip-path="url(#${c.id}-slice)">` +
    `<path d="${lattice}" stroke="${c.accent}" stroke-width="2.4" opacity="0.32"/>` +
    `<path d="${fine}" stroke="#E9EEF0" stroke-width="0.8" opacity="0.22"/>` +
    `<rect x="0" y="0" width="200" height="200" fill="url(#${c.id}-sheen)"/>` +
    `<path d="${hatch(20, 100, 170, 80, 5, 135)}" stroke="#000" stroke-width="1" opacity="0.35"/>` +
    `</g>` +
    `<path d="${poly}" fill="none" stroke="#050505" stroke-width="3"/>` +
    // the brass mount that hides the edge: a cradle under the slice with two screws
    `<path d="M24 128 Q100 196 176 128" fill="none" stroke="#2A2014" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M24 128 Q100 196 176 128" fill="none" stroke="url(#${c.id}-brass)" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M40 140 Q100 186 160 140" fill="none" stroke="${INK.brassHi}" stroke-width="1.2" opacity="0.6"/>` +
    `<circle cx="38" cy="143" r="3.4" fill="#2A2014"/><circle cx="162" cy="143" r="3.4" fill="#2A2014"/>` +
    `<path d="M${n(pts[10][0])} ${n(pts[10][1])}Q100 20 ${n(pts[13][0])} ${n(pts[13][1])}" fill="none" stroke="${c.accent}" stroke-width="2" opacity="0.5"/>`;
  return { defs, body };
}

function key(c: MotifCtx): { defs: string; body: string } {
  const body =
    contactShadow(104, 132, 84, 10) +
    `<g transform="rotate(-18 100 100)">` +
    // bow
    `<circle cx="42" cy="100" r="26" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="3"/>` +
    `<circle cx="42" cy="100" r="12" fill="#0C0D0E" stroke="#1C150C" stroke-width="2"/>` +
    `<path d="M24 86 A24 24 0 0 1 56 80" fill="none" stroke="${INK.brassHi}" stroke-width="2" opacity="0.7"/>` +
    // collar + shaft
    `<rect x="66" y="94" width="10" height="12" rx="2" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="2"/>` +
    `<rect x="76" y="96" width="96" height="8" rx="2" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="2"/>` +
    // bit with wards
    `<path d="M146 104 h26 v26 h-6 v-8 h-5 v8 h-6 v-14 h-5 v14 h-4z" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M80 97 h88" stroke="${c.accent}" stroke-width="1.4" opacity="0.7"/>` +
    // a paper tag on a string
    `<path d="M30 118 q-10 22 4 40" fill="none" stroke="${INK.bone}" stroke-width="1.2" opacity="0.7"/>` +
    `<g transform="rotate(14 40 168)"><rect x="22" y="156" width="40" height="22" rx="2" fill="${INK.bone}" opacity="0.85"/>` +
    `<circle cx="29" cy="167" r="2.4" fill="#0C0D0E"/><path d="M36 163h20M36 170h14" stroke="#2B2620" stroke-width="1.6" opacity="0.7"/></g>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

function phone(c: MotifCtx): { defs: string; body: string } {
  // a desk telephone's handset lying on its side, the coiled cord running off
  const cord = Array.from({ length: 11 }, (_, i) => `M${n(150 + i * 4.5)} ${n(126 + i * 5)}a6 6 0 1 1 5 5`).join('');
  const body =
    contactShadow(100, 140, 86, 12) +
    `<g transform="rotate(-10 100 100)">` +
    `<path d="M44 112 Q100 52 156 112" fill="none" stroke="#050505" stroke-width="26" stroke-linecap="round"/>` +
    `<path d="M44 112 Q100 52 156 112" fill="none" stroke="#1A1B1C" stroke-width="20" stroke-linecap="round"/>` +
    `<path d="M52 100 Q100 58 148 100" fill="none" stroke="${c.accent}" stroke-width="2" opacity="0.55"/>` +
    `<g transform="rotate(-28 44 116)"><rect x="18" y="104" width="52" height="30" rx="14" fill="#151617" stroke="#050505" stroke-width="3"/>` +
    `<ellipse cx="44" cy="112" rx="18" ry="5" fill="${c.accent}" opacity="0.25"/></g>` +
    `<g transform="rotate(28 156 116)"><rect x="130" y="104" width="52" height="30" rx="14" fill="#151617" stroke="#050505" stroke-width="3"/>` +
    `<ellipse cx="156" cy="112" rx="18" ry="5" fill="${c.accent}" opacity="0.25"/></g>` +
    `<path d="${cord}" fill="none" stroke="#2A2C2E" stroke-width="2.6"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

function flame(c: MotifCtx): { defs: string; body: string } {
  const defs =
    metalDefs(c) +
    `<radialGradient id="${c.id}-fire" cx="0.5" cy="0.7" r="0.6"><stop offset="0" stop-color="#FFF1C9"/><stop offset="0.35" stop-color="${INK.lamp}"/><stop offset="0.8" stop-color="${c.accent}" stop-opacity="0.6"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient>`;
  const body =
    contactShadow(100, 176, 70, 8) +
    `<circle cx="100" cy="70" r="56" fill="url(#${c.id}-fire)" opacity="0.35"/>` +
    `<path d="M100 26 q22 30 14 54 q-4 14 -14 18 q-14 -4 -16 -20 q-2 -18 10 -28 q-2 14 6 18 q4 -20 0 -42z" fill="url(#${c.id}-fire)"/>` +
    `<rect x="96" y="96" width="8" height="78" rx="2" fill="#6B4E2E" stroke="#1C150C" stroke-width="2"/>` +
    `<ellipse cx="100" cy="98" rx="7" ry="9" fill="#1A1210"/>` +
    `<path d="M98 104 v66" stroke="${INK.lamp}" stroke-width="1" opacity="0.5"/>`;
  return { defs, body };
}

function glass(c: MotifCtx): { defs: string; body: string } {
  const defs =
    metalDefs(c) +
    `<radialGradient id="${c.id}-lens" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stop-color="${c.accent}" stop-opacity="0.32"/><stop offset="0.7" stop-color="#0C0D0E" stop-opacity="0.2"/><stop offset="1" stop-color="#0C0D0E" stop-opacity="0.6"/></radialGradient>`;
  const body =
    contactShadow(110, 160, 82, 11) +
    `<g transform="rotate(-30 100 100)">` +
    `<rect x="128" y="94" width="66" height="14" rx="6" fill="#2A1C12" stroke="#0A0806" stroke-width="2.5"/>` +
    `<rect x="118" y="95" width="14" height="12" rx="2" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="2"/>` +
    `<circle cx="72" cy="101" r="48" fill="url(#${c.id}-lens)"/>` +
    `<circle cx="72" cy="101" r="48" fill="none" stroke="url(#${c.id}-brass)" stroke-width="8"/>` +
    `<circle cx="72" cy="101" r="52.5" fill="none" stroke="#1C150C" stroke-width="1.5"/>` +
    `<path d="M44 80 a36 36 0 0 1 30 -16" fill="none" stroke="#FFF5DC" stroke-width="3" opacity="0.45" stroke-linecap="round"/>` +
    `</g>`;
  return { defs, body };
}

function letter(c: MotifCtx): { defs: string; body: string } {
  const body =
    contactShadow(100, 150, 88, 10) +
    `<g transform="rotate(7 100 100)">` +
    `<rect x="22" y="52" width="156" height="96" rx="3" fill="#C9BFA8" stroke="#2B2620" stroke-width="2"/>` +
    `<rect x="22" y="52" width="156" height="96" rx="3" fill="#000" opacity="0.28"/>` +
    `<path d="M22 54 L100 106 L178 54" fill="none" stroke="#2B2620" stroke-width="2"/>` +
    `<path d="M22 146 L84 96 M178 146 L116 96" stroke="#2B2620" stroke-width="1.2" opacity="0.5"/>` +
    `<circle cx="100" cy="106" r="14" fill="${INK.stamp}" stroke="#3A1416" stroke-width="2"/>` +
    `<circle cx="100" cy="106" r="7" fill="none" stroke="#C66E73" stroke-width="1.2" opacity="0.7"/>` +
    `<path d="M40 66 h40 M40 74 h28" stroke="#2B2620" stroke-width="2" opacity="0.4"/>` +
    `<path d="M24 54 h152" stroke="${c.accent}" stroke-width="1.4" opacity="0.6"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

function clock(c: MotifCtx): { defs: string; body: string } {
  let ticks = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = i % 3 ? 40 : 36;
    ticks += `M${n(100 + Math.cos(a) * r1)} ${n(106 + Math.sin(a) * r1)}L${n(100 + Math.cos(a) * 45)} ${n(106 + Math.sin(a) * 45)}`;
  }
  const body =
    contactShadow(104, 166, 66, 10) +
    `<path d="M100 44 q-26 -18 -40 -36" fill="none" stroke="url(#${c.id}-brass)" stroke-width="3"/>` +
    `<rect x="93" y="38" width="14" height="12" rx="3" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="2"/>` +
    `<circle cx="100" cy="106" r="58" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="3"/>` +
    `<circle cx="100" cy="106" r="49" fill="#D8CDB4" stroke="#1C150C" stroke-width="2"/>` +
    `<circle cx="100" cy="106" r="49" fill="#000" opacity="0.3"/>` +
    `<path d="${ticks}" stroke="#1E1D1B" stroke-width="2.2"/>` +
    `<path d="M100 106 L100 72 M100 106 L122 116" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="100" cy="106" r="3.5" fill="#1E1D1B"/>` +
    `<path d="M56 80 a52 52 0 0 1 40 -30" fill="none" stroke="${c.accent}" stroke-width="2" opacity="0.6"/>`;
  return { defs: metalDefs(c), body };
}

// W24 (Night Passage): a photograph clipped to the file — the white lighthouse at night, its beam full of passing
// thrushes, the lantern the one amber light — and the warden's oilcloth field notebook (docs/art/skarvoy.md, cover).
function lighthouse(c: MotifCtx): { defs: string; body: string } {
  const r = rng(c.seed);
  // the birds in the beam: small dark ticks, denser near the lantern
  let birds = '';
  for (let i = 0; i < 26; i++) {
    const side = r() < 0.55 ? -1 : 1;
    const t = Math.pow(r(), 0.8);
    const x = 100 + side * (16 + t * 66);
    const y = 66 - side * t * 10 + (r() - 0.5) * (8 + t * 30);
    const s = 1.6 + r() * 1.8;
    birds += `M${n(x - s)} ${n(y - s * 0.5)}q${n(s)} ${n(s * 0.7)} ${n(s)} ${n(s * 0.5)}q${n(s * 0.2)} ${n(-s * 0.8)} ${n(s)} ${n(-s * 0.5)}`;
  }
  const defs =
    metalDefs(c) +
    `<clipPath id="${c.id}-ph"><rect x="34" y="22" width="132" height="150"/></clipPath>` +
    `<linearGradient id="${c.id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1214"/><stop offset="1" stop-color="#1A2426"/></linearGradient>` +
    `<linearGradient id="${c.id}-beamL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="${INK.lamp}" stop-opacity="0.55"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="${c.id}-beamR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${INK.lamp}" stop-opacity="0.4"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></linearGradient>` +
    `<linearGradient id="${c.id}-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9C2B0"/><stop offset="0.55" stop-color="#8E897C"/><stop offset="1" stop-color="#3C3B37"/></linearGradient>`;
  const body =
    contactShadow(104, 182, 76, 9) +
    `<g transform="rotate(-5 100 100)">` +
    // the print: a bone border, the night inside
    `<rect x="26" y="14" width="148" height="174" fill="${INK.bone}" stroke="#2B2620" stroke-width="1.5"/>` +
    `<rect x="26" y="14" width="148" height="174" fill="#000" opacity="0.22"/>` +
    `<g clip-path="url(#${c.id}-ph)">` +
    `<rect x="34" y="22" width="132" height="150" fill="url(#${c.id}-sky)"/>` +
    // the beam, both ways from the lantern
    `<path d="M100 62 L20 40 L20 96Z" fill="url(#${c.id}-beamL)"/>` +
    `<path d="M100 62 L180 50 L180 84Z" fill="url(#${c.id}-beamR)"/>` +
    `<path d="${birds}" fill="none" stroke="#0A0B0C" stroke-width="1.3" stroke-linecap="round" opacity="0.85"/>` +
    // sea and the low island
    `<rect x="34" y="150" width="132" height="22" fill="#0E1517"/>` +
    `<path d="M34 158 Q60 146 86 150 Q100 144 118 149 Q146 143 166 154 V172 H34Z" fill="#070809"/>` +
    // the tower: tapering white stone, the iron gallery, the lantern and its cap
    `<path d="M90 148 L93 76 H107 L110 148Z" fill="url(#${c.id}-tower)"/>` +
    `<path d="M92 104 H108 M91.5 124 H108.5" stroke="#000" stroke-width="0.8" opacity="0.25"/>` +
    `<rect x="86" y="72" width="28" height="4" fill="#141617"/>` +
    `<path d="M86 72 V67 M91 72 V67 M100 72 V67 M109 72 V67 M114 72 V67 M86 67 H114" stroke="#141617" stroke-width="1.1"/>` +
    `<rect x="94" y="56" width="12" height="12" fill="${INK.lamp}"/>` +
    `<circle cx="100" cy="62" r="9" fill="${INK.lamp}" opacity="0.35"/>` +
    `<path d="M94 56 V68 M100 56 V68 M106 56 V68" stroke="#3A2A14" stroke-width="0.8"/>` +
    `<path d="M92 56 Q100 46 108 56Z" fill="#141617"/><circle cx="100" cy="48.5" r="1.4" fill="#141617"/>` +
    `<path d="M107 78 V146" stroke="${c.accent}" stroke-width="1" opacity="0.35"/>` +
    `</g>` +
    // a strip of tape over the top edge
    `<rect x="78" y="8" width="44" height="13" fill="#CFC6AE" opacity="0.6" transform="rotate(4 100 14)"/>` +
    `</g>`;
  return { defs, body };
}

function notebook(c: MotifCtx): { defs: string; body: string } {
  const body =
    contactShadow(100, 156, 72, 10) +
    `<g transform="rotate(-9 100 100)">` +
    // page block, then the oilcloth cover, its worn corner and the elastic band
    `<rect x="48" y="40" width="108" height="118" rx="5" fill="#BDB39B" stroke="#2B2620" stroke-width="1.5"/>` +
    `<rect x="42" y="36" width="110" height="120" rx="7" fill="#5A1F24" stroke="#1E0A0C" stroke-width="2.5"/>` +
    `<rect x="42" y="36" width="110" height="120" rx="7" fill="#000" opacity="0.18"/>` +
    `<path d="M48 44 Q60 38 80 40" fill="none" stroke="#B5646A" stroke-width="2" opacity="0.5" stroke-linecap="round"/>` +
    `<path d="M140 150 q8 -2 10 -10" fill="none" stroke="#8C5A4E" stroke-width="2.4" opacity="0.6"/>` +
    `<rect x="124" y="34" width="6" height="124" fill="#0D0D0E"/>` +
    `<path d="M126 36 V156" stroke="${c.accent}" stroke-width="0.8" opacity="0.45"/>` +
    // a plain paper label, illegible
    `<rect x="62" y="64" width="44" height="22" fill="${INK.bone}" opacity="0.8"/>` +
    `<path d="M67 72 h30 M67 79 h20" stroke="#2B2620" stroke-width="1.6" opacity="0.45"/>` +
    // the pencil tucked under the band
    `<g transform="rotate(-62 126 120)"><rect x="96" y="116" width="66" height="7" fill="url(#${c.id}-brass)" stroke="#1C150C" stroke-width="1.2"/>` +
    `<path d="M162 116 l8 3.5 l-8 3.5z" fill="#D9C6A0" stroke="#1C150C" stroke-width="1"/></g>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

// ── W24-N: objects for evidence cards that no painted generic drawing fits, and First Snow's cover photograph ─────────

// First Snow: a photograph of the pier at night — the snow on its planks smooth and unbroken all the way out to the
// small bathhouse, one amber window, a thread of smoke, snow falling (docs/art/nordbad.md, cover). No people.
function pier(c: MotifCtx): { defs: string; body: string } {
  const r = rng(c.seed);
  let flakes = '';
  for (let i = 0; i < 40; i++) flakes += `M${n(34 + r() * 132)} ${n(22 + r() * 120)}h${n(0.8 + r() * 1.4)}`;
  let planks = '';
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const y = 172 - Math.pow(t, 0.7) * 76;
    const half = 50 - t * 44;
    planks += `M${n(100 - half)} ${n(y)}H${n(100 + half)}`;
  }
  const defs =
    metalDefs(c) +
    `<clipPath id="${c.id}-ph"><rect x="34" y="22" width="132" height="150"/></clipPath>` +
    `<linearGradient id="${c.id}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A0F12"/><stop offset="1" stop-color="#1B2428"/></linearGradient>` +
    `<radialGradient id="${c.id}-win" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${INK.lamp}" stop-opacity="0.6"/><stop offset="1" stop-color="${INK.lamp}" stop-opacity="0"/></radialGradient>`;
  const body =
    contactShadow(104, 182, 76, 9) +
    `<g transform="rotate(4 100 100)">` +
    `<rect x="26" y="14" width="148" height="174" fill="${INK.bone}" stroke="#2B2620" stroke-width="1.5"/>` +
    `<rect x="26" y="14" width="148" height="174" fill="#000" opacity="0.22"/>` +
    `<g clip-path="url(#${c.id}-ph)">` +
    `<rect x="34" y="22" width="132" height="150" fill="url(#${c.id}-sky)"/>` +
    // black sea from the horizon down
    `<rect x="34" y="92" width="132" height="80" fill="#06090A"/>` +
    `<path d="M34 92 H166" stroke="${c.accent}" stroke-width="0.8" opacity="0.35"/>` +
    // the pier: a long tongue of unbroken snow narrowing to the bathhouse, its plank seams, the posts
    `<path d="M48 172 L94 96 H106 L152 172Z" fill="#D9DDE0"/>` +
    `<path d="M48 172 L94 96 H106 L152 172Z" fill="${c.accent}" opacity="0.12"/>` +
    `<path d="${planks}" stroke="#9AA3A8" stroke-width="0.7" opacity="0.5"/>` +
    `<path d="M48 172 L94 96 M152 172 L106 96" stroke="#1A1E20" stroke-width="2.2"/>` +
    `<path d="M56 172 v-10 M68 152 v-8 M79 134 v-6 M144 172 v-10 M132 152 v-8 M121 134 v-6" stroke="#0C0E0F" stroke-width="2"/>` +
    // the bathhouse on its stilts: dark wood, a snowy roof, one amber window, smoke from the pipe
    `<path d="M86 96 v-22 h28 v22z" fill="#14181A"/><path d="M82 76 L100 62 L118 76z" fill="#E4E7E9"/>` +
    `<rect x="104" y="80" width="6" height="6" fill="${INK.lamp}"/><circle cx="107" cy="83" r="10" fill="url(#${c.id}-win)"/>` +
    `<rect x="110" y="60" width="3" height="10" fill="#14181A"/>` +
    `<path d="M111.5 58 q-4 -8 2 -14 q6 -6 0 -14" fill="none" stroke="#8C9599" stroke-width="1.4" opacity="0.5"/>` +
    // the gate at the near end, snow on its top bar, the keypad on its post
    `<path d="M64 172 V140 H136 V172 M64 156 H136" stroke="#2E3335" stroke-width="2.4" fill="none"/>` +
    `<path d="M63 139 H137" stroke="#E4E7E9" stroke-width="2.2"/>` +
    `<rect x="126" y="146" width="7" height="10" fill="#1B1F21" stroke="${c.accent}" stroke-width="0.6" stroke-opacity="0.6"/>` +
    `<path d="${flakes}" stroke="#E9EEF0" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>` +
    `</g>` +
    `<rect x="78" y="8" width="44" height="13" fill="#CFC6AE" opacity="0.6" transform="rotate(-3 100 14)"/>` +
    `</g>`;
  return { defs, body };
}

// a small white connected thermometer box with its probe and a tiny green light
function thermometer(c: MotifCtx): { defs: string; body: string } {
  const defs =
    metalDefs(c) +
    `<linearGradient id="${c.id}-plastic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6E2D8"/><stop offset="0.6" stop-color="#B9B4A8"/><stop offset="1" stop-color="#6E6A62"/></linearGradient>`;
  const body =
    contactShadow(100, 172, 72, 10) +
    `<g transform="rotate(-6 100 100)">` +
    // the probe: its cable looping out of the box's foot to a steel rod
    `<path d="M100 140 C100 168 140 172 150 150 S170 110 164 92" fill="none" stroke="#1A1B1C" stroke-width="4" stroke-linecap="round"/>` +
    `<rect x="158" y="34" width="10" height="62" rx="4" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="1.5"/>` +
    `<path d="M161 38 v54" stroke="${c.accent}" stroke-width="1.2" opacity="0.6"/>` +
    // the box: rounded white plastic, a dark window, the green light, a sticker
    `<rect x="58" y="40" width="84" height="104" rx="14" fill="url(#${c.id}-plastic)" stroke="#2B2620" stroke-width="2.5"/>` +
    `<rect x="70" y="56" width="60" height="34" rx="4" fill="#141617"/>` +
    `<path d="M76 66 h14 M94 66 h8 M76 76 h22 M104 76 h18" stroke="#5E8A6A" stroke-width="3" opacity="0.55"/>` +
    `<circle cx="120" cy="112" r="4.5" fill="#6FCF8A"/><circle cx="120" cy="112" r="9" fill="#6FCF8A" opacity="0.18"/>` +
    `<rect x="72" y="104" width="30" height="16" rx="2" fill="${INK.bone}" opacity="0.7"/>` +
    `<path d="M76 110 h20 M76 115 h12" stroke="#2B2620" stroke-width="1.2" opacity="0.5"/>` +
    `<path d="M62 54 q2 -10 14 -12" fill="none" stroke="#FFF5DC" stroke-width="2" opacity="0.6"/>` +
    `</g>`;
  return { defs, body };
}

// a curling paper strip from a recorder: a printed line, flat, a steep climb, flat again (no readable numbers)
function printout(c: MotifCtx): { defs: string; body: string } {
  const r = rng(c.seed);
  let grid = '';
  for (let i = 0; i < 9; i++) grid += `M${n(30 + i * 17)} 70v62`;
  for (let i = 0; i < 4; i++) grid += `M28 ${n(76 + i * 16)}h146`;
  const yA = 122 - r() * 6;
  const line = `M30 ${n(yA)} L62 ${n(yA - 2)} L78 ${n(yA - 3)} C88 ${n(yA - 6)} 92 84 102 80 L140 79 L172 ${n(78 + r() * 3)}`;
  let holes = '';
  for (let i = 0; i < 9; i++) holes += `<circle cx="${34 + i * 16}" cy="68" r="1.6" fill="#2B2620" opacity="0.5"/><circle cx="${34 + i * 16}" cy="134" r="1.6" fill="#2B2620" opacity="0.5"/>`;
  const body =
    contactShadow(100, 152, 86, 9) +
    `<g transform="rotate(-8 100 100)">` +
    // the strip, its torn end at the left and a curl at the right
    `<path d="M24 64 H170 Q186 64 186 82 Q186 96 174 98 V138 H24 l4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6z" fill="${INK.bone}" stroke="#2B2620" stroke-width="1.6"/>` +
    `<path d="M24 64 H170 Q186 64 186 82 Q186 96 174 98 V138 H24z" fill="#000" opacity="0.18"/>` +
    `<path d="M174 98 Q166 96 170 82" fill="none" stroke="#2B2620" stroke-width="1" opacity="0.5"/>` +
    `<path d="${grid}" stroke="#5E8A6A" stroke-width="0.6" opacity="0.45"/>` +
    holes +
    `<path d="${line}" fill="none" stroke="${INK.stamp}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M24 64 H170" stroke="${c.accent}" stroke-width="1.2" opacity="0.5"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

// a long wooden boat hook: ash shaft grey with salt, the iron head (a point and a hook) wiped bright
function hook(c: MotifCtx): { defs: string; body: string } {
  const defs =
    metalDefs(c) +
    `<linearGradient id="${c.id}-ash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A39C8C"/><stop offset="1" stop-color="#5E584C"/></linearGradient>`;
  const body =
    contactShadow(100, 168, 90, 9) +
    `<g transform="rotate(-38 100 100)">` +
    `<rect x="-6" y="94" width="150" height="12" rx="5" fill="url(#${c.id}-ash)" stroke="#1C150C" stroke-width="2"/>` +
    `<path d="M4 97 h132" stroke="#E9E4D6" stroke-width="1" opacity="0.35" stroke-dasharray="7 5 2 6"/>` +
    // the iron socket, the spike and the curved hook
    `<rect x="138" y="91" width="22" height="18" rx="3" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="2"/>` +
    `<path d="M160 96 L204 100 L160 104Z" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M150 91 C150 70 168 58 184 66 C192 70 192 80 184 82 C178 76 166 76 162 91Z" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M162 99 L198 100 M156 74 C164 64 178 62 184 68" stroke="#E9EEF0" stroke-width="1.6" opacity="0.7" fill="none"/>` +
    `<path d="M140 94 h18" stroke="${c.accent}" stroke-width="1.4" opacity="0.7"/>` +
    `</g>`;
  return { defs, body };
}

// a steel gate keypad: worn pale buttons, a little snow on top (no readable digits)
function keypad(c: MotifCtx): { defs: string; body: string } {
  let keys = '';
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const worn = (row * 3 + col) % 5 === 1;
      keys += `<rect x="${74 + col * 20}" y="${74 + row * 20}" width="14" height="14" rx="3" fill="${worn ? '#E2DED2' : '#9A988F'}" stroke="#1A1B1C" stroke-width="1.2"/>`;
    }
  }
  const body =
    contactShadow(100, 170, 64, 9) +
    `<g transform="rotate(-4 100 100)">` +
    `<rect x="58" y="40" width="84" height="128" rx="6" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="2.5"/>` +
    `<rect x="70" y="50" width="60" height="16" rx="2" fill="#0C0D0E"/>` +
    `<circle cx="124" cy="58" r="2.4" fill="#C66E73" opacity="0.8"/>` +
    keys +
    `<path d="M60 44 V160" stroke="${c.accent}" stroke-width="1.6" opacity="0.5"/>` +
    // snow on the top edge
    `<path d="M54 42 Q60 30 76 34 Q88 26 100 33 Q114 27 126 34 Q140 30 146 42 Q100 46 54 42Z" fill="#E4E7E9"/>` +
    `<circle cx="64" cy="158" r="3" fill="#2A2B2C"/><circle cx="136" cy="158" r="3" fill="#2A2B2C"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

// a small aluminium bird ring, its number illegible, beside the paper tag it came with
function ring(c: MotifCtx): { defs: string; body: string } {
  const defs =
    metalDefs(c) +
    `<linearGradient id="${c.id}-al" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E7378"/><stop offset="0.35" stop-color="#E6EAEC"/><stop offset="0.6" stop-color="#A9AFB3"/><stop offset="1" stop-color="#4A4E52"/></linearGradient>`;
  const body =
    contactShadow(104, 150, 70, 10) +
    `<g transform="rotate(10 70 120)"><rect x="30" y="100" width="62" height="40" rx="2" fill="${INK.bone}" opacity="0.85"/>` +
    `<path d="M38 112 h40 M38 120 h28 M38 128 h34" stroke="#2B2620" stroke-width="1.6" opacity="0.5"/><circle cx="84" cy="108" r="2.6" fill="#0C0D0E"/></g>` +
    // the ring: a short metal tube seen at an angle
    `<g transform="rotate(-14 124 92)">` +
    `<ellipse cx="124" cy="120" rx="34" ry="12" fill="#2A2D30"/>` +
    `<rect x="90" y="72" width="68" height="48" fill="url(#${c.id}-al)"/>` +
    `<ellipse cx="124" cy="120" rx="34" ry="12" fill="none" stroke="#1A1C1E" stroke-width="2"/>` +
    `<ellipse cx="124" cy="72" rx="34" ry="12" fill="#1A1C1E" stroke="#8E9498" stroke-width="2"/>` +
    `<ellipse cx="124" cy="73" rx="28" ry="8" fill="#0A0B0C"/>` +
    `<path d="M104 92 h10 M118 92 h6 M128 92 h16 M104 102 h20 M128 102 h8" stroke="#3A3E42" stroke-width="2.2" opacity="0.7"/>` +
    `<path d="M100 78 v38" stroke="${c.accent}" stroke-width="1.4" opacity="0.6"/>` +
    `</g>`;
  return { defs, body };
}

// a handheld sound recorder: two crossed microphones on top, a small screen with a waveform
function recorder(c: MotifCtx): { defs: string; body: string } {
  const r = rng(c.seed);
  let wave = '';
  for (let i = 0; i < 22; i++) {
    const h = 2 + r() * (i > 8 && i < 13 ? 12 : 6);
    wave += `M${n(78 + i * 2.1)} ${n(100 - h)}v${n(h * 2)}`;
  }
  const body =
    contactShadow(100, 176, 52, 9) +
    `<g transform="rotate(-8 100 100)">` +
    `<g transform="rotate(-30 88 48)"><rect x="70" y="20" width="18" height="36" rx="8" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="2"/></g>` +
    `<g transform="rotate(30 112 48)"><rect x="112" y="20" width="18" height="36" rx="8" fill="url(#${c.id}-iron)" stroke="#0A0B0C" stroke-width="2"/></g>` +
    `<path d="M74 52 h52" stroke="#0A0B0C" stroke-width="6" stroke-linecap="round"/>` +
    `<rect x="66" y="56" width="68" height="116" rx="8" fill="#1C1D1E" stroke="#0A0B0C" stroke-width="2.5"/>` +
    `<rect x="74" y="80" width="52" height="38" rx="3" fill="#0D1314"/>` +
    `<path d="${wave}" stroke="${c.accent}" stroke-width="1.4" opacity="0.85"/>` +
    `<circle cx="100" cy="142" r="9" fill="#2A2B2C" stroke="#0A0B0C" stroke-width="1.5"/><circle cx="100" cy="142" r="3.6" fill="#C66E73"/>` +
    `<rect x="80" y="156" width="10" height="6" rx="2" fill="#2A2B2C"/><rect x="110" y="156" width="10" height="6" rx="2" fill="#2A2B2C"/>` +
    `<path d="M68 62 V166" stroke="${c.accent}" stroke-width="1.2" opacity="0.45"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

// a desk monitor showing rows of a log (illegible), one row lit
function screen(c: MotifCtx): { defs: string; body: string } {
  const r = rng(c.seed);
  let rows = '';
  for (let i = 0; i < 7; i++) rows += `M52 ${62 + i * 11}h${n(18 + r() * 14)}M${n(80 + r() * 4)} ${62 + i * 11}h${n(30 + r() * 40)}`;
  const body =
    contactShadow(100, 172, 70, 9) +
    `<path d="M88 140 L84 164 H116 L112 140Z" fill="#1A1B1C" stroke="#0A0B0C" stroke-width="2"/>` +
    `<rect x="70" y="162" width="60" height="8" rx="2" fill="#1A1B1C" stroke="#0A0B0C" stroke-width="2"/>` +
    `<rect x="34" y="40" width="132" height="100" rx="5" fill="#1C1D1E" stroke="#0A0B0C" stroke-width="3"/>` +
    `<rect x="42" y="48" width="116" height="84" fill="#0C1416"/>` +
    `<path d="${rows}" stroke="#7FA69A" stroke-width="2.4" opacity="0.55"/>` +
    `<rect x="46" y="${n(53 + 4 * 11)}" width="108" height="10" fill="${c.accent}" opacity="0.28"/>` +
    `<rect x="42" y="48" width="116" height="84" fill="${c.accent}" opacity="0.06"/>` +
    `<path d="M44 50 h30" stroke="#FFF5DC" stroke-width="1.4" opacity="0.4"/>`;
  return { defs: metalDefs(c), body };
}

// a boat's chart plotter: a rugged screen with a coastline and a dotted track running out and back
function plotter(c: MotifCtx): { defs: string; body: string } {
  let keys = '';
  for (let i = 0; i < 4; i++) keys += `<rect x="148" y="${62 + i * 20}" width="18" height="12" rx="3" fill="#2E2F30" stroke="#0A0B0C" stroke-width="1.2"/>`;
  const body =
    contactShadow(100, 168, 78, 9) +
    `<g transform="rotate(-5 100 100)">` +
    `<rect x="26" y="44" width="148" height="116" rx="12" fill="#1A1B1C" stroke="#0A0B0C" stroke-width="3"/>` +
    `<rect x="36" y="54" width="104" height="96" rx="3" fill="#0E1A20"/>` +
    `<path d="M36 54 H92 Q84 70 92 84 Q78 96 60 92 Q46 100 36 96Z" fill="#3A3426"/>` +
    `<path d="M104 118 q10 -8 20 -2 q6 8 -4 14 q-12 4 -16 -12z" fill="#3A3426"/>` +
    `<path d="M36 120 H140 M36 136 H140 M72 54 V150 M108 54 V150" stroke="${c.accent}" stroke-width="0.5" opacity="0.3"/>` +
    `<path d="M70 90 C84 104 98 114 108 116 M108 116 C102 126 90 130 74 98" fill="none" stroke="${INK.lamp}" stroke-width="1.8" stroke-dasharray="2.5 3"/>` +
    `<circle cx="70" cy="90" r="3" fill="${INK.lamp}"/>` +
    keys +
    `<circle cx="157" cy="146" r="7" fill="#2E2F30" stroke="#0A0B0C" stroke-width="1.2"/>` +
    `<path d="M30 52 V152" stroke="${c.accent}" stroke-width="1.2" opacity="0.4"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

// a small memory card, the gold contacts showing, a blank label
function sdcard(c: MotifCtx): { defs: string; body: string } {
  let pins = '';
  for (let i = 0; i < 6; i++) pins += `<rect x="${74 + i * 10}" y="50" width="6" height="16" rx="1" fill="url(#${c.id}-brass)"/>`;
  const body =
    contactShadow(100, 150, 56, 9) +
    `<g transform="rotate(-16 100 100)">` +
    `<path d="M66 44 H126 L140 58 V156 H66Z" fill="#1A1B1C" stroke="#0A0B0C" stroke-width="2.5" stroke-linejoin="round"/>` +
    pins +
    `<rect x="74" y="88" width="58" height="50" rx="2" fill="${INK.bone}" opacity="0.8"/>` +
    `<path d="M80 100 h40 M80 110 h28 M80 120 h34" stroke="#2B2620" stroke-width="2" opacity="0.5"/>` +
    `<path d="M68 70 V150" stroke="${c.accent}" stroke-width="1.4" opacity="0.5"/>` +
    `</g>`;
  return { defs: metalDefs(c), body };
}

const DRAW: Record<Motif, (c: MotifCtx) => { defs: string; body: string }> = {
  meteorite, key, phone, flame, glass, letter, clock, lighthouse, notebook,
  pier, thermometer, printout, hook, keypad, ring, recorder, screen, plotter, sdcard,
};

/** The motif's defs and body, placed with its centre at (cx, cy), scaled so its 200-unit box is `size` wide. */
export function placeMotif(m: Motif, c: MotifCtx, cx: number, cy: number, size: number, rot = 0): { defs: string; body: string } {
  const { defs, body } = DRAW[m](c);
  const k = size / 200;
  return { defs, body: `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${n(rot)}) scale(${k.toFixed(3)}) translate(-100 -100)">${body}</g>` };
}
