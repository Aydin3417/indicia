// Wave 19, stream S: the share sheet in the app. The card as it will look (story 9:16 or square), one button for the
// picture and one for the text. Opened from the verdict, the debrief and the cold-case result. Tracks nothing.
import { useMemo, useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions, type ImageSourcePropType } from 'react-native';
import type Svg from 'react-native-svg';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useT } from '../../i18n';
import { toast } from '../../state/toasts';
import { color, font, radius, space, type } from '../../theme/tokens';
import { Btn } from '../deduction/kit';
import { CardSvg } from './CardSvg';
import { layoutDaily, layoutVerdict, type CardFormat } from './layout';
import { cardStrings, type DailyCard, type VerdictCard } from './text';
import { shareImage, shareText, type Outcome } from './deliver';
import { a11yState } from '../a11y/state';

export interface SharePanelProps {
  visible: boolean;
  onClose: () => void;
  card: VerdictCard | DailyCard;
  /** the chat-app text (already includes the link) */
  text: string;
  /** verdict cards: the case's key art and its pixel size */
  cover?: { src: ImageSourcePropType; w: number; h: number; xml?: string };
  /** file name stem for the saved picture */
  name: string;
}

export function SharePanel({ visible, onClose, card, text, cover, name }: SharePanelProps) {
  const t = useT();
  const inset = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [format, setFormat] = useState<CardFormat>('story');
  const [busy, setBusy] = useState<'image' | 'text' | null>(null);
  const svg = useRef<Svg>(null);
  const ops = useMemo(
    () => (card.kind === 'verdict' ? layoutVerdict(card, format, cover ? { w: cover.w, h: cover.h } : undefined) : layoutDaily(card, format)),
    [card, format, cover],
  );
  // the preview fits the sheet: full width for a square, height-capped for a story
  const maxW = Math.min(width - 2 * space.xl, 420);
  const maxH = Math.max(260, height - inset.top - inset.bottom - 330);
  const previewW = format === 'story' ? Math.min(maxW, maxH * (9 / 16)) : Math.min(maxW, maxH);
  const web = Platform.OS === 'web';

  const report = (out: Outcome, kind: 'image' | 'text') => {
    if (out === 'saved') toast({ title: t('share.saved'), tone: 'neutral' });
    else if (out === 'copied') toast({ title: t('share.copied'), text, tone: 'neutral' });
    else if (out === 'failed') toast({ title: t('share.failed'), text: kind === 'text' ? text : undefined, tone: 'alert' });
  };
  const doImage = async () => {
    setBusy('image');
    const out = await shareImage({ ops, format, cover: cover?.src, filename: `${name}-${format}.png`, text, svg: svg.current as never });
    setBusy(null);
    report(out, 'image');
  };
  const doText = async () => {
    setBusy('text');
    const out = await shareText(text);
    setBusy(null);
    report(out, 'text');
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={s.scrim}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityRole="button" accessibilityLabel={t('share.close')} />
        <View style={[s.sheet, { paddingBottom: inset.bottom + space.lg, maxHeight: height - inset.top - space.lg }]} testID="share-panel">
          <ScrollView contentContainerStyle={{ alignItems: 'center' }} showsVerticalScrollIndicator={false}>
            <View style={s.head}>
              <Text style={s.title}>{t('share.title')}</Text>
              <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel={t('share.close')}>
                <Text style={s.x}>✕</Text>
              </Pressable>
            </View>
            <View style={s.toggle} accessibilityRole="tablist">
              {(['story', 'square'] as const).map((f) => (
                <Pressable
                  key={f}
                  onPress={() => setFormat(f)}
                  accessibilityRole="tab"
                  {...a11yState({ selected: format === f })}
                  style={[s.tab, format === f && s.tabOn]}
                  testID={`share-format-${f}`}
                >
                  <Text style={[s.tabText, format === f && { color: color.text }]}>{t(`share.format.${f}`)}</Text>
                </Pressable>
              ))}
            </View>
            <View style={s.frame}>
              <CardSvg ref={svg} ops={ops} format={format} width={previewW} cover={cover?.src} coverXml={cover?.xml} label={cardStrings(card).join(' · ')} />
            </View>
            <Text style={s.hint}>{t(card.kind === 'verdict' ? 'share.hint' : 'share.hintDaily')}</Text>
          </ScrollView>
          <View style={s.actions}>
            <Btn label={t(web ? 'share.image.web' : 'share.image')} busy={busy === 'image'} disabled={!!busy} onPress={doImage} />
            <Btn label={t(web ? 'share.text' : 'share.text.native')} kind="secondary" busy={busy === 'text'} disabled={!!busy} onPress={doText} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  scrim: { flex: 1, backgroundColor: color.overlay, justifyContent: 'flex-end' },
  sheet: { backgroundColor: color.bg, borderTopLeftRadius: radius.lg * 2, borderTopRightRadius: radius.lg * 2, borderTopWidth: 1, borderColor: color.border, paddingTop: space.lg, paddingHorizontal: space.xl },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'stretch', marginBottom: space.md },
  title: { ...type.title, fontSize: 21 },
  x: { fontFamily: font.monoMedium, fontSize: 16, color: color.textDim, padding: space.xs },
  toggle: { flexDirection: 'row', alignSelf: 'stretch', borderWidth: 1, borderColor: color.border, borderRadius: radius.md, padding: 3, marginBottom: space.lg },
  tab: { flex: 1, minHeight: 36, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm },
  tabOn: { backgroundColor: color.elevated },
  tabText: { fontFamily: font.mono, fontSize: 12, letterSpacing: 1, color: color.textFaint, textTransform: 'uppercase' },
  frame: { borderRadius: radius.md, overflow: 'hidden', borderWidth: 1, borderColor: color.border },
  hint: { ...type.hint, textAlign: 'center', marginTop: space.md, maxWidth: 360 },
  actions: { gap: space.sm, marginTop: space.lg },
});
