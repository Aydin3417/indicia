// W30-C: UI string keys that no code reads.
//   node --import tsx scripts/check-unused-keys.ts         → list unused keys, exit 1 if any
// A key counts as used when its exact text appears as a string literal anywhere in src/, app/, server/ or shared/
// (outside its own definition), when a template literal such as t(`career.perk.${perk}`) could build it, or when a
// literal prefix ending in "." or "_" is joined to something ('desk.room.' + id). Plural forms (`_one`) count as their
// base key. Deliberately conservative: when in doubt a key is "used". Keys that are read in a way no scan can see
// (built from data at run time) go in KEEP with the reason.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = join(import.meta.dirname, '..');
const KEEP: Record<string, string> = {};

function files(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files(p, out);
    else if (/\.(ts|tsx|js|mjs)$/.test(name) && !/\.test\.ts$/.test(name)) out.push(p);
  }
  return out;
}

const tableFiles = [
  'src/i18n/en.ts', 'src/i18n/tr.ts', 'src/i18n/de.ts', 'src/i18n/shell.ts', 'src/i18n/credits.ts', 'src/purchases/strings.ts',
  ...readdirSync(join(root, 'src/features')).map((d) => `src/features/${d}/strings.ts`),
].filter((f) => { try { return statSync(join(root, f)).isFile(); } catch { return false; } });

// every key defined in a table: a line that starts with 'key': or "key":
const defined = new Map<string, string>();
const DEF = /^\s*(['"])([A-Za-z0-9_.:-]+)\1:/gm;
for (const f of tableFiles) for (const m of readFileSync(join(root, f), 'utf8').matchAll(DEF)) if (m[2].includes('.')) defined.set(m[2], f);

// all code, with the key definitions themselves taken out
const code = ['src', 'app', 'server', 'shared'].flatMap((d) => files(join(root, d)))
  .filter((p) => !/[\\/]server[\\/](cases|cold[\\/]cases)[\\/]/.test(p))
  .map((p) => readFileSync(p, 'utf8').replace(DEF, ''))
  .join('\n');

const literals = new Set<string>();
for (const m of code.matchAll(/(['"])([A-Za-z0-9_.:-]+)\1/g)) literals.add(m[2]);
const prefixes = [...new Set([...code.matchAll(/(['"])([A-Za-z0-9_.:-]+[._])\s*\+/g)].map((m) => m[2]))];
const templates: RegExp[] = [];
/** `${b}.title` where b holds a whole key prefix ('premium.b2'): the prefix must itself be a literal */
const suffixOnly: string[] = [];
// every `${…}` in the code, with the key-shaped text right before and after it (templates may nest, so this does not
// try to pair backticks): `career.perk.${perk}.desc` → /^career\.perk\..+\.desc$/
const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const m of code.matchAll(/([A-Za-z0-9_.:-]*)\$\{(?:[^{}`]|\{[^{}`]*\})*\}([A-Za-z0-9_.:-]*)(`?)/g)) {
  const [, pre, post, closed] = m;
  if (!pre && post.startsWith('.') && post.length > 1) { suffixOnly.push(post); continue; }
  if (!/[A-Za-z]{2,}[.:]/.test(pre)) continue; // not key-shaped
  templates.push(new RegExp(`^${esc(pre)}.+${esc(post)}${closed ? '$' : ''}`));
}

const unused: string[] = [];
for (const [key, file] of defined) {
  const base = key.replace(/_(one|other|few|many|zero)$/, '');
  const used = literals.has(key) || literals.has(base)
    || prefixes.some((p) => base.startsWith(p))
    || templates.some((r) => r.test(base) || r.test(key))
    || suffixOnly.some((x) => base.endsWith(x) && literals.has(base.slice(0, -x.length)));
  if (!used && !KEEP[key]) unused.push(`${relative(root, join(root, file))}: ${key}`);
}
for (const u of [...new Set(unused)].sort()) console.log(`✗ unused key ${u}`);
console.log(`check-unused-keys: ${defined.size} keys, ${new Set(unused).size} unused`);
process.exit(unused.length ? 1 : 0);
