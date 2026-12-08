import { useLayoutEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Platform, Text, type StyleProp, type TextStyle } from 'react-native';

/**
 * W39-A: a one-line label that shrinks to fit its box instead of being cut ("NOTEBO…", "SCHLÜSSE" at large text).
 * Native: React Native's own adjustsFontSizeToFit (with a lower font-scale ceiling when given). The web has no
 * adjustsFontSizeToFit, so there the label keeps its natural width and is scaled down (a transform, so the layout and
 * the font size stay as they are) until it fits the parent's content box, never below `minScale`; a ResizeObserver
 * fits it again when the text, the font size or the box change.
 */
export function FitText({ children, style, minScale = 0.7, maxFontSizeMultiplier, align = 'center', testID }: {
  children: ReactNode; style?: StyleProp<TextStyle>; minScale?: number; maxFontSizeMultiplier?: number;
  /** where the label sits in its box (and the point it shrinks towards on the web) */
  align?: 'center' | 'left' | 'right';
  testID?: string;
}) {
  if (Platform.OS !== 'web') {
    return (
      <Text style={style} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={minScale} maxFontSizeMultiplier={maxFontSizeMultiplier} testID={testID}>
        {children}
      </Text>
    );
  }
  return <WebFit style={style} minScale={minScale} align={align} testID={testID}>{children}</WebFit>;
}

function WebFit({ children, style, minScale, align, testID }: { children: ReactNode; style?: StyleProp<TextStyle>; minScale: number; align: 'center' | 'left' | 'right'; testID?: string }) {
  const ref = useRef<ComponentRef<typeof Text>>(null);
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current as unknown as HTMLElement | null;
    const box = el?.parentElement;
    if (!el || !box || typeof ResizeObserver === 'undefined') return;
    const fit = () => {
      const cs = getComputedStyle(box);
      const room = box.clientWidth - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
      const need = el.scrollWidth;
      if (room <= 0 || need <= 0) return;
      const next = Math.max(minScale, Math.min(1, room / need));
      setK((prev) => (Math.abs(prev - next) < 0.01 ? prev : next));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    ro.observe(box);
    fit();
    return () => ro.disconnect();
  }, [minScale]);
  // natural width (no ellipsis, no wrap); centred labels shrink towards their middle, the others towards their own edge
  const web = {
    whiteSpace: 'nowrap', flexShrink: 0, alignSelf: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
    transform: [{ scale: k }], transformOrigin: align === 'center' ? 'center' : `${align} center`,
  } as unknown as TextStyle;
  return <Text ref={ref} style={[style, web]} testID={testID}>{children}</Text>;
}
