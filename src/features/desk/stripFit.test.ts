// W33-QA (RC2): the desk strip on a small phone at large text: the face goes first, then "1 ready" becomes "1"; each
// comes back only when it fits again, so the strip never flickers between two states.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stripFit, type StripFit } from './stripFit';

const both: StripFit = { faceOff: false, labShort: false };
const m = (room: number, need: number, more: Partial<{ face: number; labDrop: number; canShort: boolean }> = {}) =>
  ({ room, need, face: 37, labDrop: 40, canShort: true, ...more });

test('nothing measured yet, or it fits: nothing changes', () => {
  assert.deepEqual(stripFit(both, m(0, 30)), both);
  assert.deepEqual(stripFit(both, m(30, 0)), both);
  assert.deepEqual(stripFit(both, m(40, 30)), both);
});

test('the face goes first, then the lab chip shortens (RC2: 360 pt at 1.35x, "2 h" showed as "2")', () => {
  const a = stripFit(both, m(10, 30));
  assert.deepEqual(a, { faceOff: true, labShort: false });
  const b = stripFit(a, m(12, 30));
  assert.deepEqual(b, { faceOff: true, labShort: true });
  // no "N ready" label to shorten (nothing ready, or the strip is collapsed): it stays as it is
  assert.deepEqual(stripFit(a, m(12, 30, { canShort: false })), a);
});

test('given back in reverse order, only once it would still fit', () => {
  const short: StripFit = { faceOff: true, labShort: true };
  // with the chip short the row has 52: putting "1 ready" back (40) would leave 12 < 30
  assert.deepEqual(stripFit(short, m(52, 30)), short);
  assert.deepEqual(stripFit(short, m(70, 30)), { faceOff: true, labShort: false });
  // the face only once the chip is back, and only with room for it
  assert.deepEqual(stripFit({ faceOff: true, labShort: false }, m(60, 30)), { faceOff: true, labShort: false });
  assert.deepEqual(stripFit({ faceOff: true, labShort: false }, m(67, 30)), both);
});

test('an unmeasured drop keeps the chip short (no flip back on the first frame)', () => {
  const short: StripFit = { faceOff: true, labShort: true };
  assert.deepEqual(stripFit(short, m(200, 30, { labDrop: 0 })), short);
  // the results were collected: nothing to shorten any more
  assert.deepEqual(stripFit(short, m(200, 30, { canShort: false })), { faceOff: true, labShort: false });
});

test('a steady state is a fixed point (the effect settles)', () => {
  for (const [st, room] of [[both, 40], [{ faceOff: true, labShort: false }, 50], [{ faceOff: true, labShort: true }, 52]] as const) {
    const next = stripFit(st, m(room, 30));
    assert.deepEqual(stripFit(next, m(room, 30)), next);
  }
});
