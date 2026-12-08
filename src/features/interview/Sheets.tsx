import { useMemo, useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeInUp, SlideInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { ChipView, ClaimView, InvestigationView, TopicV2View } from '../../../shared/api';
import { Button, Eyebrow, tap } from '../../components/ui';
import { Notebook } from '../notebook/Notebook';
import { Chip } from '../deduction/kit';
import type { Act } from '../act';
import { Icon } from '../../components/Icon';
import { color, font, radius, space } from '../../theme/tokens';
import { minutes, type Say } from './useStrings';
import { quoted } from '../../i18n/plural';
import { PresentFacts } from './PresentFacts';
import { presentSort } from './presentOrder';
import { usePinList } from '../../state/notes';
import { a11yState } from '../a11y/state';

function Sheet({ visible, onClose, title, children, footer }: { visible: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode }) {
  const inset = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={s.backdrop} onPress={onClose} accessible={false} importantForAccessibility="no">
        <Pressable style={[s.sheet, { paddingBottom: Math.max(inset.bottom, space.lg) }]} onPress={() => undefined} accessible={false} accessibilityViewIsModal>
          <View style={s.grip} />
          <View style={s.head}>
            <Eyebrow style={{ flex: 1 }}>{title}</Eyebrow>
            <Pressable hitSlop={12} onPress={onClose} accessibilityRole="button"><Icon name="close" size={18} tint={color.textDim} /></Pressable>
          </View>
          {children}
          {footer}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/**
 * The notebook, inside the interview room (wave 9, PLAYTEST_V5 §5.2). The interview stays open underneath: the player
 * can read every fact and document and note a marked line (free, as everywhere) without leaving the room. With a claim
 * selected it is the picker for "present": a fact, an evidence row, or a document's "use this evidence" — then one
 * confirm with the cost. Scene work, travel and the lab still need the desk; they cost time and the room is a room.
 *
 * W27-D: a drawer pulled up over the dimmed portrait, not a page that replaces the room: the suspect stays in view
 * while you choose what to show them. The chosen item lifts out as an index card, tilted, ready to slam onto the print.
 */
export function NotebookSheet({ visible, onClose, claim, view, act, t, tried, cost, say, onPresent, suspectName }: {
  visible: boolean; onClose: () => void; claim: ClaimView | undefined; view: InvestigationView; act: Act; t: (key: string) => string;
  tried: Set<string>; cost: number; say: Say; onPresent: (itemId: string) => void; suspectName: string;
}) {
  // W37-B (B7/D1): the facts the player pinned (package D's notes) come first in the Detective layout; the Guided
  // layout is D's own Notebook, which floats them already
  const pins = usePinList(view.sessionId);
  const inset = useSafeAreaInsets();
  const win = useWindowDimensions();
  const [picked, setPicked] = useState<ChipView | null>(null);
  const close = () => { setPicked(null); onClose(); };
  const picking = !!claim;
  // W37-B (B7): at the Detective level the facts lie by the clock, not under each person's name
  const byClock = picking && presentSort(view.assistLevel) === 'time';
  const [tab, setTab] = useState<'facts' | 'evidence' | 'deductions' | 'notebook'>(byClock ? 'facts' : 'notebook');
  // W41-C1 (P2#21): the confirmed deductions were a second scroll box (~2 rows) stacked over the notebook's own scroll;
  // a tap on the third did nothing until it was scrolled inside its box. They are now a tab of their own: one scroll.
  const deds = picking ? view.chips.deductions : [];
  const tabs: ('facts' | 'evidence' | 'deductions' | 'notebook')[] = byClock ? ['facts', 'evidence', ...(deds.length ? ['deductions' as const] : [])] : deds.length ? ['notebook', 'deductions'] : [];
  const cur = tabs.length && !tabs.includes(tab) ? tabs[0] : tab;
  const tabLabel = (k: (typeof tabs)[number]) =>
    k === 'deductions' ? `${say('interview.present.tabDeductions')} · ${deds.length}`
      : k === 'notebook' ? say('interview.w27.tabNotebook')
      : `${t(`notebook.tab.${k}`)} · ${k === 'facts' ? view.notebook.facts.filter((x) => !x.private).length : view.notebook.evidence.length}`;
  // W30-G: whatever was already put on the table in this case (any suspect) is no longer "New" in the picker
  const shown = useMemo(() => new Set(view.suspects.flatMap((x) => x.log.filter((m) => m.action === 'present' && m.itemId).map((m) => m.itemId!))), [view.suspects]);
  // the drawer leaves the face in view: about the top third when picking, a strip when only reading
  const height = Math.round(Math.min(win.height - inset.top - (picking ? 190 : 110), win.height * (picking ? 0.74 : 0.86)));
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={close} statusBarTranslucent>
      <View style={s.drawerRoot}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessibilityRole="button" accessibilityLabel={say('interview.notebook.back', { name: suspectName })} testID="interview-notebook-backdrop" />
        {visible ? (
          <Animated.View entering={SlideInDown.duration(300).easing(Easing.out(Easing.cubic))} style={[s.drawer, { height }]} testID="interview-notebook">
            <View style={s.grip} />
            <View style={s.fullHead}>
              <Pressable hitSlop={12} onPress={close} accessibilityRole="button" style={s.backRow} testID="interview-notebook-close">
                <Icon name="close" size={16} tint={color.textDim} />
                <Text style={s.backLabel} numberOfLines={1}>{say('interview.notebook.back', { name: suspectName })}</Text>
              </Pressable>
              {claim ? (
                <>
                  <Text style={s.drawerTitle}>{say('interview.w27.drawerTitle')}</Text>
                  <Text style={s.claim} numberOfLines={2}>{say('interview.present.title')} {quoted(claim.text, view.locale)}</Text>
                </>
              ) : <Text style={s.fullHint}>{say('interview.notebook.hint')}</Text>}
            </View>
            {/* wave 10: a confirmed deduction can be presented too (it is the strongest thing on the desk) */}
            {tabs.length ? (
              <View style={s.clockTabs} testID="present-tabs" accessibilityRole="tablist">
                {tabs.map((k) => (
                  <Pressable
                    key={k} onPress={() => { tap(); setTab(k); }} accessibilityRole="tab" {...a11yState({ selected: cur === k })}
                    style={[s.clockTab, cur === k && s.clockTabOn]} testID={`present-tab-${k}`}
                  >
                    <Text style={[s.clockTabText, cur === k && { color: color.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                      {tabLabel(k)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            ) : null}
            <View style={{ flex: 1 }}>
              {cur === 'deductions' ? (
                <ScrollView contentContainerStyle={{ paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, gap: 6 }} showsVerticalScrollIndicator={false} testID="present-deductions">
                  <Eyebrow>{say('interview.present.deductions')}</Eyebrow>
                  {deds.map((d) => (
                    <Chip key={d.id} chip={{ ...d, type: 'deduction' }} selected={picked?.id === d.id} onPress={() => { tap(); setPicked(d); }} lines={3} />
                  ))}
                </ScrollView>
              ) : byClock && cur === 'facts' ? (
                <ScrollView contentContainerStyle={{ paddingHorizontal: space.lg }} showsVerticalScrollIndicator={false}>
                  <PresentFacts
                    view={view} t={t} say={say} picked={picked?.type === 'fact' ? picked.id : null} shown={shown} pins={pins}
                    onPick={(c: ChipView) => { tap(); setPicked(c); }}
                  />
                </ScrollView>
              ) : (
                <Notebook
                  view={view} act={act} t={t}
                  mode={picking ? 'pick' : 'browse'} accept={byClock ? ['evidence'] : ['fact', 'evidence']} shown={picking ? shown : undefined}
                  onPick={picking ? (c: ChipView) => { tap(); setPicked(c); } : undefined}
                />
              )}
            </View>
            {picking ? (
              <View style={[s.fullFoot, { paddingBottom: Math.max(inset.bottom, space.md) }]}>
                {picked ? (
                  // the chosen item, lifted out of the notebook as an index card and tilted toward the table
                  <Animated.View key={picked.id} entering={FadeInUp.duration(220).springify().damping(14)} style={s.card} testID="present-card">
                    <View style={s.cardRule} />
                    <Text style={s.cardSub}>{say('interview.w27.onTable')}</Text>
                    <Text style={s.cardText} numberOfLines={2}>{picked.label}</Text>
                    {tried.has(picked.id) ? <Text style={s.cardTried}>{say('interview.present.triedNote')}</Text> : null}
                  </Animated.View>
                ) : <Text style={s.warn}>{say('interview.present.warn')}</Text>}
                <Button
                  label={picked ? `${say('interview.present')} · ${minutes(say, cost)}` : say('interview.present.pick')}
                  disabled={!picked}
                  onPress={() => { if (picked) { const id = picked.id; setPicked(null); onPresent(id); } }}
                  icon="evidence"
                />
              </View>
            ) : null}
          </Animated.View>
        ) : null}
      </View>
    </Modal>
  );
}

/** Topics the suspect can be asked about. */
export function TopicSheet({ visible, onClose, topics, cost, say, onRaise }: {
  visible: boolean; onClose: () => void; topics: TopicV2View[]; cost: number; say: Say; onRaise: (topicId: string) => void;
}) {
  const available = topics.filter((x) => x.state === 'available');
  const raised = topics.filter((x) => x.state === 'open');
  return (
    <Sheet visible={visible} onClose={onClose} title={say('interview.raise.title')}>
      <ScrollView style={{ maxHeight: 460 }} contentContainerStyle={{ gap: space.sm }}>
        {available.length === 0 ? <Text style={s.empty}>{say('interview.raise.none')}</Text> : null}
        <View style={s.chips}>
          {available.map((x) => (
            <Pressable key={x.id} onPress={() => { tap(); onRaise(x.id); }} style={({ pressed }) => [s.chip, pressed && { opacity: 0.8 }]} accessibilityRole="button">
              <Icon name="bulb" size={15} tint={color.amber} />
              <Text style={s.chipText}>{x.label}</Text>
              {cost > 0 ? <Text style={s.chipCost}>{minutes(say, cost)}</Text> : null}
            </Pressable>
          ))}
        </View>
        {raised.length ? (
          <>
            <Eyebrow style={{ marginTop: space.md }}>{say('interview.raise.raised')}</Eyebrow>
            <View style={s.chips}>
              {raised.map((x) => (
                <View key={x.id} style={[s.chip, s.chipDone]}>
                  <Icon name="check" size={14} tint={color.textFaint} />
                  <Text style={[s.chipText, { color: color.textFaint }]}>{x.label}</Text>
                </View>
              ))}
            </View>
          </>
        ) : null}
      </ScrollView>
    </Sheet>
  );
}

const s = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: color.overlay, justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: color.bg, borderTopWidth: 1, borderColor: color.border, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg,
    paddingHorizontal: space.lg, paddingTop: space.sm, width: '100%', maxWidth: 760, alignSelf: 'center',
  },
  clockTabs: { flexDirection: 'row', gap: 4, paddingHorizontal: space.lg, paddingTop: space.sm },
  clockTab: {
    flex: 1, minHeight: 44, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10, borderTopLeftRadius: 5, borderTopRightRadius: 5,
    backgroundColor: '#5E5442', borderWidth: StyleSheet.hairlineWidth, borderColor: '#2B2519',
  },
  clockTabOn: { backgroundColor: '#E3D5B4' },
  clockTabText: { fontFamily: font.monoMedium, fontSize: 11.5, letterSpacing: 0.8, color: '#E9DEC4', textTransform: 'uppercase' },
  grip: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: color.border, marginBottom: space.md },
  head: { flexDirection: 'row', alignItems: 'center', marginBottom: space.md },
  claim: { fontFamily: font.serifItalic, fontSize: 14.5, lineHeight: 20, color: color.amber },
  drawerRoot: { flex: 1, backgroundColor: 'rgba(8,9,10,0.5)', justifyContent: 'flex-end' },
  drawer: {
    backgroundColor: color.bg, borderTopLeftRadius: radius.lg, borderTopRightRadius: radius.lg, borderTopWidth: 1, borderColor: color.paperEdge,
    width: '100%', maxWidth: 760, alignSelf: 'center', overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 24, shadowOffset: { width: 0, height: -6 }, elevation: 16,
  },
  drawerTitle: { fontFamily: font.serif, fontSize: 20, lineHeight: 25, color: color.text, marginTop: 2 },
  fullHead: { paddingHorizontal: space.lg, paddingTop: 2, paddingBottom: space.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.border, gap: 4 },
  backRow: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, alignSelf: 'flex-start' },
  card: {
    backgroundColor: color.paper, borderRadius: 2, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 10, marginBottom: 2,
    transform: [{ rotate: '-1.4deg' }, { translateY: -4 }], borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 8,
  },
  cardRule: { position: 'absolute', left: 0, right: 0, top: 24, height: 1, backgroundColor: 'rgba(158,47,53,0.45)' },
  cardSub: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.3, color: color.inkDim, textTransform: 'uppercase' },
  cardText: { fontFamily: font.serif, fontSize: 16, lineHeight: 21, color: color.ink, marginTop: 6 },
  cardTried: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.stamp, marginTop: 4 },
  backLabel: { fontFamily: font.sansMedium, fontSize: 14, color: color.text, flexShrink: 1 },
  fullHint: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 18, color: color.textDim, marginTop: space.xs },
  fullFoot: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.border, paddingHorizontal: space.lg, paddingTop: space.md, backgroundColor: color.bg, gap: space.sm },
  pickedLabel: { fontFamily: font.sansMedium, fontSize: 14, lineHeight: 20, color: color.amber },
  warn: { fontFamily: font.sans, fontSize: 12, color: color.textFaint, textAlign: 'center', marginBottom: space.sm },
  dedBlock: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.border },
  empty: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim, paddingVertical: space.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: space.md, borderRadius: radius.md,
    borderWidth: 1, borderColor: color.border, backgroundColor: color.surface,
  },
  chipDone: { backgroundColor: 'transparent', borderColor: color.borderSoft },
  chipText: { fontFamily: font.sansMedium, fontSize: 14, color: color.text },
  chipCost: { fontFamily: font.mono, fontSize: 10.5, color: color.textFaint },
});
