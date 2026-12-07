// W29-Q: a fast lint over every player-visible string (case content + UI tables), EN and TR.
//   npx tsx scripts/lint-text.ts            → lint, exit 1 on an error
//   npx tsx scripts/lint-text.ts --dump DIR → also writes one plain-text dump per case and one for the UI (for editors)
// Checks: EN/TR key parity and {placeholder} parity in UI tables; empty sides; doubled punctuation; double spaces;
// leading/trailing spaces; a Turkish side identical to a long English side (untranslated); VOICE_GUIDE §7 lint words;
// "Detective"/"Dedektif" naming in the wrong language.
import { mkdirSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ALL_CASES } from '../server/cases/index.ts';
import { COLD_CASES } from '../server/cold/cases/index.ts';
import { en as shellEn } from '../src/i18n/en.ts';
import { tr as shellTr } from '../src/i18n/tr.ts';
import { de as shellDe } from '../src/i18n/de.ts';

// W33: German (DE) joins EN and TR. Case content may lack German (such a case is served in English as a whole), but
// German that exists follows the rules; every cold case and every UI table must have it.
type Pair = { path: string; en: string; tr: string; de?: string };
const errors: string[] = [];

function walk(x: unknown, path: string, out: Pair[], seen = new Set<unknown>()) {
  if (!x || typeof x !== 'object' || seen.has(x)) return;
  seen.add(x);
  const o = x as Record<string, unknown>;
  if (typeof o.en === 'string' && typeof o.tr === 'string' && Object.keys(o).every((k) => k === 'en' || k === 'tr' || k === 'de')) {
    out.push({ path, en: o.en, tr: o.tr, ...(typeof o.de === 'string' ? { de: o.de } : {}) });
    return;
  }
  if (Array.isArray(x)) x.forEach((v, i) => walk(v, `${path}[${i}]`, out, seen));
  else for (const [k, v] of Object.entries(o)) walk(v, path ? `${path}.${k}` : k, out, seen);
}

const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

