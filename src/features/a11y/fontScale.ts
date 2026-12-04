// W29-T: the player's system text size is honoured (allowFontScaling stays on), up to a ceiling the layouts were
// checked at. Without a ceiling the largest accessibility sizes (iOS AX5 is 3.1x, Android "huge" ~2x) pushed the
// typed slips, the top strip's clock and the tab bar out of their paper and under each other.
//
// React 19 dropped defaultProps on function components, so `Text.defaultProps` no longer works. Instead the two
// components on react-native's export object are swapped for thin wrappers that add the ceiling when the caller did
// not set one (a caller's own maxFontSizeMultiplier / allowFontScaling still wins). Imported first by app/_layout.tsx,
// before any screen renders. Native only: the web follows the browser's zoom instead.
import { createElement } from 'react';
import { Platform } from 'react-native';

/** body text grows up to 1.35x (about iOS "xxxLarge" / Android "largest"); beyond that the layout holds */
export const MAX_FONT_SCALE = 1.35;

let installed = false;

export function installFontScaleCeiling() {
  if (installed || Platform.OS === 'web') return;
  installed = true;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const RN = require('react-native') as Record<string, unknown>;
    for (const name of ['Text', 'TextInput'] as const) {
      const desc = Object.getOwnPropertyDescriptor(RN, name);
      if (!desc?.configurable) continue;
      const Base = RN[name] as Parameters<typeof createElement>[0];
      // static members (TextInput.State) carry over, so callers that use them keep working
      const Capped = Object.assign(
        (props: Record<string, unknown>) => createElement(Base, props.maxFontSizeMultiplier === undefined ? { ...props, maxFontSizeMultiplier: MAX_FONT_SCALE } : props),
        Base as object,
      );
      (Capped as { displayName?: string }).displayName = name;
      Object.defineProperty(RN, name, { configurable: true, enumerable: true, get: () => Capped });
    }
  } catch (e) {
    console.warn('[a11y] font scale ceiling not installed:', e);
  }
}

installFontScaleCeiling();
