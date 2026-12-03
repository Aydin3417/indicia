// The notebook: facts (grouped by person / time / source), evidence documents with collectable phrases,
// and people. In `pick` mode every fact / evidence / person row is a choice for `onPick` (the finale,
// the interview's "present" and the deduction book use it as their picker).
import { useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { itemArt, itemMotif, altOf } from '../../art';
import { DrawnItem } from '../../art/fallback';
import { FaceCrop, useArtReady } from '../../art/components';
import { useCoachAnchor, useCollapseOnScroll } from '../desk/chrome';

/** an index card's paper: the evidence drawings' own ground colour (median of the 37 evidence, document and lab drawings' top band: 248 / 242 / 230), so the
 * drawing and the card read as one sheet with no lighter or darker square around the drawing (ui.md D3) */
const CARD_PAPER = '#F8F2E6';
import type { ChipType, ChipView, EvidenceV2View, FactView, InvestigationView, Segment } from '../../../shared/api';
import { color, font, radius, space } from '../../theme/tokens';
import { Btn, Eyebrow, LangRoot, MoreText, NewDot, Rise, feel, fmt } from '../deduction/kit';
import { isOk, type Act, type Translate } from '../deduction/types';
import { playSound } from '../../sound';
import Animated, { FadeOut } from 'react-native-reanimated';
import { InkStamp } from '../../feel/juice';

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
}

export function Notebook({ view, act, t, onPick, mode = 'browse', accept = ['fact', 'evidence', 'person'], initialTab = 'facts', embedded, openDoc }: NotebookProps) {
  const picking = mode === 'pick' && !!onPick;
  const all: NotebookTab[] = ['facts', 'evidence', 'people'];
  const tabs = !picking ? all : all.filter((tb) => accept.includes(tb === 'facts' ? 'fact' : tb === 'evidence' ? 'evidence' : 'person'));
  const [tab, setTab] = useState<NotebookTab>(tabs.includes(initialTab) ? initialTab : tabs[0] ?? 'facts');
  const [person, setPerson] = useState<string | null>(null);
  const [doc, setDoc] = useState<string | null>(null);
  useEffect(() => {
    if (openDoc && view.notebook.evidence.some((e) => e.id === openDoc.id)) { setTab('evidence'); setDoc(openDoc.id); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openDoc?.id, openDoc?.n]);
  // tutorial coach (wave 10): off the Evidence tab, the notebook tip points at the Evidence tab itself
  const evTabRef = useRef<ComponentRef<typeof View>>(null);
  useCoachAnchor('coach-notebook', evTabRef, !picking && !doc && tab !== 'evidence');

  const evidence = doc ? view.notebook.evidence.find((e) => e.id === doc) : undefined;
  if (evidence) opened.add(readKey(view, evidence.id));
  if (evidence) {
    return <LangRoot lang={view.locale}><DocumentReader view={view} ev={evidence} act={act} t={t} onBack={() => setDoc(null)} onPick={picking && accept.includes('evidence') ? onPick : undefined} /></LangRoot>;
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

  return (
    <LangRoot lang={view.locale} style={embedded ? { flex: 0 } : null}>
      <View style={s.tabs} accessibilityRole="tablist">
        {tabs.map((tb) => (
          <Pressable
            key={tb}
            ref={tb === 'evidence' ? evTabRef : undefined}
            onPress={() => { feel('light'); setTab(tb); }}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === tb }}
            style={[s.tab, tab === tb && s.tabOn]}
          >
            <Text style={[s.tabText, tab === tb && { color: color.text }]}>{t(`notebook.tab.${tb}`)}</Text>
            <Text style={[s.tabCount, newCounts[tb] ? { color: color.burgundyBright } : null]}>{newCounts[tb] ? `+${newCounts[tb]}` : counts[tb]}</Text>
          </Pressable>
        ))}
      </View>
      {picking ? <Text style={s.pickHint}>{t('notebook.pickHint')}</Text> : null}
      <Scroller embedded={embedded}>
        {tab === 'facts' ? (
          <Facts view={view} act={act} t={t} person={person} setPerson={setPerson} onPick={picking && accept.includes('fact') ? onPick : undefined} />
        ) : tab === 'evidence' ? (
          <EvidenceList view={view} act={act} t={t} onOpen={setDoc} onPick={picking && accept.includes('evidence') ? onPick : undefined} />
        ) : (
          <People view={view} t={t} onPick={picking && accept.includes('person') ? onPick : undefined} onFilter={(id) => { setPerson(id); setTab('facts'); }} />
        )}
      </Scroller>
    </LangRoot>
  );
}