/** Text-level checks shared by case content and UI strings. */
function checkText(where: string, lang: 'en' | 'tr' | 'de', s: string) {
  const at = `${where} [${lang}]`;
  if (!s.trim()) { errors.push(`${at}: empty`); return; }
  if (s !== s.trim()) errors.push(`${at}: leading/trailing space`);
  // documents (evidence bodies) align columns with double spaces on purpose
  if (!/\.body\[/.test(where) && / {2,}/.test(s.replace(/\n +/g, '\n'))) errors.push(`${at}: double space`);
  if (/(?<!\.)\.\.(?!\.)/.test(s)) errors.push(`${at}: doubled full stop: …${s.slice(Math.max(0, s.search(/(?<!\.)\.\.(?!\.)/) - 20), s.search(/(?<!\.)\.\.(?!\.)/) + 5)}`);
  if (/[,;:]{2,}|[!?][.,]|,[.!?]|\s[,.;:!?](?!\.)/.test(s.replace(/…/g, ''))) {
    const m = s.replace(/…/g, '').match(/[,;:]{2,}|[!?][.,]|,[.!?]|\s[,.;:!?](?!\.)/);
    if (m && !/\s\.\.\./.test(m[0])) errors.push(`${at}: stray punctuation "${m[0]}" in: ${s.slice(0, 80)}`);
  }
  if (lang === 'tr') {
    for (const w of ['svap', 'Bayan ', 'izin belgesi', 'Müfettiş', 'müfettiş', 'Detective Plus', 'orkarım', 'kastet',
      'dair en ufak', 'hakkını aldı', 'yokluğunu hissed', 'Olta ', 'Norrhavn\'un', 'bir virgül', 'raunt', 'nöbetçi komiser', 'Dedektif istedi', 'rehine bırak', 'Gece masası', 'masayı arıyor', 'Komiser yardımcısı', 'Cinayet Masası', 'Cinayet Büro', 'masayı arayıp']) {
      if (s.includes(w)) errors.push(`${at}: voice-guide lint word "${w}": ${s.slice(0, 90)}`);
    }
    if (/\bDetective\b/.test(s)) errors.push(`${at}: English "Detective" in Turkish: ${s.slice(0, 90)}`);
  } else if (lang === 'de') {
    // VOICE_GUIDE §8: Sie to the player, no vocative title, German quotation marks, no Anglicism shapes
    for (const w of ['Herr Kommissar', 'Frau Kommissarin', 'macht keinen Sinn', 'Macht keinen Sinn', 'am Ende des Tages', 'Mordkommission', 'Detektiv', 'Komiser', 'Dedektif']) {
      if (s.includes(w)) errors.push(`${at}: voice-guide lint word "${w}": ${s.slice(0, 90)}`);
    }
    if (/\bDetective\b(?![ -]Plus)/.test(s)) errors.push(`${at}: English "Detective" in German: ${s.slice(0, 90)}`);
    if (s.includes('"')) errors.push(`${at}: straight double quote in German (use „…“): ${s.slice(0, 90)}`);
  } else {
    for (const w of ['glass that isn', 'stops writing', 'Close. Not close enough', 'You\'re guessing.', 'Lawyers who sound bored']) {
      if (s.includes(w)) errors.push(`${at}: retired line "${w}"`);
    }
    if (/Komiser/.test(s)) errors.push(`${at}: Turkish in English: ${s.slice(0, 90)}`);
  }
}

/** German that exists follows the same rules (W33). */
function checkGerman(where: string, p: Pair) {
  if (p.de === undefined) return;
  checkText(where, 'de', p.de);
  if (p.en.replace(/\{\{\??[\w-]+\||\}\}/g, '').length > 25 && p.en === p.de) errors.push(`${where}: German identical to English (untranslated?)`);
  if (placeholders(p.en) !== placeholders(p.de)) errors.push(`${where}: German placeholder mismatch {${placeholders(p.en)}} vs {${placeholders(p.de)}}`);
}
const dumpPair = (p: Pair) => `## ${p.path}\nEN ${p.en}\nTR ${p.tr}\n${p.de !== undefined ? `DE ${p.de}\n` : ''}`;

// ── cases ──
const dumpIx = process.argv.indexOf('--dump');
const dumpDir = dumpIx > 0 ? process.argv[dumpIx + 1] : null;
if (dumpDir) mkdirSync(dumpDir, { recursive: true });

for (const def of ALL_CASES) {
  const pairs: Pair[] = [];
  walk(def, '', pairs);
  for (const p of pairs) {
    checkText(`${def.id}:${p.path}`, 'en', p.en);
    checkText(`${def.id}:${p.path}`, 'tr', p.tr);
    if (p.en.length > 25 && p.en === p.tr) errors.push(`${def.id}:${p.path}: Turkish identical to English (untranslated?)`);
    if (placeholders(p.en) !== placeholders(p.tr)) errors.push(`${def.id}:${p.path}: placeholder mismatch {${placeholders(p.en)}} vs {${placeholders(p.tr)}}`);
    checkGerman(`${def.id}:${p.path}`, p);
  }
  if (dumpDir) writeFileSync(join(dumpDir, `${def.id}.txt`), pairs.map(dumpPair).join('\n'));
}

// ── daily cold cases (W30-C): same checks, one dump file for all of them ──
const coldDump: string[] = [];
COLD_CASES.forEach((c, i) => {
  const pairs: Pair[] = [];
  walk(c, '', pairs);
  const tag = `cold#${i + 1} ${c.id}`;
  for (const p of pairs) {
    checkText(`${tag}:${p.path}`, 'en', p.en);
    checkText(`${tag}:${p.path}`, 'tr', p.tr);
    if (p.en.length > 25 && p.en === p.tr) errors.push(`${tag}:${p.path}: Turkish identical to English (untranslated?)`);
    if (placeholders(p.en) !== placeholders(p.tr)) errors.push(`${tag}:${p.path}: placeholder mismatch`);
    if (p.de === undefined) errors.push(`${tag}:${p.path}: no German`);
    checkGerman(`${tag}:${p.path}`, p);
  }
  coldDump.push(`# #${i + 1} ${c.id} (answer ${c.answer}${c.proof ? `, proof ${c.proof.answer}` : ''})\n` + pairs.map(dumpPair).join('\n'));
});
if (dumpDir) writeFileSync(join(dumpDir, 'cold.txt'), coldDump.join('\n\n'));

// ── UI tables: shell en/tr + every feature strings.ts + shell.ts + credits.ts ──
type Table = Record<string, string>;
const tables: { name: string; en: Table; tr: Table; de?: Table }[] = [{ name: 'src/i18n/en|tr|de.ts', en: shellEn as Table, tr: shellTr as Table, de: shellDe as Table }];

const isTable = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
function flatten(obj: Record<string, unknown>, prefix = '', out: Table = {}): Table {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[key] = v;
    else if (isTable(v)) flatten(v, key, out);
  }
  return out;
}
function pairsIn(mod: unknown) {
  const found: { en: Table; tr: Table; de?: Table }[] = [];
  const consider = (x: unknown) => { if (isTable(x) && isTable(x.en) && isTable(x.tr)) found.push({ en: flatten(x.en), tr: flatten(x.tr), ...(isTable(x.de) ? { de: flatten(x.de) } : {}) }); };
  if (isTable(mod)) { consider(mod); for (const v of Object.values(mod)) consider(v); }
  return found;
}

