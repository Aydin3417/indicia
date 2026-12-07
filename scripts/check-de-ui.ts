// W33: German coverage of UI string tables. `npx tsx scripts/check-de-ui.ts src/features/desk/strings.ts …`
// Finds { en, tr, de } tables in each module (as src/i18n/features.ts does) and checks that de has exactly the keys
// of en, the same {placeholders}, and no English/Turkish address word. For src/i18n/de.ts it compares with en.ts.
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

type Table = Record<string, unknown>;
const isTable = (x: unknown): x is Table => !!x && typeof x === 'object' && !Array.isArray(x);
const ph = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');

function flatten(obj: Table, prefix = '', out: Record<string, string> = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out[key] = v;
    else if (isTable(v)) flatten(v, key, out);
  }
  return out;
}

export function compare(en: Record<string, string>, de: Record<string, string> | undefined, where: string): string[] {
  if (!de) return [`${where}: no de table`];
  const out: string[] = [];
  for (const k of Object.keys(en)) {
    if (!(k in de)) { out.push(`${where}: missing ${k}`); continue; }
    if (ph(en[k]) !== ph(de[k])) out.push(`${where}: ${k} placeholders differ (${ph(en[k])} / ${ph(de[k])})`);
    if (/\bKomiser\b|\bDedektif\b|\bDetective\b/.test(de[k]) && !/Detective Plus/.test(de[k])) out.push(`${where}: ${k} has an EN/TR address word`);
    if (/ {2}|\.\.(?!\.)| [,.;:!?](?!\d)/.test(de[k])) out.push(`${where}: ${k} spacing/punctuation`);
  }
  for (const k of Object.keys(de)) if (!(k in en)) out.push(`${where}: extra key ${k}`);
  return out;
}

async function main() {
  let bad = 0;
  for (const file of process.argv.slice(2)) {
    const mod = (await import(pathToFileURL(resolve(file)).href)) as Table;
    const problems: string[] = [];
    let n = 0;
    if (/i18n[\\/]de\.ts$/.test(file)) {
      const enMod = (await import(pathToFileURL(resolve(file.replace(/de\.ts$/, 'en.ts'))).href)) as Table;
      const en = flatten(enMod.en as Table);
      n = Object.keys(en).length;
      problems.push(...compare(en, flatten(mod.de as Table), 'de.ts'));
    } else {
      const seen = new Set<unknown>();
      for (const [name, x] of [['module', mod] as const, ...Object.entries(mod)]) {
        if (!isTable(x) || seen.has(x) || !isTable(x.en) || !(isTable(x.tr) || isTable(x.de))) continue;
        seen.add(x);
        const en = flatten(x.en as Table);
        n += Object.keys(en).length;
        problems.push(...compare(en, isTable(x.de) ? flatten(x.de as Table) : undefined, String(name)));
      }
      if (!seen.size) problems.push('no { en, tr } table found');
    }
    bad += problems.length;
    console.log(`${file}: ${n} keys${problems.length ? `, ${problems.length} problem(s)` : ', German complete'}`);
    for (const p of problems.slice(0, 50)) console.log(`  ${p}`);
  }
  if (bad) process.exitCode = 1;
}

main();
