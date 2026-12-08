// W41-C1 (P1#16): a room opens framed on its spots.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CANVAS_H, CANVAS_W, openingFrame } from './geometry.ts';

const view = { w: 375, h: 600 };
const min = Math.min(view.w / CANVAS_W, view.h / CANVAS_H);
const cover = Math.max(view.w / CANVAS_W, view.h / CANVAS_H);
const onScreen = (f: { s: number; ox: number; oy: number }, x: number, y: number) => {
  const sx = f.ox + x * CANVAS_W * f.s;
  const sy = f.oy + y * CANVAS_H * f.s;
  return sx >= 0 && sx <= view.w && sy >= 0 && sy <= view.h;
};

test('spots spread across the room: zoomed out far enough that every one is on screen', () => {
  const zones = [{ kind: 'rect', x: 0.05, y: 0.3, w: 0.1, h: 0.1 }, { kind: 'circle', x: 0.9, y: 0.6, r: 0.04 }] as never[];
  const f = openingFrame(zones, view, min, cover);
  assert.ok(f.s >= min - 1e-9 && f.s <= cover + 1e-9);
  assert.ok(onScreen(f, 0.05, 0.3) && onScreen(f, 0.15, 0.4) && onScreen(f, 0.9, 0.6));
});

test('spots close together: as close as cover allows, centred on them', () => {
  const zones = [{ kind: 'poly', points: [[0.6, 0.5], [0.7, 0.5], [0.65, 0.6]] }] as never[];
  const f = openingFrame(zones, view, min, cover);
  assert.ok(Math.abs(f.s - cover) < 1e-9);
  assert.ok(onScreen(f, 0.6, 0.5) && onScreen(f, 0.7, 0.6));
});

test('no spots: the whole room', () => {
  const f = openingFrame([], view, min, cover);
  assert.ok(Math.abs(f.s - min) < 1e-9);
});