async function main() {
const featuresDir = join(import.meta.dirname, '../src/features');
for (const dir of readdirSync(featuresDir)) {
  const file = join(featuresDir, dir, 'strings.ts');
  if (!existsSync(file)) continue;
  const mod = await import(pathToFileURL(file).href);
  for (const p of pairsIn(mod)) if (!tables.some((t) => t.en === p.en)) tables.push({ name: `src/features/${dir}/strings.ts`, ...p });
}
{
  // W33: the purchase/privacy strings live outside src/features
  const mod = await import(pathToFileURL(join(import.meta.dirname, '../src/purchases/strings.ts')).href);
  for (const p of pairsIn(mod)) if (!tables.some((t) => t.en === p.en)) tables.push({ name: 'src/purchases/strings.ts', ...p });
}
for (const extra of ['shell', 'credits']) {
  try {
    const mod = await import(pathToFileURL(join(import.meta.dirname, `../src/i18n/${extra}.ts`)).href);
    for (const p of pairsIn(mod)) tables.push({ name: `src/i18n/${extra}.ts`, ...p });
  } catch {
    // shell.ts imports React Native; its strings are covered by src/i18n/strings.test.ts when they load
  }
}

const uiDump: string[] = [];
for (const t of tables) {
  for (const k of Object.keys(t.en)) if (!(k in t.tr) && !(k.endsWith('_one'))) errors.push(`${t.name}: "${k}" has no Turkish`);
  for (const k of Object.keys(t.tr)) if (!(k in t.en) && !(k.endsWith('_one'))) errors.push(`${t.name}: "${k}" has no English`);
  for (const k of Object.keys(t.en)) {
    const e = t.en[k];
    const r = t.tr[k];
    if (r === undefined) continue;
    checkText(`${t.name}:${k}`, 'en', e);
    checkText(`${t.name}:${k}`, 'tr', r);
    // Turkish may drop {n} where it has no plural; every other placeholder must survive
    // Turkish may leave a placeholder out (suffix-proof phrasing), but may never use one English does not fill
    const pe = new Set(placeholders(e).split(','));
    for (const x of placeholders(r).split(',').filter(Boolean)) if (!pe.has(x)) errors.push(`${t.name}:${k}: Turkish uses {${x}}, English does not`);
    uiDump.push(`## ${k}\nEN ${e}\nTR ${r}\n${t.de?.[k] !== undefined ? `DE ${t.de[k]}\n` : ''}`);
  }
  // W33: every UI table carries German with every English key (a missing key would show English mid-screen)
  if (!t.de) { errors.push(`${t.name}: no German table`); continue; }
  for (const k of Object.keys(t.en)) if (!(k in t.de)) errors.push(`${t.name}: "${k}" has no German`);
  for (const k of Object.keys(t.de)) if (!(k in t.en)) errors.push(`${t.name}: "${k}" German key has no English`);
  for (const k of Object.keys(t.en)) {
    const d = t.de[k];
    if (d === undefined) continue;
    checkText(`${t.name}:${k}`, 'de', d);
    if (placeholders(t.en[k]) !== placeholders(d)) errors.push(`${t.name}:${k}: German placeholders {${placeholders(d)}} vs English {${placeholders(t.en[k])}}`);
  }
}
if (dumpDir) writeFileSync(join(dumpDir, `ui.txt`), uiDump.join('\n'));

for (const e of errors) console.log(`✗ ${e}`);
console.log(`lint-text: ${ALL_CASES.length} cases, ${COLD_CASES.length} cold cases, ${tables.length} UI tables, ${errors.length} problem(s)`);
process.exit(errors.length ? 1 : 0);
}
void main();
