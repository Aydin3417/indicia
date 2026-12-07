// W33: German coverage check for case and cold-case content files.
//   npx tsx scripts/check-de.ts server/cases/kessler/clara.ts …      report per file
//   npx tsx scripts/check-de.ts --snapshot DIR FILE…                   write the de-less JSON of each file (before work)
//   npx tsx scripts/check-de.ts --against DIR FILE…                    also prove nothing but `de` changed
// For every { en, tr } string object it checks: `de` present and non-empty, the same {placeholders}, the same
// {{fact|…}} ids in the same order, no English/Turkish address words in the German, and (cold cases) the same figures.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

type Obj = Record<string, unknown>;
const isObj = (x: unknown): x is Obj => !!x && typeof x === 'object';
const isText = (x: unknown): x is { en: string; tr?: string; de?: string } =>
  isObj(x) && !Array.isArray(x) && typeof x.en === 'string' && (typeof x.tr === 'string' || typeof x.de === 'string') &&
  Object.keys(x).every((k) => k === 'en' || k === 'tr' || k === 'de');

const placeholders = (s: string) => [...s.matchAll(/(?<!\{)\{(\w+)\}(?!\})/g)].map((m) => m[1]).sort().join(',');
const facts = (s: string) => [...s.matchAll(/\{\{\??([a-zA-Z0-9_-]+)\|/g)].map((m) => m[1]).join(',');
const digits = (s: string) => (s.match(/\d+/g) ?? []).join(' ');

function strip(x: unknown): unknown {
  if (Array.isArray(x)) return x.map(strip);
  if (isObj(x)) {
    const out: Obj = {};
    for (const [k, v] of Object.entries(x)) if (!(k === 'de' && typeof v === 'string' && isText(x))) out[k] = strip(v);
    return out;
  }
  return x;
}

function walk(x: unknown, path: string, visit: (t: { en: string; tr?: string; de?: string }, path: string) => void, seen = new Set<unknown>()) {
  if (!isObj(x) || seen.has(x)) return;
  seen.add(x);
  if (isText(x)) return visit(x, path);
  for (const [k, v] of Object.entries(x)) walk(v, `${path}.${k}`, visit, seen);
}

/** `now` with every `keywords` group cut to the length it has in `before` (the cut-off terms go to `added`) */
function trimKeywords(now: unknown, before: unknown, added: string[]): unknown {
  if (Array.isArray(now)) return now.map((v, i) => trimKeywords(v, Array.isArray(before) ? before[i] : undefined, added));
  if (!isObj(now)) return now;
  const out: Obj = {};
  for (const [k, v] of Object.entries(now)) {
    const b = isObj(before) ? (before as Obj)[k] : undefined;
    if (k === 'keywords' && Array.isArray(v) && Array.isArray(b) && v.length === b.length) {
      out[k] = (v as string[][]).map((g, i) => { const n = (b[i] as string[]).length; added.push(...g.slice(n)); return g.slice(0, n); });
    } else out[k] = trimKeywords(v, b, added);
  }
  return out;
}

const key = (file: string) => file.replace(/[\\/:]/g, '_');

async function main() {
  const args = process.argv.slice(2);
  let snapshot: string | null = null;
  let against: string | null = null;
  if (args[0] === '--snapshot') { snapshot = args[1]; args.splice(0, 2); }
  if (args[0] === '--against') { against = args[1]; args.splice(0, 2); }
  let bad = 0;
  for (const file of args) {
    const mod = (await import(pathToFileURL(resolve(file)).href)) as Obj;
    const exportsOnly: Obj = {};
    for (const [k, v] of Object.entries(mod)) if (k !== 'default') exportsOnly[k] = v;
    if (snapshot) {
      mkdirSync(snapshot, { recursive: true });
      writeFileSync(`${snapshot}/${key(file)}.json`, JSON.stringify(strip(exportsOnly)));
      continue;
    }
    const cold = /server[\\/]cold[\\/]/.test(file);
    const problems: string[] = [];
    let total = 0;
    let note = '';
    let withDe = 0;
    walk(exportsOnly, basename(file), (t, path) => {
      total++;
      if (typeof t.de !== 'string' || !t.de.trim()) { problems.push(`${path}: no de`); return; }
      withDe++;
      const de = t.de;
      if (placeholders(de) !== placeholders(t.en)) problems.push(`${path}: placeholders differ (${placeholders(t.en)} / ${placeholders(de)})`);
      if (facts(de) !== facts(t.en)) problems.push(`${path}: fact markup differs (${facts(t.en)} / ${facts(de)})`);
      if (/\bKomiser\b|\bDetective\b|\bDedektif\b/.test(de) && !/Detective Plus/.test(de)) problems.push(`${path}: English/Turkish address word in de`);
      if (/\{\{|\}\}/.test(de) !== /\{\{|\}\}/.test(t.en)) problems.push(`${path}: markup present on one side only`);
      if (cold && digits(de) !== digits(t.en)) problems.push(`${path}: figures differ (${digits(t.en)} / ${digits(de)})`);
      if (/ {2}|\.\.(?!\.)| [,.;:!?](?!\d)/.test(de)) problems.push(`${path}: spacing/punctuation`);
      if (/[„“].*"|"[^"]*[„“]/.test(de)) problems.push(`${path}: mixed quote styles`);
    });
    if (against) {
      const snap = `${against}/${key(file)}.json`;
      if (!existsSync(snap)) problems.push('no snapshot to compare against');
      else {
        const before = readFileSync(snap, 'utf8');
        const now = strip(exportsOnly);
        if (before !== JSON.stringify(now)) {
          // W35: German free-question keywords are appended to the end of a topic's keyword groups. Cut every group
          // back to its snapshot length: if that restores the snapshot, only (appended) keywords were added.
          const added: string[] = [];
          const cut = trimKeywords(now, JSON.parse(before), added);
          if (before !== JSON.stringify(cut)) problems.push('CHANGED: something other than `de` differs from the snapshot (ids, logic, en or tr were touched)');
          else note = `  ${new Set(added).size} distinct keyword term(s) appended, existing keywords unchanged`;
        }
      }
    }
    bad += problems.length;
    console.log(`${file}: ${withDe}/${total} strings in German${problems.length ? `, ${problems.length} problem(s)` : ''}`);
    if (note) console.log(note);
    for (const p of problems.slice(0, 60)) console.log(`  ${p}`);
    if (problems.length > 60) console.log(`  …and ${problems.length - 60} more`);
  }
  if (!snapshot && bad) process.exitCode = 1;
}

main();
