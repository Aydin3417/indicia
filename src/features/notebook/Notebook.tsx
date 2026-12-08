// The notebook: facts (grouped by person / time / source), evidence documents with collectable phrases,
// and people. In `pick` mode every fact / evidence / person row is a choice for `onPick` (the finale,
// the interview's "present" and the deduction book use it as their picker).
//
// W27-C: drawn as a notebook, not a list. Findings are lines written on a ruled page (times in the margin, a red
// pencil tick for anything new, the source as a reference mark), people are divider tabs down the page's right edge,
// evidence sits in sealed bags with a printed label, a document opens as the object on its index card over the typed
// document itself, and the pickers become a drawer of index cards (the picked one lifts).
import { memo, useCallback, useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { useBackClose } from '../a11y/back';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeOut, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import { itemArt, itemMotif, altOf } from '../../art';
import { DrawnItem } from '../../art/fallback';
import { FaceCrop, Textured, useArtReady } from '../../art/components';
import { useCoachAnchor, useCollapseOnScroll } from '../desk/chrome';
import type { ChipType, ChipView, EvidenceV2View, FactView, InvestigationView, Segment } from '../../../shared/api';
import { color, font, space } from '../../theme/tokens';
import { Btn, LangRoot, Rise, feel, fmt } from '../deduction/kit';
import { isOk, type Act, type Translate } from '../deduction/types';
import { playSound } from '../../sound';
import { InkStamp, useReduceMotion } from '../../feel/juice';
import { FlightFrom, FlightTo, flyFrom } from '../../feel/flight';
import { DividerTab, EvidenceBag, LINE, MARGIN_X, MarginTick, NoteTabs, PencilChoice, PinMark, RuledPage, TAB_OUT, UsedMark, sheet } from './Paper';
import { pinFirst, togglePin, usePinList, usedItems } from '../../state/notes';
import { isWorldFact } from './used';
import { upper } from '../../components/paper';
import { a11yState } from '../a11y/state';
import { usePrefs } from '../../state/prefs';
import { useTextWidths } from '../../components/FitText';

/** an index card's paper: the evidence drawings' own ground colour (median of the 37 evidence, document and lab drawings' top band: 248 / 242 / 230), so the
 * drawing and the card read as one sheet with no lighter or darker square around the drawing (ui.md D3) */
const CARD_PAPER = '#F8F2E6';

export type NotebookTab = 'facts' | 'evidence' | 'people';

/**
 * Documents opened on this device since their NEW flag was set. The server clears `isNew` on the next view or action;
 * opening a document is neither, so its badge used to linger after it had been read (PLAYTEST_V5 §5.7).
 */
const opened = new Set<string>();
const readKey = (view: InvestigationView, id: string) => `${view.sessionId}:${id}`;
const unread = (view: InvestigationView, e: EvidenceV2View) => e.isNew && !opened.has(readKey(view, e.id));
type GroupBy = 'person' | 'time' | 'source';

export interface NotebookProps {
  view: InvestigationView;
  act: Act;
  t: Translate;
  onPick?: (chip: ChipView) => void;
  mode?: 'browse' | 'pick';
  /** pick mode: which chip types can be picked (default fact, evidence, person) */
  accept?: ChipType[];
  initialTab?: NotebookTab;
  /** render without its own vertical ScrollView (when placed inside another scroll view) */
  embedded?: boolean;
  /** W23: open this item's document reader (the board's "Open it in the notebook"); `n` changes on every request */
  openDoc?: { id: string; n: number };
  /**
   * W30-G, pick mode: items already presented in this case. The server's NEW flag only moves on the next fetch, so a
   * fact shown a minute ago still came up "New" in the interview picker; these lose the tick and say "Shown".
   */
  shown?: ReadonlySet<string>;
}

export function Notebook({ view, act, t, onPick, mode = 'browse', accept = ['fact', 'evidence', 'person'], initialTab = 'facts', embedded, openDoc, shown }: NotebookProps) {
  const picking = mode === 'pick' && !!onPick;
  const all: NotebookTab[] = ['facts', 'evidence', 'people'];
  const tabs = !picking ? all : all.filter((tb) => accept.includes(tb === 'facts' ? 'fact' : tb === 'evidence' ? 'evidence' : 'person'));
  const [tab, setTab] = useState<NotebookTab>(tabs.includes(initialTab) ? initialTab : tabs[0] ?? 'facts');
  const [person, setPerson] = useState<string | null>(null);
  const [doc, setDoc] = useState<string | null>(null);
  // W27-C: the picker's last choice lifts out of the drawer (the sheet around it shows what it will present)
  const [picked, setPicked] = useState<string | null>(null);
  const pick = onPick ? (c: ChipView) => { setPicked(`${c.type}:${c.id}`); onPick(c); } : undefined;
  useEffect(() => {
    if (openDoc && view.notebook.evidence.some((e) => e.id === openDoc.id)) { setTab('evidence'); setDoc(openDoc.id); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openDoc?.id, openDoc?.n]);
  // tutorial coach (wave 10): off the Evidence tab, the notebook tip points at the Evidence tab itself
  const evTabRef = useRef<ComponentRef<typeof View>>(null);
  useCoachAnchor('coach-notebook', evTabRef, !picking && !doc && tab !== 'evidence');

  // W37-D1: the player's pins (per session, in prefs) and what has already done its work (broke a claim, proved a question)
  const pinList = usePinList(view.sessionId);
  const pins = useMemo(() => new Set(pinList), [pinList]);
  const used = useMemo(() => usedItems(view), [view]);
  const sessionId = view.sessionId;
  const onPin = useCallback((id: string) => { feel('light'); playSound('rustle'); togglePin(sessionId, id); usePrefs.getState().markCoached('pin'); }, [sessionId]);
  // W41 (P1#21): the notebook's how-to lines retire once the player has done the thing, in any case (they stayed on
  // every page of case 5). "Hold a line to pin it" goes after the first pin; "tap a phrase" after the first noted line.
  const notedFromDoc = view.notebook.facts.some((f) => f.source.type === 'document');
  useEffect(() => { if (notedFromDoc) usePrefs.getState().markCoached('readDoc'); }, [notedFromDoc]);
  const marks: Marks = { pins, pinList, used, onPin };

  const evidence = doc ? view.notebook.evidence.find((e) => e.id === doc) : undefined;
  // W29-T: Android back closes the document reader, then the person filter, before it leaves the notebook
  useBackClose(!!evidence, () => setDoc(null));
  useBackClose(!evidence && !!person, () => setPerson(null));
  if (evidence) opened.add(readKey(view, evidence.id));
  if (evidence) {
    return <LangRoot lang={view.locale}><DocumentReader view={view} ev={evidence} act={act} t={t} onBack={() => setDoc(null)} onPick={picking && accept.includes('evidence') ? pick : undefined} /></LangRoot>;
  }

  const counts: Record<NotebookTab, number> = {
    facts: view.notebook.facts.length,
    evidence: view.notebook.evidence.length,
    people: view.chips.people.length,
  };
  const newCounts: Record<NotebookTab, number> = {
    facts: view.notebook.facts.filter((f) => f.isNew).length,
    evidence: view.notebook.evidence.filter((e) => unread(view, e)).length,
    people: 0,
  };

  const body = (
    <>
      <View style={n.tabsRow}>
        <NoteTabs
          tabs={tabs}
          value={tab}
          onChange={(tb) => { feel('light'); if (tb !== tab) playSound('tab'); setTab(tb); }}
          label={(tb) => t(`notebook.tab.${tb}`)}
          count={(tb) => counts[tb]}
          badge={(tb) => newCounts[tb]}
          anchor={{ tab: 'evidence', ref: evTabRef }}
        />
      </View>
      <Scroller embedded={embedded} tab={tab}>
        {tab === 'facts' ? (
          picking ? <FactDrawer view={view} t={t} picked={picked} onPick={accept.includes('fact') ? pick : undefined} shown={shown} marks={marks} />
            : <Facts view={view} act={act} t={t} person={person} setPerson={setPerson} marks={marks} />
        ) : tab === 'evidence' ? (
          <EvidenceList view={view} act={act} t={t} onOpen={setDoc} picked={picked} onPick={picking && accept.includes('evidence') ? pick : undefined} shown={picking ? shown : undefined} marks={marks} />
        ) : (
          <People view={view} t={t} picked={picked} onPick={picking && accept.includes('person') ? pick : undefined} onFilter={(id) => { setPerson(id); setTab('facts'); }} />
        )}
      </Scroller>
    </>
  );

  return (
    <LangRoot lang={view.locale} style={embedded ? { flex: 0 } : null}>
      {embedded ? body : <Textured name="desk" opacity={0.55} tint="#17140F" style={{ flex: 1 }}>{body}</Textured>}
    </LangRoot>
  );
}

/** W37-D1: the player's own marks, passed down to every list. */
type Marks = { pins: ReadonlySet<string>; pinList: readonly string[]; used: ReadonlySet<string>; onPin: (id: string) => void };

function Scroller({ embedded, tab, children }: { embedded?: boolean; tab: NotebookTab; children: ReactNode }) {
  // on the desk tab, scrolling down folds the strip (wave 10); harmless in the pickers, where there is no strip
  const onScroll = useCollapseOnScroll();
  const pad = tab === 'facts' ? n.pageFacts : n.page;
  if (embedded) return <View style={pad}>{children}</View>;
  return <ScrollView contentContainerStyle={pad} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" onScroll={onScroll} scrollEventThrottle={32}>{children}</ScrollView>;
}

/** the reference mark after a finding: the exhibit number when it came from one, else the kind of source */
function refMark(view: InvestigationView, f: FactView, t: Translate): string {
  const ref = f.source.ref;
  if (ref) {
    const ev = view.notebook.evidence.find((e) => e.id === ref);
    if (ev) return ev.code;
  }
  if (f.source.type === 'document') {
    const ev = view.notebook.evidence.find((e) => e.name === f.source.label);
    if (ev) return ev.code;
  }
  return t(`notebook.ref.${f.source.type}`);
}

// ─────────────────────────────────────────────────────────── facts (browse): the ruled page

function Facts({ view, act, t, person, setPerson, marks }: {
  view: InvestigationView; act: Act; t: Translate; person: string | null; setPerson: (p: string | null) => void; marks: Marks;
}) {
  const [group, setGroup] = useState<GroupBy>('person');
  // W37-D1: "Unused" hides what already broke a claim or proved a question
  const [unusedOnly, setUnusedOnly] = useState(false);
  const { pins, pinList, used, onPin } = marks;
  const pinTaught = usePrefs((p) => p.coached.includes('pin'));
  const names = useMemo(() => new Map(view.chips.people.map((p) => [p.id, p.label] as const)), [view.chips.people]);
  const mine = person ? view.notebook.facts.filter((f) => f.about.includes(person)) : view.notebook.facts;
  const unusedCount = mine.filter((f) => !used.has(f.id)).length;
  const facts = unusedOnly ? mine.filter((f) => !used.has(f.id)) : mine;
  const order = useMemo(() => new Map(view.chips.people.map((p, i) => [p.id, i] as const)), [view.chips.people]);

  const groups = useMemo(() => {
    const out: { key: string; title: string; facts: FactView[] }[] = [];
    const push = (key: string, title: string, f: FactView) => {
      let g = out.find((x) => x.key === key);
      if (!g) { g = { key, title, facts: [] }; out.push(g); }
      g.facts.push(f);
    };
    // W37-D1: pinned lines lead the page in their own group (in pin order), whatever the sort
    const rest = facts.filter((f) => !pins.has(f.id));
    if (group === 'time') {
      const timed = rest.filter((f) => f.time).sort((a, b) => a.time!.localeCompare(b.time!));
      for (const f of timed) push('timed', t('notebook.group.timed'), f);
      for (const f of rest.filter((x) => !x.time)) push('untimed', t('notebook.group.untimed'), f);
    } else if (group === 'source') {
      for (const f of rest) push(`${f.source.type}:${f.source.label}`, f.source.label, f);
    } else {
      for (const f of rest) {
        if (isWorldFact(f)) continue;
        const first = person ?? f.about[0];
        push(first ?? '_', first ? names.get(first) ?? first : t('notebook.group.general'), f);
      }
      out.sort((a, b) => (a.key === '_' ? 1 : b.key === '_' ? -1 : 0));
      // W41 (P1#19): the night's world facts ("By breakfast the whole club knew…") under their own heading, last
      for (const f of rest) if (isWorldFact(f)) push(WORLD, t('notebook.group.world'), f);
    }
    // new ones first inside each group (except on the clock, where the order is the point); spent ones sink to the foot
    if (group !== 'time') for (const g of out) g.facts.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    const pinned = pinFirst(facts.filter((f) => pins.has(f.id)), (f) => f.id, pinList);
    if (pinned.length) out.unshift({ key: PINNED, title: t('notebook.pinned'), facts: pinned });
    return out;
  }, [facts, group, names, person, t, pins, pinList, used]);

  const toggle = (id: string) => { feel('light'); playSound('rustle'); setPerson(person === id ? null : id); };

  return (
    <RuledPage>
      {/* sort marks: pencilled words at the top of the page, the chosen one ringed */}
      <MarkRow label={t('notebook.sortBy')}>
        {(['person', 'time', 'source'] as GroupBy[]).map((g) => (
          <PencilChoice key={g} label={t(`notebook.group.${g}`)} on={group === g} onPress={() => { feel('light'); setGroup(g); }} />
        ))}
      </MarkRow>
      {/* W37-D1: show everything, or only what has not done its work yet */}
      <MarkRow label={t('notebook.show')}>
        <PencilChoice label={t('notebook.filter.all')} on={!unusedOnly} onPress={() => { feel('light'); setUnusedOnly(false); }} />
        <PencilChoice label={fmt(t('notebook.filter.unused'), { n: unusedCount })} on={unusedOnly} onPress={() => { feel('light'); setUnusedOnly(true); }} />
      </MarkRow>
      {/* W40-A: the hint takes the next ruled line when it does not fit one (it was shrunk, and cut on the web, at large
          text) instead of shrinking */}
      {!pins.size && view.notebook.facts.length && !pinTaught ? <Text style={n.pinHint}>{t('notebook.pinHint')}</Text> : null}
      {person ? (
        <View style={n.onlyRow}>
          <Text style={n.onlyText} numberOfLines={1}>{fmt(t('notebook.onlyPerson'), { name: names.get(person) ?? person })}</Text>
          <Pressable onPress={() => { feel('light'); setPerson(null); }} hitSlop={10} accessibilityRole="button" style={n.onlyAll}>
            <Text style={n.onlyAllText}>{t('notebook.showEveryone')}</Text>
          </Pressable>
        </View>
      ) : null}

      {facts.length === 0 ? <Text style={n.emptyLine}>{unusedOnly && mine.length ? t('notebook.noUnused') : person ? t('notebook.noFactsPerson') : t('notebook.noFacts')}</Text> : null}
      {groups.map((g, gi) => {
        const pid = group === 'person' && g.key !== '_' && g.key !== PINNED && g.key !== WORLD ? g.key : null;
        return (
          <View key={g.key}>
            <View style={n.groupHead}>
              <Text style={[n.groupTitle, pid ? n.groupTitlePerson : null, g.key === PINNED && n.groupTitlePinned]} numberOfLines={1}>{g.title}</Text>
              {pid ? (
                <DividerTab
                  name={(names.get(pid) ?? pid).split(' ')[0]}
                  index={order.get(pid) ?? gi}
                  on={person === pid}
                  top={LINE * 0.5}
                  onPress={() => toggle(pid)}
                  a11y={fmt(t(person === pid ? 'notebook.dividerAllA11y' : 'notebook.dividerA11y'), { name: names.get(pid) ?? pid })}
                />
              ) : null}
            </View>
            {g.facts.map((f, i) => (
              <FactLine key={f.id} f={f} refText={refMark(view, f, t)} t={t} act={act} delay={Math.min(i, 8) * 30}
                pinned={pins.has(f.id)} used={used.has(f.id)} onPin={onPin} />
            ))}
          </View>
        );
      })}
      <View style={{ height: LINE * 2 }} />
    </RuledPage>
  );
}

/** One finding written on the page: the time (or a dash) in the margin, a red tick if new, the line, its reference. */
/**
 * W29-T: memoised on what the line shows. Every action brings a new view object (and new fact objects), and a late
 * case has ~100 facts: the whole list used to re-render, with an animated style per line, after every tap.
 */
const sameFact = (a: FactView, b: FactView) =>
  a === b || (a.id === b.id && a.text === b.text && a.isNew === b.isNew && a.private === b.private && a.time === b.time
    && a.source.type === b.source.type && a.source.label === b.source.label && a.found.day === b.found.day && a.found.label === b.found.label);
const FactLine = memo(function FactLine({ f, refText: ref, t, act, delay, pinned, used, onPin }: {
  f: FactView; refText: string; t: Translate; act: Act; delay: number; pinned: boolean; used: boolean; onPin: (id: string) => void;
}) {
  const meta = `${t(`notebook.source.${f.source.type}`)} · ${f.source.label} · ${fmt(t('notebook.foundAt'), { day: f.found.day, time: f.found.label })}`;
  const marks = `${pinned ? `${t('notebook.pinnedA11y')}. ` : ''}${used ? `${t('notebook.usedA11y')}. ` : ''}`;
  return (
    <Ink delay={delay}>
      {/* W37-D1: hold a line to pin it (or unpin it); a spent line recedes and says so */}
      <Pressable
        onLongPress={() => onPin(f.id)}
        delayLongPress={380}
        style={[n.line, used && !pinned && n.lineUsed]}
        accessible
        accessibilityLabel={`${f.isNew ? `${t('notebook.new')}. ` : ''}${marks}${f.time ? `${f.time}. ` : ''}${f.text} (${meta})`}
        accessibilityActions={[{ name: 'longpress', label: t(pinned ? 'notebook.unpin' : 'notebook.pin') }]}
        onAccessibilityAction={(e) => { if (e.nativeEvent.actionName === 'longpress') onPin(f.id); }}
        testID={`fact-${f.id}`}
      >
        <View style={n.marginCol}>
          {pinned ? <View style={n.pin}><PinMark pop /></View> : f.isNew ? <View style={n.tick}><MarginTick delay={delay + 200} /></View> : used ? <View style={n.tick}><UsedMark /></View> : null}
          {f.time ? <Text style={n.time}>{f.time}</Text> : <Text style={n.dash}>–</Text>}
        </View>
        <Text style={[n.lineText, f.private && n.lineTextPrivate]}>
          {f.text}
          <Text style={n.ref}>{'  '}{ref}</Text>
          {used ? <Text style={n.usedWord}>{'  '}{t('notebook.used')}</Text> : null}
        </Text>
      </Pressable>
      {f.private ? <View style={n.privLine}><PrivateMark id={f.id} act={act} t={t} /></View> : null}
    </Ink>
  );
}, (p, n) => sameFact(p.f, n.f) && p.refText === n.refText && p.t === n.t && p.act === n.act && p.delay === n.delay
  && p.pinned === n.pinned && p.used === n.used && p.onPin === n.onPin);

/** A line being written: fades in with a tiny settle (none with reduce motion). */
/**
 * Two ruled lines: a pencilled label ("SORT BY") and the marks to choose from on the lower one. W33-QA kept the label to
 * one line by shrinking it; W40-A: when label and marks do not fit the line together (large text, DE "SORTIERUNG"
 * beside "Person · Uhrzeit · Quelle") the label goes up onto the first line and the marks keep the second, whole.
 */
function MarkRow({ label, children }: { label: string; children: ReactNode }) {
  const [rowW, setRowW] = useState(0);
  const [marksW, setMarksW] = useState(0);
  const { widths: [labelW], probe } = useTextWidths([label], n.sortLabel);
  const stacked = rowW > 0 && marksW > 0 && labelW > 0 && MARGIN_X + 4 + labelW + 2 + marksW > rowW;
  return (
    <View style={[n.sortRow, stacked && n.sortRowStacked]} onLayout={(e) => setRowW(e.nativeEvent.layout.width)}>
      {probe}
      <Text style={[n.sortLabel, stacked && n.sortLabelUp]} numberOfLines={1}>{label}</Text>
      <View style={n.marks} onLayout={(e) => setMarksW(e.nativeEvent.layout.width)}>{children}</View>
    </View>
  );
}

function Ink({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(reduce ? 1 : 0);
  useEffect(() => { if (!reduce) p.value = withDelay(delay, withTiming(1, { duration: 300, easing: Easing.out(Easing.cubic) })); }, [delay, p, reduce]);
  const st = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ translateX: (1 - p.value) * -4 }] }));
  return <Animated.View style={st}>{children}</Animated.View>;
}

