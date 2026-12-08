// W39-A: one place where an accessibilityState is given to a control. Native reads `accessibilityState` itself, so it
// gets exactly that and nothing else (unchanged behaviour); the web gets the same state as aria-* attributes as well,
// which react-native-web 0.21 forwards to the DOM. Use `{...a11yState({ selected: on })}` instead of
// `accessibilityState={{ selected: on }}` (src/features/a11y/aria.test.ts fails on a bare accessibilityState).
import { Platform, type AccessibilityState } from 'react-native';
import { ariaOf } from './aria';

export function a11yState(state: AccessibilityState | null | undefined): { accessibilityState?: AccessibilityState } & ReturnType<typeof ariaOf> {
  if (!state) return {};
  return Platform.OS === 'web' ? { accessibilityState: state, ...ariaOf(state) } : { accessibilityState: state };
}