function Scroller({ embedded, children }: { embedded?: boolean; children: ReactNode }) {
  // on the desk tab, scrolling down folds the strip (wave 10); harmless in the pickers, where there is no strip
  const onScroll = useCollapseOnScroll();
  if (embedded) return <View style={s.page}>{children}</View>;
  return <ScrollView contentContainerStyle={s.page} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" onScroll={onScroll} scrollEventThrottle={32}>{children}</ScrollView>;
}

// ─────────────────────────────────────────────────────────── facts

function Facts({ view, act, t, person, setPerson, onPick }: {
  view: InvestigationView; act: Act; t: Translate; person: string | null; setPerson: (p: string | null) => void; onPick?: (c: ChipView) => void;
}) {
  const [group, setGroup] = useState<GroupBy>('person');
  const names = useMemo(() => new Map(view.chips.people.map((p) => [p.id, p.label] as const)), [view.chips.people]);
  const facts = person ? view.notebook.facts.filter((f) => f.about.includes(person)) : view.notebook.facts;
  const withFacts = view.chips.people.filter((p) => view.notebook.facts.some((f) => f.about.includes(p.id)));

  const groups = useMemo(() => {
    const out: { key: string; title: string; facts: FactView[] }[] = [];
    const push = (key: string, title: string, f: FactView) => {
      let g = out.find((x) => x.key === key);
      if (!g) { g = { key, title, facts: [] }; out.push(g); }
      g.facts.push(f);
    };
    if (group === 'time') {
      const timed = facts.filter((f) => f.time).sort((a, b) => a.time!.localeCompare(b.time!));
      for (const f of timed) push('timed', t('notebook.group.timed'), f);
      for (const f of facts.filter((x) => !x.time)) push('untimed', t('notebook.group.untimed'), f);
    } else if (group === 'source') {
      for (const f of facts) push(`${f.source.type}:${f.source.label}`, f.source.label, f);
    } else {
      for (const f of facts) {
        const first = person ?? f.about[0];
        push(first ?? '_', first ? names.get(first) ?? first : t('notebook.group.general'), f);
      }
      out.sort((a, b) => (a.key === '_' ? 1 : b.key === '_' ? -1 : 0));
    }
    // new ones first inside each group
    for (const g of out) g.facts.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    return out;
  }, [facts, group, names, person, t]);

  return (
    <View>
      <View style={s.groupRow}>
        <Eyebrow>{t('notebook.groupBy')}</Eyebrow>
        {(['person', 'time', 'source'] as GroupBy[]).map((g) => (
          <Pressable key={g} onPress={() => { feel('light'); setGroup(g); }} accessibilityRole="button" accessibilityState={{ selected: group === g }} style={[s.mini, group === g && s.miniOn]}>
            <Text style={[s.miniText, group === g && { color: color.text }]}>{t(`notebook.group.${g}`)}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.pills}>
        <Pill label={t('notebook.everyone')} on={!person} onPress={() => setPerson(null)} />
        {withFacts.map((p) => <Pill key={p.id} label={p.label} on={person === p.id} onPress={() => setPerson(person === p.id ? null : p.id)} />)}
      </ScrollView>

      {facts.length === 0 ? <Text style={s.empty}>{person ? t('notebook.noFactsPerson') : t('notebook.noFacts')}</Text> : null}
      {groups.map((g) => (
        <View key={g.key} style={{ marginTop: space.lg }}>
          <Eyebrow>{g.title}</Eyebrow>
          <View style={{ marginTop: space.sm, gap: 6 }}>
            {g.facts.map((f, i) => (
              <Rise key={f.id} delay={Math.min(i, 8) * 25}>
                <FactRow f={f} t={t} act={act} onPick={onPick && !f.private ? () => onPick({ type: 'fact', id: f.id, label: f.text }) : undefined} />
              </Rise>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function FactRow({ f, t, act, onPick }: { f: FactView; t: Translate; act: Act; onPick?: () => void }) {
  const body = (
    <View style={[s.fact, f.isNew && s.factNew, f.private && s.private]}>
      <View style={{ flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' }}>
        {f.time ? <Text style={s.time}>{f.time}</Text> : null}
        <Text style={s.factText}>{f.text}</Text>
        {f.isNew ? <NewDot label={t('notebook.new')} /> : null}
      </View>
      <Text style={s.factMeta} numberOfLines={1}>
        {t(`notebook.source.${f.source.type}`)} · {f.source.label} · {fmt(t('notebook.foundAt'), { day: f.found.day, time: f.found.label })}
      </Text>
      {f.private ? <PrivateMark id={f.id} act={act} t={t} /> : null}
    </View>
  );
  if (!onPick) return body;
  return (
    <Pressable onPress={() => { feel('light'); onPick(); }} accessibilityRole="button" accessibilityLabel={f.text} style={({ pressed }) => ({ opacity: pressed ? 0.8 : 1 })}>
      {body}
    </Pressable>
  );
}

function Pill({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={() => { feel('light'); onPress(); }} accessibilityRole="button" accessibilityState={{ selected: on }} style={[s.pill, on && s.pillOn]}>
      <Text style={[s.pillText, on && { color: color.text }]}>{label}</Text>
    </Pressable>
  );
}

// ─────────────────────────────────────────────────────────── evidence

/**
 * Evidence as physical index cards (wave 10, ui.md D5): a two-column grid, each card the item's drawing large on
 * paper with its typed code under it. The drawing is multiplied onto the card so its own off-white ground melts
 * into the card instead of sitting on it as a lighter square (D3).
 */
function EvidenceList({ view, act, t, onOpen, onPick }: { view: InvestigationView; act: Act; t: Translate; onOpen: (id: string) => void; onPick?: (c: ChipView) => void }) {
  const list = [...view.notebook.evidence].sort((a, b) => Number(unread(view, b)) - Number(unread(view, a)));
  // tutorial coach: the first document with a phrase still to note is what the notebook tip points at
  const coachId = list.find((e) => (e.body ?? []).some((line) => line.some((x) => x.key && !x.collected && x.mark !== 'plain')))?.id;
  if (!list.length) return <Text style={s.empty}>{t('notebook.noEvidence')}</Text>;
  return (
    <View style={s.grid}>
      {list.map((e, i) => (
        <Rise key={e.id} delay={Math.min(i, 8) * 30} style={s.gridCell}>
          <EvidenceCard view={view} e={e} act={act} t={t} onOpen={onOpen} onPick={onPick} coach={e.id === coachId} />
        </Rise>
      ))}
    </View>
  );
}

function EvidenceCard({ view, e, act, t, onOpen, onPick, coach }: {
  view: InvestigationView; e: EvidenceV2View; act: Act; t: Translate; onOpen: (id: string) => void; onPick?: (c: ChipView) => void; coach?: boolean;
}) {
  const ref = useRef<ComponentRef<typeof View>>(null);
  useCoachAnchor('coach-notebook', ref, !!coach);
  // "N marked" only when the server marks phrases at all (assist level, stream G: Detective sends none)
  const open = (e.body ?? []).flat().filter((x) => x.key && !x.collected && x.mark === 'underline').length;
  const pic = itemArt(e.id, e.kind);
  const fresh = unread(view, e);
  const ready = useArtReady();
  return (
    <View ref={ref} collapsable={false} style={[s.evCard, fresh && s.evCardNew, e.private && s.private]} testID={`evidence-${e.id}`}>
      <Pressable onPress={() => { feel('light'); onOpen(e.id); }} accessibilityRole="button" accessibilityLabel={`${e.code} ${e.name}`} style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
        <View style={s.evArt}>
          {pic ? (ready ? <Image source={pic.art.src} style={[s.evArtImg, pic.generic && s.evArtGeneric]} resizeMode="cover" {...noA11y} /> : null)
            : itemMotif(e.id) ? <DrawnItem id={e.id} width="100%" height="100%" /> : <Text style={s.evCodeBig}>{e.code}</Text>}
          {fresh ? <View style={s.evNew}><NewDot label={t('notebook.new')} /></View> : null}
        </View>
        <View style={s.evLabel}>
          <Text style={s.evCodeCard}>{e.code}</Text>
          <Text style={s.evNameCard} numberOfLines={2}>{e.name}</Text>
          <Text style={s.evMeta} numberOfLines={1}>
            {t(`notebook.kind.${e.kind}`)}
            {open ? ` · ${fmt(t('notebook.marked'), { n: open })}` : e.body?.length ? ` · ${t('notebook.document')}` : ''}
          </Text>
        </View>
      </Pressable>
      {e.private ? <View style={{ paddingHorizontal: 8, paddingBottom: 8 }}><PrivateMark id={e.id} act={act} t={t} compact /></View>
        : onPick ? <Btn small kind="paper" label={t('notebook.use')} onPress={() => onPick({ type: 'evidence', id: e.id, label: `${e.code} ${e.name}` })} style={{ margin: 8, marginTop: 0 }} /> : null}
    </View>
  );
}

const noA11y = { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };

function DocumentReader({ view, ev, act, t, onBack, onPick }: {
  view: InvestigationView; ev: EvidenceV2View; act: Act; t: Translate; onBack: () => void; onPick?: (c: ChipView) => void;
}) {
  const [busyKey, setBusyKey] = useState<string | null>(null);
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
  useEffect(() => { playSound('page'); }, [ev.id]);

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

  return (
    <ScrollView contentContainerStyle={[s.page, { paddingBottom: 120 }]} showsVerticalScrollIndicator={false}>
      <Pressable onPress={onBack} hitSlop={10} accessibilityRole="button" style={s.back}>
        <Text style={s.backText}>‹ {t('notebook.back')}</Text>
      </Pressable>
      {drawn ? (
        // W24-N: an object drawn in ink on the same index card
        <View style={s.card}>
          <DrawnItem id={ev.id} width={212} height={212} />
          <View style={s.cardLabel}>
            <Text style={s.cardCode}>{ev.code}</Text>
            <Text style={s.cardName} numberOfLines={2}>{ev.name}</Text>
          </View>
        </View>
      ) : null}
      {pic ? (
        // the object on its index card (ART_BIBLE §7): the drawing at ~60 % width, a typed label under it. Items without
        // a picture of their own get their document / lab type's drawing (or the spot they were found at) instead.
        <View style={s.card}>
          <Image source={pic.art.src} style={[s.cardImg, pic.generic && s.cardImgGeneric]} resizeMode="contain" accessibilityLabel={altOf(pic.art, view.locale)} />
          <View style={s.cardLabel}>
            <Text style={s.cardCode}>{ev.code}</Text>
            <Text style={s.cardName} numberOfLines={2}>{ev.name}</Text>
          </View>
        </View>
      ) : null}
      {pic || drawn ? <Eyebrow style={{ marginTop: space.lg }}>{ev.foundAt}</Eyebrow> : (
        <>
          <Eyebrow>{ev.code} · {ev.foundAt}</Eyebrow>
          <Text style={s.h1} selectable>{ev.name}</Text>
        </>
      )}
      <View style={{ marginTop: space.sm }}>
        <MoreText style={s.desc} moreLabel={t('notebook.more')} lessLabel={t('notebook.less')}>{ev.description}</MoreText>
      </View>

      {ev.body?.length ? (
        <View style={s.paper}>
          <Text style={s.paperHint}>{t('notebook.readHint')}</Text>
          {ev.body.map((line, i) => (
            <View key={i}>
            <Text style={s.docLine}>
              {line.map((seg, j) => {
                if (!seg.key) return <Text key={j}>{seg.text}</Text>;
                const style = seg.collected ? s.segCollected : seg.mark === 'underline' ? s.segUnderline : s.segPlain;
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
              <Animated.View key={noted.n} exiting={FadeOut.duration(260)} pointerEvents="none" style={s.noted}>
                <InkStamp label={t('w24p.doc.noted')} tint={color.stamp} size={11} rotate={-7} style={s.notedStamp} testID="doc-noted" />
              </Animated.View>
            ) : null}
            </View>
          ))}
        </View>
      ) : null}

      {nothing ? (
        <Rise key={nothing.key} style={s.gained}>
          <Text style={[s.gainedText, { color: color.textDim }]} testID="doc-nothing">{nothing.text}</Text>
        </Rise>
      ) : null}
      {gained.length ? (
        <Rise key={gained[0]} style={s.gained}>
          <Eyebrow tint={color.amber}>{t('notebook.collected')}</Eyebrow>
          {gained.slice(0, 3).map((id) => <Text key={id} style={s.gainedText}>{factText(id) ?? id}</Text>)}
        </Rise>
      ) : null}

      {ev.relatedPeople.length ? (
        <Text style={[s.factMeta, { marginTop: space.lg }]}>{t('notebook.related')}: {ev.relatedPeople.map((p) => p.name).join(', ')}</Text>
      ) : null}
      <Text style={[s.factMeta, { marginTop: 4 }]}>{t('notebook.reliability')}: {relLabel(t(`notebook.rel.${ev.reliability}`), ev.reliability)}</Text>

      {ev.private ? <View style={{ marginTop: space.xl }}><PrivateMark id={ev.id} act={act} t={t} /></View> : null}
      {onPick && !ev.private ? <Btn label={t('notebook.useThis')} onPress={() => onPick({ type: 'evidence', id: ev.id, label: `${ev.code} ${ev.name}` })} style={{ marginTop: space.xl }} /> : null}
    </ScrollView>
  );
}

// ─────────────────────────────────────────────────────────── co-op: private notes

/**
 * Co-op only (wave 5): an item found at a private place sits in the finder's own notes. The team cannot see or use it
 * until it is read out (POST /v2/share, free). Solo views never carry `private`, so none of this shows there.
 */
function PrivateMark({ id, act, t, compact }: { id: string; act: Act; t: Translate; compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  const readOut = async () => {
    if (busy) return;
    setBusy(true);
    const r = await act('/share', { itemId: id });
    setBusy(false);
    if (isOk(r)) feel('light');
  };
  return (
    <View style={[s.privRow, compact && s.privCompact]} testID={`private-${id}`}>
      <Text style={s.privStamp}>{t('notebook.private')}</Text>
      <Btn small kind="secondary" label={t('notebook.readOut')} onPress={readOut} busy={busy} />
    </View>
  );
}

// ─────────────────────────────────────────────────────────── people

function People({ view, t, onPick, onFilter }: { view: InvestigationView; t: Translate; onPick?: (c: ChipView) => void; onFilter: (id: string) => void }) {
  const suspects = new Map(view.suspects.map((x) => [x.id, x] as const));
  const people = new Map(view.people.map((x) => [x.id, x] as const));
  return (
    <View style={{ gap: 6, marginTop: space.md }}>
      {view.chips.people.map((p) => {
        const sus = suspects.get(p.id);
        const other = people.get(p.id);
        const n = view.notebook.facts.filter((f) => f.about.includes(p.id)).length;
        return (
          <Pressable
            key={p.id}
            onPress={() => { feel('light'); if (onPick) onPick(p); else onFilter(p.id); }}
            accessibilityRole="button"
            accessibilityLabel={p.label}
            style={({ pressed }) => [s.person, pressed && { opacity: 0.85 }]}
          >
            <FaceCrop id={p.id} size={42} initials={sus?.initials ?? p.label.split(' ').map((w) => w[0]).join('').slice(0, 2)} tone={sus?.portraitTone} />
            <View style={{ flex: 1 }}>
              <Text style={s.evName}>{p.label}</Text>
              <Text style={s.factMeta} numberOfLines={1}>{sus ? sus.relationship : other?.role ?? ''}</Text>
            </View>
            <Text style={s.personCount}>{onPick ? t('notebook.use') : fmt(t(n === 1 ? 'notebook.factCount1' : 'notebook.factCount'), { n })}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  private: { borderColor: color.burgundy, borderStyle: 'dashed' },
  privCompact: { marginTop: 0, flexDirection: 'column', alignItems: 'flex-end', gap: 4 },
  privRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.sm, marginTop: space.sm },
  privStamp: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 1.2, color: color.burgundyBright, textTransform: 'uppercase', flexShrink: 1 },
  page: { padding: space.lg, paddingTop: space.sm, paddingBottom: space.xxxl },
  tabs: { flexDirection: 'row', marginHorizontal: space.lg, marginTop: space.md, borderWidth: 1, borderColor: color.border, borderRadius: radius.md, padding: 3, gap: 3 },
  tab: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6, paddingVertical: 9, borderRadius: radius.sm },
  tabOn: { backgroundColor: color.elevated },
  tabText: { fontFamily: font.sansMedium, fontSize: 13, color: color.textFaint },
  tabCount: { fontFamily: font.mono, fontSize: 11, color: color.textFaint },
  pickHint: { fontFamily: font.sans, fontSize: 12, color: color.amber, marginHorizontal: space.lg, marginTop: space.sm },
  groupRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: space.md },
  mini: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.sm },
  miniOn: { backgroundColor: color.elevated },
  miniText: { fontFamily: font.sansMedium, fontSize: 12, color: color.textFaint },
  pills: { gap: 6, paddingVertical: space.md },
  pill: { borderWidth: 1, borderColor: color.border, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
  pillOn: { borderColor: color.burgundyBright, backgroundColor: color.burgundyDeep },
  pillText: { fontFamily: font.sansMedium, fontSize: 12, color: color.textDim },
  empty: { fontFamily: font.sans, fontSize: 14, color: color.textFaint, marginTop: space.lg },
  fact: { backgroundColor: color.surface, borderWidth: 1, borderColor: color.borderSoft, borderRadius: radius.md, padding: space.md, gap: 6 },
  factNew: { borderLeftWidth: 2, borderLeftColor: color.burgundyBright },
  time: { fontFamily: font.monoMedium, fontSize: 12.5, lineHeight: 20, color: color.greenBright },
  factText: { flex: 1, fontFamily: font.sans, fontSize: 14.5, lineHeight: 20, color: color.text },
  factMeta: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 0.3, color: color.textFaint, marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: space.md, marginTop: space.md },
  gridCell: { width: '48.5%' },
  evCard: {
    backgroundColor: CARD_PAPER, borderRadius: radius.sm, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  evCardNew: { borderColor: color.burgundyBright, borderWidth: 1 },
  evArt: { width: '100%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: CARD_PAPER },
  evArtImg: { width: '100%', height: '100%' },
  evArtGeneric: { opacity: 0.9 },
  evCodeBig: { fontFamily: font.monoMedium, fontSize: 22, letterSpacing: 2, color: color.stamp },
  evNew: { position: 'absolute', top: 6, right: 6 },
  evLabel: { borderTopWidth: 1, borderTopColor: color.paperEdge, borderStyle: 'dashed', paddingHorizontal: 9, paddingTop: 7, paddingBottom: 9, gap: 2 },
  evCodeCard: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1, color: color.stamp },
  evNameCard: { fontFamily: font.monoMedium, fontSize: 13, lineHeight: 17, color: color.ink },
  evMeta: { fontFamily: font.mono, fontSize: 10, letterSpacing: 0.3, color: color.inkDim },
  card: { borderRadius: radius.sm, borderWidth: 1, borderColor: color.paperEdge, alignItems: 'center', paddingTop: space.lg, marginTop: space.sm, backgroundColor: CARD_PAPER },
  cardImg: { width: 212, height: 212 },
  cardImgGeneric: { width: 184, height: 184, borderRadius: 2 },
  cardLabel: { alignSelf: 'stretch', borderTopWidth: 1, borderTopColor: color.paperEdge, borderStyle: 'dashed', marginTop: space.sm, paddingHorizontal: space.lg, paddingVertical: space.md, flexDirection: 'row', gap: space.md, alignItems: 'baseline' },
  cardCode: { fontFamily: font.monoMedium, fontSize: 12, color: color.stamp, letterSpacing: 1 },
  cardName: { flex: 1, fontFamily: font.monoMedium, fontSize: 14, lineHeight: 19, color: color.ink },
  evName: { fontFamily: font.sansMedium, fontSize: 14.5, lineHeight: 20, color: color.text, flexShrink: 1 },
  back: { paddingVertical: space.sm, marginBottom: space.sm, alignSelf: 'flex-start' },
  backText: { fontFamily: font.sansMedium, fontSize: 14, color: color.textDim },
  h1: { fontFamily: font.serif, fontSize: 24, lineHeight: 29, color: color.text, marginTop: 4 },
  desc: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.textDim },
  paper: { marginTop: space.lg, backgroundColor: color.paper, borderRadius: radius.sm, borderWidth: 1, borderColor: color.paperEdge, padding: space.lg, gap: 4 },
  paperHint: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1, color: color.inkDim, textTransform: 'uppercase', marginBottom: space.sm },
  docLine: { fontFamily: font.mono, fontSize: 12.5, lineHeight: 20, color: color.ink },
  segUnderline: { textDecorationLine: 'underline', textDecorationColor: color.stamp, color: color.ink, fontFamily: font.monoMedium },
  segPlain: { color: color.ink },
  noted: { position: 'absolute', right: -6, top: -10 },
  notedStamp: { backgroundColor: color.paper },
  segCollected: { backgroundColor: 'rgba(116,133,117,0.28)', color: color.ink },
  gained: { marginTop: space.lg, borderLeftWidth: 2, borderLeftColor: color.amber, paddingLeft: space.md, gap: 4 },
  gainedText: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.text },
  person: { flexDirection: 'row', alignItems: 'center', gap: space.md, backgroundColor: color.surface, borderWidth: 1, borderColor: color.borderSoft, borderRadius: radius.md, padding: space.md },
  initials: { width: 36, height: 44, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  initialsText: { fontFamily: font.serif, fontSize: 15, color: 'rgba(232,229,222,0.86)' },
  personCount: { fontFamily: font.mono, fontSize: 11, color: color.textDim },
});

/** A reliability grade in the UI language; an unknown grade shows as sent. */
function relLabel(translated: string, raw: string): string {
  return translated.startsWith('notebook.') ? raw : translated;
}
