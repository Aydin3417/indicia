// W39-A: react-native-web 0.21 no longer reads `accessibilityState`, so on the web a selected tab, a checked switch or
// an open drawer looked the same to a screen reader as any other button. These are the ARIA attributes it does read.
// Pure (no react-native import) so node:test covers it; `a11yState` in ./state adds them on the web only.

export type A11yStateLike = {
  checked?: boolean | 'mixed' | null;
  selected?: boolean | null;
  disabled?: boolean | null;
  expanded?: boolean | null;
  busy?: boolean | null;
};

export type AriaState = {
  'aria-checked'?: boolean | 'mixed';
  'aria-selected'?: boolean;
  'aria-disabled'?: boolean;
  'aria-expanded'?: boolean;
  'aria-busy'?: boolean;
};

/** the ARIA twin of an accessibilityState: only the keys that are set (undefined / null stay out) */
export function ariaOf(state: A11yStateLike | null | undefined): AriaState {
  const out: AriaState = {};
  if (!state) return out;
  if (state.checked != null) out['aria-checked'] = state.checked;
  if (state.selected != null) out['aria-selected'] = state.selected;
  if (state.disabled != null) out['aria-disabled'] = state.disabled;
  if (state.expanded != null) out['aria-expanded'] = state.expanded;
  if (state.busy != null) out['aria-busy'] = state.busy;
  return out;
}

/** the smallest touch target on a phone (Apple HIG 44 pt, Material 48 dp; the game's rule is 44) */
export const MIN_TARGET = 44;

/**
 * W39-A: the hit slop that grows a WIDTH×HEIGHT control to at least 44×44 without changing how it looks, split
 * evenly on each side (rounded up). A control already big enough gets 0 on that axis.
 */
export function slopTo44(width: number, height: number, min = MIN_TARGET): { top: number; bottom: number; left: number; right: number } {
  const v = Math.max(0, Math.ceil((min - height) / 2));
  const h = Math.max(0, Math.ceil((min - width) / 2));
  return { top: v, bottom: v, left: h, right: h };
}

/**
 * W39-A: the same growth as padding that a negative margin of the same size takes back, so the control keeps its place
 * and look while its pressable box (on the web too, where hitSlop does nothing) reaches 44×44. Pass only the sides it
 * may grow into (e.g. not up into a tappable line above): the rest of the gap goes to the other side of that axis.
 */
export function padTo44(width: number, height: number, grow: { up?: boolean; down?: boolean; left?: boolean; right?: boolean } = {}, min = MIN_TARGET) {
  const { up = true, down = true, left = true, right = true } = grow;
  const split = (gap: number, a: boolean, b: boolean): [number, number] => {
    if (gap <= 0 || (!a && !b)) return [0, 0];
    if (a && b) return [Math.ceil(gap / 2), Math.ceil(gap / 2)];
    return a ? [gap, 0] : [0, gap];
  };
  const [t, b] = split(min - height, up, down);
  const [l, r] = split(min - width, left, right);
  return { paddingTop: t, paddingBottom: b, paddingLeft: l, paddingRight: r, marginTop: -t, marginBottom: -b, marginLeft: -l, marginRight: -r };
}
