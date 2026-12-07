// W27-D: the confession gets the whole screen. The accused's print stays behind it at 40 %, and the statement is
// typed onto the night line by line, the carriage bell ringing softly at the end of each line. It never moves on by
// itself: the player reads, then goes to the verdict. A tap types the rest at once. When the last line is down,
// STATEMENT RECORDED is stamped across its foot with a weighted land.
import { useEffect, useMemo, useRef, useState, type ComponentRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { InkStamp, useReduceMotion } from '../../feel/juice';
import { playSound } from '../../sound';
import { useStageClaim } from '../../feel/stage';
import { color, font, space } from '../../theme/tokens';
import { Btn, Eyebrow, feel } from '../deduction/kit';
import { Scrim } from '../../components/Scrim';
import { quoteMarks } from '../../i18n/plural';

/** ms per character while a line types, and the breath between lines */
const CHAR_MS = 16;
const LINE_GAP = 420;

/** The statement split into the lines it is typed in: sentences, merged into pairs when there are many. */
export function statementLines(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?…]+(?:[.!?…]+["”’»)“‘«]*|$)\s*/g)?.map((x) => x.trim()).filter(Boolean) ?? [clean];
  // a very short fragment ("Yes.") rides with the next sentence
  const merged: string[] = [];
  for (const p of parts) {
    const last = merged[merged.length - 1];
    if (last !== undefined && (last.length < 18 || (parts.length > 7 && last.length + p.length < 150))) merged[merged.length - 1] = `${last} ${p}`;
    else merged.push(p);
  }
  return merged;
}

export function ConfessionBeat({ text, name, eyebrow, stamp, next, recordedAt, onNext, lang }: {
  text: string; name?: string; eyebrow: string; stamp: string; next: string; recordedAt?: string; onNext: () => void;
  /** content language: the outer quotation marks (“…” or „…“) */
  lang?: string;
}) {
  const reduce = useReduceMotion();
  const safe = useSafeAreaInsets();
  const lines = useMemo(() => statementLines(text), [text]);
  // [line index, characters typed in it]
  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const done = pos[0] >= lines.length;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  // the whole confession is a big moment: nothing else lands on it while it types
  useStageClaim(!done);

  useEffect(() => {
    if (done) return;
    const [li, ci] = pos;
    const line = lines[li];
    if (reduce) {
      // no typing: the next whole line after a breath
      timer.current = setTimeout(() => { if (li < lines.length) playSound('carriage', 0.5); setPos([li + 1, 0]); }, li === 0 ? 300 : 700);
    } else if (ci < line.length) {
      // a few characters per frame: steady, not a flicker of single letters
      if (ci % 8 === 0) playSound('key', 0.5); // W28-S: the keys, sparsely (every ~4th step), under the type
      timer.current = setTimeout(() => setPos([li, Math.min(line.length, ci + 2)]), CHAR_MS * 2);
    } else {
      // end of the line: the carriage bell, a breath, the next line
      playSound('carriage', 0.5);
      timer.current = setTimeout(() => setPos([li + 1, 0]), LINE_GAP);
    }
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [pos, lines, reduce, done]);

  useEffect(() => { scroll.current?.scrollToEnd({ animated: !reduce }); }, [pos[0], reduce]); // eslint-disable-line react-hooks/exhaustive-deps

  const finish = () => {
    if (done) return;
    if (timer.current) clearTimeout(timer.current);
    feel('light');
    setPos([lines.length, 0]);
  };

  return (
    <View style={StyleSheet.absoluteFill} testID="finale-confession">
      {/* the night closes in: the print behind at 40 % */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,11,12,0.6)' }]} />
      <Pressable style={{ flex: 1 }} onPress={finish} accessibilityRole="button" accessibilityLabel={done ? undefined : text} accessibilityHint={done ? undefined : next}>
        <ScrollView ref={scroll} contentContainerStyle={[s.page, { paddingTop: safe.top + space.xxl, paddingBottom: 150 + safe.bottom }]} showsVerticalScrollIndicator={false}>
          <Eyebrow tint={color.textDim}>{eyebrow}</Eyebrow>
          {name ? <Text style={s.who}>{name}{recordedAt ? <Text style={s.when}>{`  ·  ${recordedAt}`}</Text> : null}</Text> : null}
          <View style={s.rule} />
          {lines.map((line, i) => {
            if (i > pos[0]) return null;
            const full = `${i === 0 ? quoteMarks(lang)[0] : ''}${line}${i === lines.length - 1 ? quoteMarks(lang)[1] : ''}`;
            const n = i < pos[0] ? full.length : Math.min(full.length, pos[1] + (i === 0 ? 1 : 0));
            return (
              <Text key={i} style={s.line}>
                {full.slice(0, n)}
                {/* the untyped rest holds the line's shape, so nothing reflows as it types */}
                <Text style={s.ghost}>{full.slice(n)}</Text>
              </Text>
            );
          })}
          {done ? (
            <View style={s.stampRow}>
              <InkStamp label={stamp} tint={color.burgundyBright} size={20} rotate={-7} delay={reduce ? 0 : 160} onLanded={() => { feel('land'); playSound('stamp'); }} testID="finale-statement-stamp" />
            </View>
          ) : null}
        </ScrollView>
      </Pressable>
      <View style={[s.action, { paddingBottom: space.lg + safe.bottom }]} pointerEvents="box-none">
        <View style={s.fade} pointerEvents="none"><Scrim stops={[[0, 0], [1, 1]]} /></View>
        <Btn label={next} onPress={() => { finish(); onNext(); }} kind={done ? 'primary' : 'secondary'} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  page: { paddingHorizontal: space.xl, width: '100%', maxWidth: 640, alignSelf: 'center', gap: space.md },
  who: { fontFamily: font.serif, fontSize: 24, lineHeight: 30, color: color.text, marginTop: 4 },
  when: { fontFamily: font.mono, fontSize: 12, letterSpacing: 1, color: color.textDim },
  rule: { height: 1, backgroundColor: 'rgba(232,229,222,0.18)', marginVertical: space.sm, width: 56 },
  line: { fontFamily: font.serifItalic, fontSize: 21, lineHeight: 31, color: color.text },
  ghost: { color: 'transparent' },
  stampRow: { alignItems: 'flex-start', marginTop: space.lg, marginLeft: space.sm },
  action: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: space.lg, paddingTop: space.md, backgroundColor: color.bg },
  fade: { position: 'absolute', left: 0, right: 0, top: -36, height: 36 },
});