// ─────────────────────────────────────────────────────────── facts (pick): the card drawer

/**
 * The picker: the notebook's findings as a drawer of index cards, filed under each person's divider, the newest at
 * the front. A tap pulls the card up out of the drawer (it lifts and tilts); the sheet around it shows what will be
 * presented and asks to confirm.
 */
function FactDrawer({ view, t, picked, onPick, shown, marks }: { view: InvestigationView; t: Translate; picked: string | null; onPick?: (c: ChipView) => void; shown?: ReadonlySet<string>; marks: Marks }) {
  const [person, setPerson] = useState<string | null>(null);
  const [unusedOnly, setUnusedOnly] = useState(false);
  const { pins, pinList, used, onPin } = marks;
  const names = useMemo(() => new Map(view.chips.people.map((p) => [p.id, p.label] as const)), [view.chips.people]);
  const withFacts = view.chips.people.filter((p) => view.notebook.facts.some((f) => f.about.includes(p.id) && !f.private));
  const facts = view.notebook.facts.filter((f) => !f.private && (!person || f.about.includes(person)) && (!unusedOnly || !used.has(f.id)));
  const groups = useMemo(() => {
    const out: { key: string; title: string; facts: FactView[] }[] = [];
    // W41 (P1#19): what the night changed in the world is not evidence; it files behind its own divider at the back
    for (const f of facts) {
      if (pins.has(f.id) || isWorldFact(f)) continue;
      const k = person ?? f.about[0] ?? '_';
      let g = out.find((x) => x.key === k);
      if (!g) { g = { key: k, title: k === '_' ? t('notebook.group.general') : names.get(k) ?? k, facts: [] }; out.push(g); }
      g.facts.push(f);
    }
    out.sort((a, b) => (a.key === '_' ? 1 : b.key === '_' ? -1 : 0));
    const world = facts.filter((f) => !pins.has(f.id) && isWorldFact(f));
    if (world.length) out.push({ key: WORLD, title: t('notebook.group.world'), facts: world });
    // W37-D1: pinned ones are pulled to the front of the drawer
    // W41 (P1#10): shown items no longer sink; a card that broke one claim is often the answer to the next question
    const pinned = pinFirst(facts.filter((f) => pins.has(f.id)), (f) => f.id, pinList);
    if (pinned.length) out.unshift({ key: PINNED, title: t('notebook.pinned'), facts: pinned });
    return out;
  }, [facts, names, person, t, pins, pinList, used]);
  return (
    <View>
      <Text style={n.pickHint}>{t('notebook.pickHint')}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={n.drawerTabs}>
        <DrawerTab label={t('notebook.everyone')} on={!person} onPress={() => setPerson(null)} />
        {withFacts.map((p) => <DrawerTab key={p.id} label={p.label.split(' ')[0]} on={person === p.id} onPress={() => setPerson(person === p.id ? null : p.id)} />)}
        {used.size ? <DrawerTab label={t('notebook.drawerUnused')} on={unusedOnly} onPress={() => setUnusedOnly(!unusedOnly)} /> : null}
      </ScrollView>
      {facts.length === 0 ? <Text style={n.emptyDark}>{t('notebook.noFacts')}</Text> : null}
      {groups.map((g) => (
        <View key={g.key} style={{ marginTop: space.md }}>
          <Text style={[n.drawerHead, g.key === PINNED && { color: '#E2A29C' }]}>{g.title}</Text>
          <View style={n.drawerStack}>
            {g.facts.map((f, i) => (
              <IndexCard
                key={f.id}
                n={i}
                f={f}
                refMark={refMark(view, f, t)}
                picked={picked === `fact:${f.id}`}
                onPress={onPick ? () => onPick({ type: 'fact', id: f.id, label: f.text }) : undefined}
                a11yNew={t('notebook.new')}
                shown={shown?.has(f.id) ? upper(t('w30.iv.shown'), view.locale) : undefined}
                a11yShown={t('w30.iv.shownA11y')}
                pinned={pins.has(f.id)}
                used={used.has(f.id) ? upper(t('notebook.used'), view.locale) : undefined}
                onPin={() => onPin(f.id)}
                pinLabel={t(pins.has(f.id) ? 'notebook.unpin' : 'notebook.pin')}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function DrawerTab({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={() => { feel('light'); onPress(); }} accessibilityRole="button" {...a11yState({ selected: on })} style={[n.dTab, on && n.dTabOn]}>
      <Text style={[n.dTabText, on && { color: color.ink }]} numberOfLines={1}>{label}</Text>
    </Pressable>
  );
}

/** One finding on an index card in the drawer: a red head rule, the time, the line, its reference. */
function IndexCard({ f, n: i, refMark: ref, picked, onPress, a11yNew, shown, a11yShown, pinned, used, onPin, pinLabel }: {
  f: FactView; n: number; refMark: string; picked: boolean; onPress?: () => void; a11yNew: string; shown?: string; a11yShown?: string;
  pinned?: boolean; used?: string; onPin?: () => void; pinLabel?: string;
}) {
  const fresh = f.isNew && !shown && !used;
  const reduce = useReduceMotion();
  const lift = useSharedValue(picked ? 1 : 0);
  useEffect(() => { lift.value = reduce ? (picked ? 1 : 0) : withSpring(picked ? 1 : 0, { damping: 14, stiffness: 220 }); }, [picked, lift, reduce]);
  const rest = i % 3 === 0 ? -0.5 : i % 3 === 1 ? 0.4 : -0.15;
  const st = useAnimatedStyle(() => ({
    transform: [{ translateY: -lift.value * 6 }, { rotate: `${rest - lift.value * 1.6}deg` }, { scale: 1 + lift.value * 0.015 }],
    zIndex: lift.value > 0.01 ? 5 : 0,
  }));
  const body = (
    <Animated.View style={[n.card, picked && n.cardPicked, used && !picked && !pinned && n.cardUsed, st]}>
      <View style={n.cardHeadRule} />
      <View style={n.cardTop}>
        {pinned ? <PinMark size={13} pop /> : null}
        <Text style={n.cardTime}>{f.time ?? ''}</Text>
        {fresh ? <MarginTick size={11} /> : null}
        {shown ? <Text style={n.cardShown}>{shown}</Text> : used ? <Text style={n.cardShown}>{used}</Text> : null}
        <Text style={n.cardRef}>{ref}</Text>
      </View>
      <Text style={n.cardText}>{f.text}</Text>
    </Animated.View>
  );
  if (!onPress) return body;
  return (
    <Pressable
      onPress={() => { feel('light'); onPress(); }}
      onLongPress={onPin}
      delayLongPress={380}
      accessibilityRole="button"
      {...a11yState({ selected: picked })}
      accessibilityLabel={`${fresh ? `${a11yNew}. ` : shown ? `${a11yShown ?? shown}. ` : used ? `${used}. ` : ''}${f.text}`}
      accessibilityActions={onPin && pinLabel ? [{ name: 'longpress', label: pinLabel }] : undefined}
      onAccessibilityAction={(e) => { if (e.nativeEvent.actionName === 'longpress') onPin?.(); }}
    >
      {body}
    </Pressable>
  );
}

// ─────────────────────────────────────────────────────────── evidence: sealed bags

function EvidenceList({ view, act, t, onOpen, onPick, picked, shown, marks }: {
  view: InvestigationView; act: Act; t: Translate; onOpen: (id: string) => void; onPick?: (c: ChipView) => void; picked: string | null; shown?: ReadonlySet<string>; marks: Marks;
}) {
  const { pins, pinList, used, onPin } = marks;
  // W37-D1: pinned bags first, then unread, then the rest; spent bags sink to the end
  const list = pinFirst(
    [...view.notebook.evidence].sort((a, b) => Number(unread(view, b)) - Number(unread(view, a)) || Number(used.has(a.id)) - Number(used.has(b.id))),
    (e) => e.id, pinList,
  );
  // tutorial coach: the first document with a phrase still to note is what the notebook tip points at
  const coachId = list.find((e) => (e.body ?? []).some((line) => line.some((x) => x.key && !x.collected && x.mark !== 'plain')))?.id;
  if (!list.length) return <Text style={n.emptyDark}>{t('notebook.noEvidence')}</Text>;
  return (
    <View>
      {onPick ? <Text style={n.pickHint}>{t('notebook.pickHint')}</Text> : null}
      <View style={n.grid}>
        {list.map((e, i) => (
          <Rise key={e.id} delay={Math.min(i, 8) * 30} style={n.gridCell}>
            <EvidenceCard view={view} e={e} act={act} t={t} onOpen={onOpen} onPick={onPick} coach={e.id === coachId} picked={picked === `evidence:${e.id}`} shown={shown?.has(e.id)} tilt={i % 2 ? 0.7 : -0.6}
              pinned={pins.has(e.id)} used={used.has(e.id)} onPin={onPin} />
          </Rise>
        ))}
      </View>
    </View>
  );
}

function EvidenceCard({ view, e, act, t, onOpen, onPick, coach, picked, tilt, shown, pinned, used, onPin }: {
  view: InvestigationView; e: EvidenceV2View; act: Act; t: Translate; onOpen: (id: string) => void; onPick?: (c: ChipView) => void; coach?: boolean; picked?: boolean; tilt: number; shown?: boolean;
  pinned?: boolean; used?: boolean; onPin?: (id: string) => void;
}) {
  const ref = useRef<ComponentRef<typeof View>>(null);
  useCoachAnchor('coach-notebook', ref, !!coach);
  // "N marked" only when the server marks phrases at all (assist level, stream G: Detective sends none)
  const open = (e.body ?? []).flat().filter((x) => x.key && !x.collected && x.mark === 'underline').length;
  const pic = itemArt(e.id, e.kind);
  const fresh = unread(view, e) && !shown;
  const ready = useArtReady();
  const art = pic ? (ready ? <Image source={pic.art.src} style={[n.evArtImg, pic.generic && n.evArtGeneric]} resizeMode="cover" {...noA11y} /> : null)
    : itemMotif(e.id) ? <DrawnItem id={e.id} width="100%" height="100%" /> : <Text style={n.evCodeBig}>{e.code}</Text>;
  return (
    <View ref={ref} collapsable={false} testID={`evidence-${e.id}`} style={{ transform: [{ rotate: `${picked ? tilt * 2.4 : tilt}deg` }, { translateY: picked ? -5 : 0 }] }}>
      <Pressable
        onPress={() => { feel('light'); flyFrom(`ev:${e.id}`); onOpen(e.id); }}
        onLongPress={onPin ? () => onPin(e.id) : undefined}
        delayLongPress={380}
        accessibilityRole="button"
        accessibilityLabel={`${fresh ? `${t('notebook.new')}. ` : ''}${pinned ? `${t('notebook.pinnedA11y')}. ` : ''}${used ? `${t('notebook.usedA11y')}. ` : ''}${e.code} ${e.name}`}
        accessibilityActions={onPin ? [{ name: 'longpress', label: t(pinned ? 'notebook.unpin' : 'notebook.pin') }] : undefined}
        onAccessibilityAction={(ev) => { if (ev.nativeEvent.actionName === 'longpress') onPin?.(e.id); }}
        style={({ pressed }) => ({ transform: [{ scale: pressed ? 0.98 : 1 }], opacity: used && !pinned && !picked ? 0.62 : 1 })}
      >
        <EvidenceBag code={e.code} name={e.name} kind={t(`notebook.kind.${e.kind}`)} art={<FlightFrom id={`ev:${e.id}`} style={n.evFlight}>{art}</FlightFrom>} fresh={fresh} picked={picked} sealed={t('notebook.sealed')}>
          <Text style={n.evMeta} numberOfLines={1}>
            {shown ? t('w30.iv.shown') : used ? `✓ ${t('notebook.used')}` : open ? fmt(t('notebook.marked'), { n: open }) : e.body?.length ? t('notebook.document') : e.foundAt}
          </Text>
          {e.private ? <View style={n.privBag}><PrivateMark id={e.id} act={act} t={t} compact /></View> : null}
        </EvidenceBag>
        {pinned ? <View style={n.bagPin} pointerEvents="none"><PinMark size={18} pop /></View> : null}
      </Pressable>
      {!e.private && onPick ? (
        <Pressable onPress={() => { feel('light'); onPick({ type: 'evidence', id: e.id, label: `${e.code} ${e.name}` }); }} accessibilityRole="button" accessibilityLabel={`${t('notebook.use')}: ${e.code} ${e.name}`} style={[n.useTag, picked && n.useTagOn]}>
          <Text style={[n.useTagText, picked && { color: color.paper }]}>{t('notebook.use')}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const noA11y = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

// ─────────────────────────────────────────────────────────── one document: the object on its card, the typed document

function DocumentReader({ view, ev, act, t, onBack, onPick }: {
  view: InvestigationView; ev: EvidenceV2View; act: Act; t: Translate; onBack: () => void; onPick?: (c: ChipView) => void;
}) {
  const [busyKey, setBusyKey] = useState<string | null>(null);
  // W41: read once when the document opens, so the line does not vanish under the finger mid-read
  const [readTaught] = useState(() => usePrefs.getState().coached.includes('readDoc'));
  const [gained, setGained] = useState<string[]>([]);
  // W24-P: the line just taken gets a small ink stamp where the finger was (the only other sign was a toast at the
  // top and the "collected" block below the fold)
  const [noted, setNoted] = useState<{ line: number; n: number } | null>(null);
  useEffect(() => {
    if (!noted) return;
    const id = setTimeout(() => setNoted((x) => (x?.n === noted.n ? null : x)), 1500);
    return () => clearTimeout(id);
  }, [noted]);
  // wave 10: every line can be tapped; a line that holds nothing says so (free)
  const [nothing, setNothing] = useState<{ key: number; text: string } | null>(null);
  const factText = (id: string) => view.notebook.facts.find((f) => f.id === id)?.text;
  const pic = itemArt(ev.id, ev.kind);
  const drawn = !pic && !!itemMotif(ev.id);
  // a document lifted off the pile: the page sound (handoff L), once per document opened
  useEffect(() => { playSound('slide'); }, [ev.id]);

  // W27-C: the object slides out of its bag onto the desk
  const reduce = useReduceMotion();
  const out = useSharedValue(reduce ? 1 : 0);
  useEffect(() => { if (!reduce) out.value = withTiming(1, { duration: 380, easing: Easing.out(Easing.cubic) }); }, [ev.id, out, reduce]);
  const slide = useAnimatedStyle(() => ({ opacity: Math.min(1, out.value * 1.6), transform: [{ translateY: (1 - out.value) * 28 }, { scale: 0.94 + out.value * 0.06 }, { rotate: `${-0.8 * out.value}deg` }] }));
  const sheetIn = useAnimatedStyle(() => ({ opacity: out.value, transform: [{ translateY: (1 - out.value) * 14 }] }));

  const collect = async (seg: Segment, line: number) => {
    if (!seg.key || seg.collected || busyKey) return;
    setBusyKey(seg.key);
    const r = await act('/collect', { evidenceId: ev.id, key: seg.key });
    setBusyKey(null);
    if (isOk(r) && r.event.newFacts?.length) {
      feel('light');
      setNothing(null);
      setGained((g) => [...r.event.newFacts!, ...g]);
      setNoted({ line, n: Date.now() });
    } else if (isOk(r) && r.event.outcome === 'nothing') {
      setNothing({ key: Date.now(), text: r.event.message ?? t('notebook.lineNothing') });
    }
  };

  const rel = relLabel(t(`notebook.rel.${ev.reliability}`), ev.reliability);
  const relTint = ev.reliability === 'confirmed' ? '#2F5A3A' : ev.reliability === 'questionable' ? color.stamp : color.inkDim;

  return (
    <Textured name="desk" opacity={0.55} tint="#17140F" style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[n.page, { paddingBottom: 120 }]} showsVerticalScrollIndicator={false}>
        <Pressable onPress={onBack} hitSlop={10} accessibilityRole="button" style={n.back}>
          <Text style={n.backText}>‹ {t('notebook.back')}</Text>
        </Pressable>

        {/* the object on its index card (ART_BIBLE §7): the drawing at ~60 % width on paper, a typed label under it */}
        <Animated.View style={slide}>
          <View style={n.objCard}>
            <View style={n.objArt}>
              <FlightTo id={`ev:${ev.id}`} fill="center">
              {pic ? <Image source={pic.art.src} style={[n.objImg, pic.generic && n.objImgGeneric]} resizeMode="contain" accessibilityLabel={altOf(pic.art, view.locale)} />
                : drawn ? <DrawnItem id={ev.id} width={200} height={200} />
                  : <Text style={n.evCodeBig}>{ev.code}</Text>}
              </FlightTo>
            </View>
            <View style={n.objLabel}>
              <View style={n.objLabelHead}>
                <Text style={n.objCode}>{ev.code}</Text>
                <Text style={n.objName} selectable>{ev.name}</Text>
              </View>
              <Text style={n.objDesc} selectable>{ev.description}</Text>
              <Field k={t('notebook.foundField')} v={ev.foundAt} />
              {ev.relatedPeople.length ? <Field k={t('notebook.related')} v={ev.relatedPeople.map((p) => p.name).join(', ')} /> : null}
              <Field k={t('notebook.reliability')} v={rel} tint={relTint} />
            </View>
          </View>
        </Animated.View>

        {ev.body?.length ? (
          <Animated.View style={sheetIn}>
            <Textured name="paper" opacity={0.5} tint="#EEE8DA" style={n.docSheet}>
              {/* the letterhead: whose paper this is, what kind of record, the exhibit number */}
              <View style={n.lh}>
                <View style={{ flex: 1 }}>
                  <Text style={n.lhDept} numberOfLines={1}>{t('notebook.lh.dept')}</Text>
                  <Text style={n.lhTitle} numberOfLines={1}>{t(`notebook.lh.${ev.kind}`)}</Text>
                </View>
                <View style={n.lhBox}>
                  <Text style={n.lhBoxKey}>{t('notebook.lh.exhibit')}</Text>
                  <Text style={n.lhBoxVal}>{ev.code}</Text>
                </View>
              </View>
              <View style={n.lhRule} /><View style={[n.lhRule, { marginTop: 2, opacity: 0.6 }]} />
              {readTaught ? null : <Text style={n.readHint}>{t('notebook.readHint')}</Text>}
              {ev.body.map((line, i) => (
                <View key={i}>
                  <Text style={n.docLine}>
                    {line.map((seg, j) => {
                      if (!seg.key) return <Text key={j}>{seg.text}</Text>;
                      const style = seg.collected ? n.segCollected : seg.mark === 'underline' ? n.segUnderline : n.segPlain;
                      return (
                        <Text
                          key={j}
                          style={[style, busyKey === seg.key && { opacity: 0.5 }]}
                          onPress={seg.collected ? undefined : () => collect(seg, i)}
                          // 'link', not 'button': on the web a button is an inline-block, so the full stop after an
                          // underlined phrase could wrap onto a line of its own (PLAYTEST_V5 §5.7)
                          accessibilityRole={seg.collected ? undefined : 'link'}
                          suppressHighlighting
                        >
                          {seg.text}
                        </Text>
                      );
                    })}
                  </Text>
                  {noted?.line === i ? (
                    <Animated.View key={noted.n} exiting={FadeOut.duration(260)} pointerEvents="none" style={n.noted}>
                      <InkStamp label={t('w24p.doc.noted')} tint={color.stamp} size={11} rotate={-7} style={n.notedStamp} testID="doc-noted" />
                    </Animated.View>
                  ) : null}
                </View>
              ))}
              {nothing ? (
                <Rise key={nothing.key} style={n.pencilNote}>
                  <Text style={[n.pencilNoteText, { color: color.inkDim }]} testID="doc-nothing">{nothing.text}</Text>
                </Rise>
              ) : null}
              {gained.length ? (
                <Rise key={gained[0]} style={n.pencilNote}>
                  <Text style={n.pencilNoteHead}>{t('notebook.collected')}</Text>
                  {gained.slice(0, 3).map((id) => <Text key={id} style={n.pencilNoteText}>{factText(id) ?? id}</Text>)}
                </Rise>
              ) : null}
            </Textured>
          </Animated.View>
        ) : null}

        {ev.private ? <View style={{ marginTop: space.xl }}><PrivateMark id={ev.id} act={act} t={t} dark /></View> : null}
        {onPick && !ev.private ? <Btn label={t('notebook.useThis')} onPress={() => onPick({ type: 'evidence', id: ev.id, label: `${ev.code} ${ev.name}` })} style={{ marginTop: space.xl }} /> : null}
      </ScrollView>
    </Textured>
  );
}

/** a typed form field on the index card: the key in small caps, the value on a ruled line */
function Field({ k, v, tint }: { k: string; v: string; tint?: string }) {
  return (
    <View style={n.field}>
      <Text style={n.fieldKey}>{k}</Text>
      <Text style={[n.fieldVal, tint ? { color: tint } : null]}>{v}</Text>
    </View>
  );
}

// ─────────────────────────────────────────────────────────── co-op: private notes

/**
 * Co-op only (wave 5): an item found at a private place sits in the finder's own notes. The team cannot see or use it
 * until it is read out (POST /v2/share, free). Solo views never carry `private`, so none of this shows there.
 */
function PrivateMark({ id, act, t, compact, dark }: { id: string; act: Act; t: Translate; compact?: boolean; dark?: boolean }) {
  const [busy, setBusy] = useState(false);
  const readOut = async () => {
    if (busy) return;
    setBusy(true);
    const r = await act('/share', { itemId: id });
    setBusy(false);
    if (isOk(r)) feel('light');
  };
  return (
    <View style={[n.privRow, compact && n.privCompact]} testID={`private-${id}`}>
      <Text style={[n.privStamp, dark && { color: color.burgundyBright }]}>{t('notebook.private')}</Text>
      <Btn small kind={dark ? 'secondary' : 'paper'} label={t('notebook.readOut')} onPress={readOut} busy={busy} />
    </View>
  );
}

// ─────────────────────────────────────────────────────────── people: the index page

function People({ view, t, onPick, onFilter, picked }: { view: InvestigationView; t: Translate; onPick?: (c: ChipView) => void; onFilter: (id: string) => void; picked: string | null }) {
  const suspects = new Map(view.suspects.map((x) => [x.id, x] as const));
  const people = new Map(view.people.map((x) => [x.id, x] as const));
  return (
    <RuledPage>
      <View style={{ height: LINE }} />
      {view.chips.people.map((p) => {
        const sus = suspects.get(p.id);
        const other = people.get(p.id);
        const count = view.notebook.facts.filter((f) => f.about.includes(p.id)).length;
        const on = picked === `person:${p.id}`;
        return (
          <Pressable
            key={p.id}
            onPress={() => { feel('light'); if (onPick) onPick(p); else onFilter(p.id); }}
            accessibilityRole="button"
            accessibilityLabel={p.label}
            {...a11yState(onPick ? { selected: on } : undefined)}
            style={({ pressed }) => [n.person, (pressed || on) && { backgroundColor: 'rgba(140,47,51,0.07)' }]}
          >
            <View style={n.personFace}>
              <FaceCrop id={p.id} size={40} initials={sus?.initials ?? p.label.split(' ').map((w) => w[0]).join('').slice(0, 2)} tone={sus?.portraitTone} />
            </View>
            <View style={{ flex: 1, paddingLeft: 8 }}>
              <Text style={n.personName} numberOfLines={1}>{p.label}</Text>
              <Text style={n.personRole} numberOfLines={1}>{sus ? sus.relationship : other?.role ?? ''}</Text>
            </View>
            <Text style={n.personCount}>{onPick ? t('notebook.use') : fmt(t(count === 1 ? 'notebook.factCount1' : 'notebook.factCount'), { n: count })}</Text>
          </Pressable>
        );
      })}
      <View style={{ height: LINE }} />
    </RuledPage>
  );
}

const INK = color.ink;
/** the key of the pinned group at the top of the page and the drawer */
const PINNED = '__pinned';
/** W41: the group of a night's world facts */
const WORLD = '__world';
const n = StyleSheet.create({
  tabsRow: { paddingHorizontal: 10, paddingTop: space.md },
  page: { padding: space.lg, paddingTop: space.md, paddingBottom: space.xxxl },
  pageFacts: { paddingLeft: 8, paddingRight: 8 + TAB_OUT, paddingTop: 0, paddingBottom: space.xxxl },
  // the sort marks and the "only one person" line each take whole ruled lines
  sortRow: { height: LINE * 2, flexDirection: 'row', alignItems: 'flex-end', paddingLeft: MARGIN_X + 4, paddingBottom: 0, flexWrap: 'nowrap' },
  // W40-A: label on the upper rule, the marks on the lower one (each still one ruled line)
  sortRowStacked: { flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-end' },
  sortLabelUp: { position: 'absolute', top: 5, left: MARGIN_X + 4, lineHeight: 16 },
  marks: { flexDirection: 'row', alignItems: 'flex-end', flexShrink: 0 },
  sortLabel: { flexShrink: 1, fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1, color: sheet.pencil, textTransform: 'uppercase', lineHeight: LINE, marginRight: 2 },
  // W37-D1: the "show all / unused" marks and the pin hint, each on its own ruled line
  // W38-S: two rules, like the sort row: on one rule its 34 pt marks reached 8 pt up into the sort marks above (two
  // targets overlapping where the finger lands)
  pinHint: { minHeight: LINE, lineHeight: LINE, paddingLeft: MARGIN_X + 10, paddingRight: 10, fontFamily: font.serifItalic, fontSize: 13.5, color: sheet.pencil },
  groupTitlePinned: { color: color.stamp },
  pin: { position: 'absolute', left: 3, top: 5 },
  // W41 (P1#10): "shown" is a note, not a verdict: the line stays readable (it was 0.55 and read as spent)
  lineUsed: { opacity: 0.85 },
  usedWord: { fontFamily: font.serifItalic, fontSize: 13, color: sheet.pencil },
  cardUsed: { opacity: 0.6 },
  bagPin: { position: 'absolute', right: 6, top: -6 },
  onlyRow: { height: LINE, flexDirection: 'row', alignItems: 'center', paddingLeft: MARGIN_X + 10, paddingRight: 10, gap: 10 },
  onlyText: { flex: 1, fontFamily: font.serifItalic, fontSize: 15, lineHeight: LINE, color: color.stamp },
  onlyAll: { minHeight: LINE, justifyContent: 'center' },
  onlyAllText: { fontFamily: font.serifItalic, fontSize: 14.5, color: sheet.pencil, textDecorationLine: 'underline' },
  emptyLine: { fontFamily: font.serifItalic, fontSize: 16, lineHeight: LINE, color: sheet.pencil, paddingLeft: MARGIN_X + 10, paddingRight: 12, marginTop: LINE },
  emptyDark: { fontFamily: font.sans, fontSize: 14, color: color.textFaint, marginTop: space.lg },
  groupHead: { height: LINE * 2, justifyContent: 'flex-end', paddingLeft: MARGIN_X + 10, paddingRight: 10 },
  groupTitle: { fontFamily: font.monoMedium, fontSize: 11.5, lineHeight: LINE, letterSpacing: 1.6, color: sheet.pencil, textTransform: 'uppercase' },
  groupTitlePerson: { fontFamily: font.serifBold, fontSize: 18, letterSpacing: 0, color: INK, textTransform: 'none' },
  line: { flexDirection: 'row', alignItems: 'flex-start' },
  marginCol: { width: MARGIN_X, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'flex-start', paddingRight: 6 },
  tick: { position: 'absolute', left: 5, top: 6 },
  time: { fontFamily: font.monoMedium, fontSize: 11.5, lineHeight: LINE, color: sheet.pencil },
  dash: { fontFamily: font.mono, fontSize: 12, lineHeight: LINE, color: 'rgba(103,100,93,0.55)' },
  lineText: { flex: 1, paddingLeft: 10, paddingRight: 10, fontFamily: font.serif, fontSize: 16.5, lineHeight: LINE, color: INK },
  lineTextPrivate: { color: '#5B3A3A' },
  ref: { fontFamily: font.monoMedium, fontSize: 10, letterSpacing: 0.4, color: color.stamp },
  privLine: { minHeight: LINE * 2, justifyContent: 'center', paddingLeft: MARGIN_X + 10, paddingRight: 10 },
  // the picker's drawer
  pickHint: { fontFamily: font.serifItalic, fontSize: 15, color: color.amber, marginTop: space.md, marginBottom: space.sm },
  drawerTabs: { gap: 4, paddingBottom: 2, paddingRight: space.lg },
  dTab: { minHeight: 40, paddingHorizontal: 12, justifyContent: 'center', borderTopLeftRadius: 5, borderTopRightRadius: 5, backgroundColor: '#5E5442', borderWidth: StyleSheet.hairlineWidth, borderColor: '#2B2519' },
  dTabOn: { backgroundColor: sheet.manila[0] },
  dTabText: { fontFamily: font.monoMedium, fontSize: 11.5, letterSpacing: 0.8, color: '#E9DEC4', textTransform: 'uppercase' },
  drawerHead: { fontFamily: font.mono, fontSize: 11, letterSpacing: 1.4, color: color.textFaint, textTransform: 'uppercase', marginBottom: 6 },
  drawerStack: { gap: 6 },
  card: {
    backgroundColor: '#F1EBDD', borderRadius: 2, paddingHorizontal: 12, paddingTop: 6, paddingBottom: 10,
    borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge,
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  cardPicked: { borderColor: color.amber, borderWidth: 1.5, shadowOpacity: 0.6, shadowRadius: 10, shadowOffset: { width: 0, height: 8 } },
  cardHeadRule: { position: 'absolute', left: 0, right: 0, top: 25, height: 1, backgroundColor: 'rgba(168,58,56,0.45)' },
  cardTop: { height: 18, flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 5 },
  cardTime: { fontFamily: font.monoMedium, fontSize: 11.5, color: sheet.pencil, minWidth: 0 },
  cardRef: { marginLeft: 'auto', fontFamily: font.monoMedium, fontSize: 10, color: color.stamp, letterSpacing: 0.4 },
  // W30-G: a fact already presented in this case: pencil, not the red NEW tick
  cardShown: { fontFamily: font.mono, fontSize: 10, color: sheet.pencil, letterSpacing: 0.4 },
  cardText: { fontFamily: font.serif, fontSize: 16, lineHeight: 22, color: INK },
  // evidence
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: space.lg, marginTop: space.md },
  gridCell: { width: '48%' },
  evArtImg: { width: '100%', height: '100%' },
  // W28-S: the bag's picture as a flight source / the reader's object as its destination (src/feel/flight.tsx)
  evFlight: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  evArtGeneric: { opacity: 0.9 },
  evCodeBig: { fontFamily: font.monoMedium, fontSize: 22, letterSpacing: 2, color: color.stamp },
  evMeta: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 0.3, color: color.inkDim },
  privBag: { marginTop: 4 },
  useTag: {
    alignSelf: 'center', marginTop: 8, minHeight: 44, minWidth: 96, paddingHorizontal: 16, justifyContent: 'center', alignItems: 'center',
    backgroundColor: color.paper, borderRadius: 3, borderWidth: 1, borderColor: color.ink,
  },
  useTagOn: { backgroundColor: color.stamp, borderColor: color.stamp },
  useTagText: { fontFamily: font.monoMedium, fontSize: 12.5, letterSpacing: 1.6, color: color.ink, textTransform: 'uppercase' },
  // document reader
  back: { paddingVertical: space.sm, marginBottom: space.sm, alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  backText: { fontFamily: font.sansMedium, fontSize: 14, color: color.textDim },
  objCard: {
    backgroundColor: CARD_PAPER, borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, paddingTop: space.lg,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: 4,
  },
  objArt: { alignSelf: 'center', width: '62%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  objImg: { width: '100%', height: '100%' },
  objImgGeneric: { width: '88%', height: '88%', borderRadius: 2 },
  objLabel: { marginTop: space.lg, borderTopWidth: 1, borderTopColor: color.paperEdge, borderStyle: 'dashed', paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, gap: 6 },
  objLabelHead: { flexDirection: 'row', gap: space.md, alignItems: 'baseline' },
  objCode: { fontFamily: font.monoMedium, fontSize: 12.5, color: color.stamp, letterSpacing: 1 },
  objName: { flex: 1, fontFamily: font.monoMedium, fontSize: 15, lineHeight: 20, color: INK },
  objDesc: { fontFamily: font.serif, fontSize: 15.5, lineHeight: 22, color: '#34322D', marginTop: 2, marginBottom: 4 },
  field: { flexDirection: 'row', alignItems: 'baseline', gap: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(30,29,27,0.3)', paddingBottom: 3 },
  fieldKey: { width: 92, fontFamily: font.mono, fontSize: 10, letterSpacing: 1, color: color.inkDim, textTransform: 'uppercase' },
  fieldVal: { flex: 1, fontFamily: font.monoMedium, fontSize: 12.5, lineHeight: 17, color: INK },
  docSheet: {
    marginTop: space.xl, borderRadius: 1, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, padding: space.lg, paddingTop: space.md,
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  lh: { flexDirection: 'row', alignItems: 'flex-end', gap: space.md },
  lhDept: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.4, color: color.inkDim, textTransform: 'uppercase' },
  lhTitle: { fontFamily: font.serifBold, fontSize: 19, lineHeight: 24, letterSpacing: 0.4, color: INK, marginTop: 2 },
  lhBox: { borderWidth: 1, borderColor: INK, paddingHorizontal: 7, paddingVertical: 3, alignItems: 'center' },
  lhBoxKey: { fontFamily: font.mono, fontSize: 8.5, letterSpacing: 1, color: color.inkDim, textTransform: 'uppercase' },
  lhBoxVal: { fontFamily: font.monoMedium, fontSize: 13, color: color.stamp, letterSpacing: 0.8 },
  lhRule: { height: 1.2, backgroundColor: INK, marginTop: space.sm },
  readHint: { fontFamily: font.serifItalic, fontSize: 13.5, color: sheet.pencil, marginTop: space.sm, marginBottom: space.sm },
  docLine: { fontFamily: font.mono, fontSize: 13, lineHeight: 22, color: INK, marginBottom: 2 },
  // collectable phrases: underlined in pencil; taken ones get a soft highlighter wash
  segUnderline: { textDecorationLine: 'underline', textDecorationColor: 'rgba(60,58,54,0.85)', textDecorationStyle: 'solid', color: INK, fontFamily: font.monoMedium },
  segPlain: { color: INK },
  segCollected: { backgroundColor: 'rgba(196,160,84,0.30)', color: INK },
  noted: { position: 'absolute', right: -6, top: -10 },
  notedStamp: { backgroundColor: color.paper },
  pencilNote: { marginTop: space.md, borderLeftWidth: 2, borderLeftColor: color.amber, paddingLeft: space.md, gap: 2 },
  pencilNoteHead: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 1.2, color: '#8A6E37', textTransform: 'uppercase' },
  pencilNoteText: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 21, color: INK },
  privCompact: { marginTop: 0, flexDirection: 'column', alignItems: 'flex-start', gap: 4 },
  privRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm },
  privStamp: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 1.2, color: color.stamp, textTransform: 'uppercase', flexShrink: 1 },
  // people: an index page, two ruled lines a person
  person: { height: LINE * 2, flexDirection: 'row', alignItems: 'center', paddingRight: 12 },
  personFace: { width: MARGIN_X, alignItems: 'center' },
  personName: { fontFamily: font.serifBold, fontSize: 17, lineHeight: LINE, color: INK },
  personRole: { fontFamily: font.serifItalic, fontSize: 14, lineHeight: LINE - 4, color: sheet.pencil },
  personCount: { fontFamily: font.monoMedium, fontSize: 11, color: color.stamp, letterSpacing: 0.4 },
});

/** A reliability grade in the UI language; an unknown grade shows as sent. */
function relLabel(translated: string, raw: string): string {
  return translated.startsWith('notebook.') ? raw : translated;
}
