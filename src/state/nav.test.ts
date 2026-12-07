// W33-QA (RC2): screens that sit ABOVE headquarters (the desk, the finale, the co-op room, the shared error card) go
// back with goHq() (router.dismissTo), never router.replace('/hq'), which left the old HQ and the case page mounted
// under a new HQ: a long session grew by three screens per case. replace stays right only at the bottom of the stack
// (onboarding, the crash boundary, the auth callback, back from a cold start).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => {
  const p = path.join(dir, f);
  return statSync(p).isDirectory() ? files(p) : /\.tsx?$/.test(f) && !f.includes('.test.') ? [p] : [];
});

test('nothing above HQ replaces itself with a new HQ', () => {
  const above = [...files(path.join(ROOT, 'app/desk')), ...files(path.join(ROOT, 'src/features/finale')), path.join(ROOT, 'src/components/ui.tsx')];
  const bad = above.filter((f) => /router\.replace\(\s*['"`]\/hq['"`]\s*\)/.test(readFileSync(f, 'utf8')));
  assert.deepEqual(bad.map((f) => path.relative(ROOT, f)), []);
});

test('goHq pops back to the HQ already in the stack', () => {
  const src = readFileSync(path.join(ROOT, 'src/state/nav.ts'), 'utf8');
  assert.match(src, /router\.dismissTo\(HQ_HREF\)/);
});
