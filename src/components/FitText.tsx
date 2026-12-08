import { useLayoutEffect, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Platform, Text, View, type StyleProp, type TextStyle } from 'react-native';
import { breakableWords } from '../features/a11y/words';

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

/**
 * W40-A: the natural one-line width of each of `texts` in `style` (with the same font-scale ceiling as the real label),
 * measured off-screen and re-measured when the text size changes. Render `probe` anywhere inside the component (it is
 * absolutely placed, hidden from screen readers and from touches).
 */
export function useTextWidths(texts: readonly string[], style: StyleProp<TextStyle>, maxFontSizeMultiplier?: number): { widths: number[]; probe: ReactNode } {
  const [got, setGot] = useState<Record<string, number>>({});
  const widths = texts.map((w) => got[w] ?? 0);
  const probe = (
    <View key={texts.join('|')} pointerEvents="none" style={probeBox} aria-hidden accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {[...new Set(texts)].map((w) => (
        <Text
          key={w}
          style={[style, probeWord]}
          numberOfLines={1}
          maxFontSizeMultiplier={maxFontSizeMultiplier}
          onLayout={(e) => {
            const v = Math.ceil(e.nativeEvent.layout.width);
            setGot((prev) => (prev[w] === v ? prev : { ...prev, [w]: v }));
          }}
        >
          {w}
        </Text>
      ))}
    </View>
  );
  return { widths, probe };
}

/**
 * W40-A: the natural width of the widest word of `labels` (see useTextWidths); pair with `columnsFor`
 * (features/a11y/words) to give long words wider cells instead of breaking them.
 */
export function useWidestWord(labels: readonly string[], style: StyleProp<TextStyle>, maxFontSizeMultiplier?: number): { widest: number; probe: ReactNode } {
  const { widths, probe } = useTextWidths(breakableWords(labels), style, maxFontSizeMultiplier);
  return { widest: widths.reduce((m, w) => Math.max(m, w), 0), probe };
}

const probeBox = { position: 'absolute', left: -10000, top: 0, width: 2000, opacity: 0 } as const;
const probeWord = { alignSelf: 'flex-start', marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 } as const;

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
