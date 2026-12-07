// W35: every image in the art manifest (and so in the generated registry) has its alt text in EN, TR and DE.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const manifest = JSON.parse(readFileSync(path.join(root, 'assets/art/manifest.json'), 'utf8'));
const registry = readFileSync(path.join(root, 'src/art/registry.ts'), 'utf8');

function alts(o: unknown, at: string, out: [string, Record<string, string>][]) {
  if (!o || typeof o !== 'object') return out;
  const r = o as Record<string, unknown>;
  if (r.alt && typeof r.alt === 'object') out.push([at, r.alt as Record<string, string>]);
  for (const [k, v] of Object.entries(r)) if (k !== 'alt') alts(v, `${at}/${k}`, out);
  return out;
}

test('every manifest alt text exists in en, tr and de, and the German differs from the English', () => {
  const all = alts(manifest, '', []);
  assert.ok(all.length > 300);
  for (const [at, a] of all) {
    for (const l of ['en', 'tr', 'de']) assert.ok(a[l]?.trim(), `${at}: no ${l} alt`);
    assert.notEqual(a.de, a.en, `${at}: German alt is the English one`);
  }
});

test('the generated registry carries the German alt texts (npm run art was run)', () => {
  const rows = registry.split('\n').filter((l) => l.includes('alt: {'));
  assert.ok(rows.length > 300);
  for (const row of rows) assert.match(row, /de: "[^"]+"/, row.slice(0, 120));
  assert.ok(registry.includes('Porträt von Clara Kessler, gefasst.'));
});
