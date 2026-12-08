import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { ariaOf, padTo44, slopTo44 } from './aria.ts';

test('ariaOf: every accessibilityState key has its aria twin', () => {
  assert.deepEqual(ariaOf({ checked: true, selected: false, disabled: true, expanded: false, busy: true }), {
    'aria-checked': true, 'aria-selected': false, 'aria-disabled': true, 'aria-expanded': false, 'aria-busy': true,
  });
  assert.deepEqual(ariaOf({ checked: 'mixed' }), { 'aria-checked': 'mixed' });
});

test('ariaOf: unset keys stay out (no aria-selected="false" on a plain button)', () => {
  assert.deepEqual(ariaOf(undefined), {});
  assert.deepEqual(ariaOf(null), {});
  assert.deepEqual(ariaOf({ selected: undefined, busy: null }), {});
});

test('slopTo44: grows a small control to 44×44 on both axes, leaves a big one alone', () => {
  assert.deepEqual(slopTo44(44, 15), { top: 15, bottom: 15, left: 0, right: 0 });
  assert.deepEqual(slopTo44(54, 28), { top: 8, bottom: 8, left: 0, right: 0 });
  assert.deepEqual(slopTo44(26, 92), { top: 0, bottom: 0, left: 9, right: 9 });
  assert.deepEqual(slopTo44(60, 60), { top: 0, bottom: 0, left: 0, right: 0 });
  // odd gaps round up: 44 - 41 = 3 → 2 each side
  assert.deepEqual(slopTo44(41, 41), { top: 2, bottom: 2, left: 2, right: 2 });
});

/** every .tsx under src/ and app/ */
function sources(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) sources(p, out);
    else if (p.endsWith('.tsx')) out.push(p);
  }
  return out;
}

test('W39-A: no control sets a bare accessibilityState (the web would drop it); use a11yState()', () => {
  const root = path.resolve(import.meta.dirname, '../../..');
  const bad: string[] = [];
  for (const f of [...sources(path.join(root, 'src')), ...sources(path.join(root, 'app'))]) {
    readFileSync(f, 'utf8').split(/\r?\n/).forEach((line, i) => {
      if (/\saccessibilityState=\{/.test(line)) bad.push(`${path.relative(root, f)}:${i + 1}`);
    });
  }
  assert.deepEqual(bad, []);
});

test('padTo44: padding grows the box to 44, the same negative margin keeps its place', () => {
  const p = padTo44(44, 15);
  assert.equal(15 + p.paddingTop + p.paddingBottom >= 44, true);
  assert.equal(p.marginTop, -p.paddingTop);
  assert.equal(p.paddingLeft + p.paddingRight, 0);
  // only downward: the whole gap below
  const d = padTo44(285, 19, { up: false });
  assert.equal(d.paddingTop, 0);
  assert.equal(d.paddingBottom, 25);
  assert.equal(d.marginBottom, -25);
});
