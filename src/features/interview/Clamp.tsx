import { useState } from 'react';
import { Pressable, Text, View, type StyleProp, type TextStyle } from 'react-native';
import { color, font } from '../../theme/tokens';
import { a11yState } from '../a11y/state';

/**
 * A paragraph of at most `lines` lines with a "more" toggle (PLAN §5).
 * Overflow is estimated from the measured width and the font size, which works the same on web and native.
 */
export function Clamp({ text, style, lines = 3, fontSize = 16, more, less, tint = color.textFaint, selectable, initiallyOpen = false, toggleAlign = 'left' }: {
  text: string; style?: StyleProp<TextStyle>; lines?: number; fontSize?: number; more: string; less: string; tint?: string; selectable?: boolean;
  /** W31 (RC1-03): an answer that just arrived is read in full (it is usually the reason for the tap); older ones fold */
  initiallyOpen?: boolean;
  /** W38-F: 'right' when a left-aligned margin note follows, so the toggle never reads as part of its label */
  toggleAlign?: 'left' | 'right';
}) {
  const [width, setWidth] = useState(0);
  const [open, setOpen] = useState(initiallyOpen);
  const perLine = width > 0 ? Math.floor(width / (fontSize * 0.5)) : 40;
  const overflows = text.length > perLine * lines;
  return (
    <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <Text style={style} numberOfLines={overflows && !open ? lines : undefined} selectable={selectable}>{text}</Text>
      {overflows ? (
        <Pressable onPress={() => setOpen((o) => !o)} style={[{ alignSelf: toggleAlign === 'right' ? 'flex-end' : 'flex-start', alignItems: toggleAlign === 'right' ? 'flex-end' : 'flex-start' }, TOGGLE_PAD]} accessibilityRole="button" {...a11yState({ expanded: open })}>
          <Text style={{ fontFamily: font.mono, fontSize: 11, letterSpacing: 0.8, color: tint, textTransform: 'uppercase' }}>{open ? less : more}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

/**
 * W39-A: the toggle's word is about 15 pt tall, so its pressable box was 44×15 (hitSlop does nothing on the web). Padding
 * grows it to 44×44 and the same negative margin takes the room back: the word sits where it did (2 pt under the text).
 * It grows little upward (the paragraph's last line may hold a claim) and mostly into the gap below.
 */
const TOGGLE_PAD = { paddingTop: 6, marginTop: 2 - 6, paddingBottom: 23, marginBottom: -23, paddingHorizontal: 8, marginHorizontal: -8, minWidth: 44 + 16 } as const;
