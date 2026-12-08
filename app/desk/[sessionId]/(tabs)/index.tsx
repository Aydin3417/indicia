// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { frozenWhenAway } from '../../../../src/components/Freeze';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useCoachAnchor, useCollapseOnScroll } from '../../../../src/features/desk/chrome';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { goHq } from '../../../../src/state/nav';
import type { InvestigationView, LabOptionView, SceneView } from '../../../../shared/api';
import { Button, Card, Eyebrow, Section, T, tap } from '../../../../src/components/ui';
import { FaceCrop, Textured, useArtReady } from '../../../../src/art/components';
import { labArt, sceneArt, type Layered } from '../../../../src/art';
import { PlanThumb } from '../../../../src/art/fallback';
import { ForkWaiting, MorningAfterCard } from '../../../../src/features/night';
import { Icon } from '../../../../src/components/Icon';
import { useDesk } from '../../../../src/state/desk';
import { fmtCost, fmtMinutes, useT, type Translate } from '../../../../src/i18n';
import { useAction } from '../../../../src/features/desk/useAction';
import { availabilityLine, fits, fmtGameTime } from '../../../../src/features/desk/format';
import { WaitCard } from '../../../../src/features/desk/WaitCard';
import { labOrderFor } from '../../../../src/features/desk/labOrder';
import { suspectChipMove } from '../../../../src/features/polish/logic';
import { color, font, radius, space } from '../../../../src/theme/tokens';
import { StreetPlan } from '../../../../src/features/desk/StreetPlan';
import { M, PaperButton, PhotoCorners, Slip, Stopwatch, hand, typed } from '../../../../src/features/desk/materials';
import { haptic } from '../../../../src/feel';
import { playSound } from '../../../../src/sound';
import { TeamMarks, TeamPanel } from '../../../../src/features/coop';

/** Map tab: where you are, where you can go and what it costs, who can be seen now, and the lab bench. */
function MapTab() {
  const t = useT();
  const view = useDesk((s) => s.view)!;
  const { focus, at } = useLocalSearchParams<{ focus?: string; at?: string }>();
  const scroll = useRef<ScrollViewInstance>(null);
  const labY = useRef(0);

  // W24-P: the strip's lab button lands on the bench. When the map tab mounts with the request (coming from another
  // tab) the bench has not been laid out yet at 60 ms and the scroll went to the top: wait for its layout instead.
  const labWanted = useRef(false);
  const toLab = () => { labWanted.current = false; scroll.current?.scrollTo({ y: Math.max(0, labY.current - 8), animated: true }); };
  useEffect(() => {
    if (focus !== 'lab') return;
    labWanted.current = true;
    const id = setTimeout(() => { if (labY.current > 0) toLab(); }, 60);
    return () => clearTimeout(id);
  }, [focus, at]);

  const ended = view.phase !== 'investigating';
  const onScroll = useCollapseOnScroll();
  // W27-B: a tag on the street plan scrolls the index below to its card
  const placeY = useRef<Record<string, number>>({});
  const placesY = useRef(0);
  const toPlace = (id: string) => {
    haptic('select');
    const y = placeY.current[id];
    if (y !== undefined) scroll.current?.scrollTo({ y: Math.max(0, placesY.current + y - 70), animated: true });
  };

  return (
    <Textured name="desk" style={{ flex: 1 }}>
    <ScrollView ref={scroll} contentContainerStyle={s.page} showsVerticalScrollIndicator={false} testID="desk-map" onScroll={onScroll} scrollEventThrottle={32}>
      {ended ? <ProsecutorBanner view={view} t={t} /> : <ReadyBanner view={view} t={t} />}
      {view.fork?.pending ? (
        <ForkWaiting
          fork={view.fork}
          onOpen={() => {
            const day = view.reports.find((r) => r.fork?.id === view.fork?.id)?.day ?? view.reports[view.reports.length - 1]?.day;
            router.push(`/desk/${view.sessionId}/report${day ? `?day=${day}` : ''}`);
          }}
        />
      ) : null}
      {/* W37-D5: the morning after a chased night fork, what it changed and whom */}
      {view.fork?.pending ? null : <MorningAfterCard view={view} />}
      <StreetPlan view={view} t={t} onPick={toPlace} />
      <Where view={view} t={t} />
      {view.team ? <TeamPanel view={view} /> : null}
      <View onLayout={(e) => { placesY.current = e.nativeEvent.layout.y; }}>
        <Places view={view} t={t} onCardY={(id, y) => { placeY.current[id] = y; }} />
      </View>
      {ended ? null : <Around view={view} t={t} />}
      <View onLayout={(e) => { labY.current = e.nativeEvent.layout.y; if (labWanted.current && labY.current > 0) setTimeout(toLab, 30); }}>
        {/* a case with no lab work at all (the tutorial) does not show an empty bench */}
        {view.lab.jobs.length || view.notebook.evidence.some((e) => e.analyses.length) || !view.case.tutorial ? <LabBench view={view} t={t} /> : null}
      </View>
      <WaitCard view={view} compact />
      <Sergeant view={view} t={t} />
      <Diary view={view} t={t} />
      <EarlyProsecutor view={view} t={t} />
      <Pressable onPress={() => { tap(); router.push(`/desk/${view.sessionId}/briefing`); }} style={s.linkRow} accessibilityRole="button">
        <Icon name="file" size={18} tint={color.textDim} />
        <T v="bodyDim" style={{ flex: 1 }}>{t('desk.map.briefing')}</T>
        <Icon name="chevron" size={16} tint={color.textFaint} />
      </Pressable>
      <Pressable onPress={() => { tap(); router.push('/settings'); }} style={s.linkRow} accessibilityRole="button" testID="desk-settings">
        <Icon name="globe" size={18} tint={color.textDim} />
        <T v="bodyDim" style={{ flex: 1 }}>{t('desk.map.settings')}</T>
        <Icon name="chevron" size={16} tint={color.textFaint} />
      </Pressable>
      <Pressable onPress={() => { tap(); goHq(); }} style={s.linkRow} accessibilityRole="button">
        <Icon name="hq" size={18} tint={color.textDim} />
        <T v="bodyDim" style={{ flex: 1 }}>{t('common.backToHq')}</T>
        <Icon name="chevron" size={16} tint={color.textFaint} />
      </Pressable>
      {view.mode === 'coop' ? (
        <Pressable onPress={() => { tap(); router.push(`/desk/${view.sessionId}/room`); }} style={s.linkRow} accessibilityRole="button">
          <Icon name="people" size={18} tint={color.textDim} />
          <T v="bodyDim" style={{ flex: 1 }}>{t('desk.map.room')}</T>
          <Icon name="chevron" size={16} tint={color.textFaint} />
        </Pressable>
      ) : null}
    </ScrollView>
    </Textured>
  );
}

/**
 * When going to the prosecutor is a reasonable move, say so plainly at the top of the map (the strip's gavel is easy to
 * miss): once the file carries the Proof star's share of deductions, or on the last day. Before that (PLAYTEST_V5 §5.4:
 * it invited a charge after the first confirmed question of a three-day case) the way stays open, but quietly — a row
 * near the bottom that says how thin the file still is (`EarlyProsecutor`).
 */
function finaleAdvice(view: InvestigationView): { confirmed: number; need: number; ready: boolean; lastDay: boolean } {
  const confirmed = view.deductions.filter((d) => d.status === 'confirmed').length;
  const need = view.proofStar?.deductionsNeeded ?? Math.max(1, view.deductionsTotal);
  const lastDay = view.clock.day >= view.clock.days;
  return { confirmed, need, ready: confirmed >= need, lastDay };
}

function ReadyBanner({ view, t }: { view: InvestigationView; t: Translate }) {
  const a = finaleAdvice(view);
  if (!a.confirmed || (!a.ready && !a.lastDay)) return null;
  return (
    // W28-X: a memo slip from the prosecutor's office, not a dark card
    <Slip tone="carbon" edge="torn" style={{ marginTop: space.lg + 6 }} inner={s.memo}>
      <Text style={[s.memoHead, { ...typed }]}>{t(a.ready ? 'desk.map.readyEyebrow' : 'desk.map.lastDayEyebrow')}</Text>
      <Text style={s.memoBody}>
        {a.ready ? t('desk.map.readyText', { n: a.confirmed, total: view.deductions.length }) : t('desk.map.lastDayText', { n: a.confirmed, need: a.need })}
      </Text>
      <PaperButton label={t('desk.map.toProsecutor')} filled={a.ready} onPress={() => router.push(`/desk/${view.sessionId}/finale`)} style={{ marginTop: space.md, alignSelf: 'flex-start' }} />
    </Slip>
  );
}

/** The confrontation is always possible; before the file is ready it is a quiet row, not a banner. */
function EarlyProsecutor({ view, t }: { view: InvestigationView; t: Translate }) {
  const a = finaleAdvice(view);
  if (view.phase !== 'investigating' || !a.confirmed || a.ready || a.lastDay) return null;
  return (
    <Pressable onPress={() => { tap(); router.push(`/desk/${view.sessionId}/finale`); }} style={s.linkRow} accessibilityRole="button" testID="early-prosecutor">
      <Icon name="gavel" size={18} tint={color.textDim} />
      <View style={{ flex: 1 }}>
        <T v="bodyDim">{t('desk.map.toProsecutor')}</T>
        <T v="small" style={{ color: color.textFaint }}>{t('desk.map.earlyText', { n: a.confirmed, need: a.need })}</T>
      </View>
      <Icon name="chevron" size={16} tint={color.textFaint} />
    </Pressable>
  );
}

function ProsecutorBanner({ view, t }: { view: InvestigationView; t: Translate }) {
  return (
    <Slip tone="paper" style={{ marginTop: space.lg }} inner={s.memo}>
      <Text style={[s.memoHead, { ...typed }]}>{t('desk.map.waitingEyebrow')}</Text>
      <Text style={s.memoBody}>{t(view.phase === 'closed' ? 'desk.map.closedText' : 'desk.map.waitingText')}</Text>
      <PaperButton filled label={t(view.phase === 'closed' ? 'desk.map.toVerdict' : 'desk.map.toProsecutor')} onPress={() => router.push(`/desk/${view.sessionId}/finale`)} style={{ marginTop: space.md }} />
    </Slip>
  );
}

/**
 * Where you stand. Wave 10 (ui.md B2/B4): the room's plate now sits on its own place card below, so this is only the
 * heading (it used to print the plate *and* a "you are here" card under it).
 */
function Where({ view, t }: { view: InvestigationView; t: Translate }) {
  return (
    <View style={{ marginTop: space.lg }} testID="map-where">
      <View style={s.whereRow}>
        <Icon name="pin" size={20} tint={color.burgundyBright} />
        {/* W40-A: a long place name takes a second line ("Das Stegtor und de…" at large text) */}
        <T v="title" style={{ flex: 1 }}>{view.map.currentName}</T>
      </View>
      {view.map.current ? null : <T v="small" style={{ marginTop: 2 }}>{t('desk.map.atStation')}</T>}
    </View>
  );
}

type Plate = { art?: Layered; scene?: SceneView };

/**
 * The place's plate as a cover crop: the painting, or (W20-A) for a room without one its drawn floor plan.
 * Nothing when the place has no scene at all.
 */
function PlateCrop({ plate, width, height, dim }: { plate: Plate | undefined; width: number | '100%'; height: number | '100%'; dim?: boolean }) {
  const ready = useArtReady();
  if (!plate) return null;
  const { art, scene } = plate;
  return (
    <View style={[s.plateBox, { width, height }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {art ? (ready ? <Image source={art.base.src} style={s.plateImg} resizeMode="cover" /> : null) : scene ? <PlanThumb scene={scene} width="100%" height="100%" /> : null}
      {dim ? <View style={s.plateDim} /> : null}
    </View>
  );
}

/** "3 unexamined" on the picture; nothing when the server keeps the count to itself (assist level, stream G). */
function zonesBadge(t: Translate, p: InvestigationView['map']['places'][number]): string | null {
  if (!p.hasScene || typeof p.zonesLeft !== 'number') return null;
  return p.zonesLeft ? t('w10.map.unexamined', { n: p.zonesLeft }) : t('w10.map.done');
}

function Places({ view, t, onCardY }: { view: InvestigationView; t: Translate; onCardY?: (id: string, y: number) => void }) {
  const { run, pending } = useAction();
  const ended = view.phase !== 'investigating';
  const searchRef = useRef<ComponentRef<typeof View>>(null);
  const here = view.map.places.find((p) => p.here);
  useCoachAnchor('coach-scene', searchRef, !!here?.hasScene && !ended);
  const go = async (id: string, hasScene: boolean) => {
    playSound('slide');
    const r = await run(`travel:${id}`, 'travel', { locationId: id });
    if (r && hasScene) router.push(`/desk/${view.sessionId}/scene/${id}`);
  };
  const plateOf = (id: string): Plate | undefined => {
    const scene = view.scenes.find((sc) => sc.locationId === id);
    const art = sceneArt(scene?.art);
    return art || scene ? { art, scene } : undefined;
  };
  return (
    <Section title={t('desk.map.places')}>
      <View style={{ gap: space.md }}>
        {view.map.places.map((p, i) => {
          const cost = p.travelCost;
          const affordable = fits(view.clock, cost);
          const plate = plateOf(p.id);
          const badge = zonesBadge(t, p);
          const open = () => { tap(); if (p.here && p.hasScene && !ended) router.push(`/desk/${view.sessionId}/scene/${p.id}`); };
          const action = p.here ? (
            // W31 (RC1-14): once the days are over the search is a dead "Search" button; say why, like the other places
            p.hasScene && ended ? <PaperButton label={t('desk.noTime')} disabled onPress={() => undefined} /> : p.hasScene ? (
              <View ref={searchRef} collapsable={false}>
                <Button label={t('desk.map.search')} compact icon="search" disabled={ended} onPress={() => router.push(`/desk/${view.sessionId}/scene/${p.id}`)} />
              </View>
            ) : null
          ) : (
            <PaperButton
              label={affordable ? t('desk.map.go', { cost: fmtCost(t, cost) }) : t('desk.noTime')}
              disabled={!affordable || ended}
              busy={pending === `travel:${p.id}`}
              onPress={() => go(p.id, p.hasScene)}
            />
          );
          const tilt = ((i * 53) % 5 - 2) * 0.25;
          if (p.here && plate) {
            // where you are: the room's print large, pinned on a manila card under the lamp, the search right under it
            return (
              <View key={p.id} onLayout={(e) => onCardY?.(p.id, e.nativeEvent.layout.y)} testID={`place-${p.id}`}>
                <Slip tone="manila" tilt={-0.4} inner={s.hereCard}>
                  <Pressable onPress={open} accessibilityRole="button" accessibilityLabel={`${p.name}. ${t('desk.map.search')}`} style={s.hereImg}>
                    <PlateCrop plate={plate} width="100%" height="100%" />
                    <PhotoCorners size={13} />
                    <View style={s.badgeRow} pointerEvents="none">
                      {badge ? <Text style={[s.badge, p.zonesLeft ? s.badgeHot : null]}>{badge}</Text> : <View />}
                      <Text style={[s.badge, s.badgeHere]}>{t('desk.map.here')}</Text>
                    </View>
                  </Pressable>
                  <View style={s.hereBody}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={s.cardTitle}>{p.name}</Text>
                      <Text style={s.cardSummary} numberOfLines={2}>{p.summary}</Text>
                      {view.team ? <TeamMarks marks={p.team} privatePlace={p.private} kind="place" /> : null}
                    </View>
                    {action}
                  </View>
                </Slip>
              </View>
            );
          }
          const closed = !p.here && (!affordable || ended);
          return (
            <View key={p.id} onLayout={(e) => onCardY?.(p.id, e.nativeEvent.layout.y)}>
              <Slip tilt={tilt} inner={s.indexCard}>
                <View style={s.indexRule} pointerEvents="none" />
                <View style={s.placeRow} testID={`place-${p.id}`}>
                  {plate ? (
                    <View style={s.thumbPrint}>
                      <PlateCrop plate={plate} width={THUMB_W} height={THUMB_H} dim={closed} />
                      <PhotoCorners size={9} />
                    </View>
                  ) : null}
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={s.cardTitle}>{p.name}</Text>
                    <Text style={s.cardSummary} numberOfLines={plate ? 2 : 3}>{p.summary}</Text>
                    {view.team ? <TeamMarks marks={p.team} privatePlace={p.private} kind="place" /> : null}
                  </View>
                </View>
                {/* W40-A: the pencilled "4 unexamined" keeps its words; when it and the button do not fit one line
                    (large text, "3 nicht untersucht" beside "HINFAHREN · 40 MIN.") the button moves under it */}
                <View style={[s.rowBetween, s.rowWrap, { marginTop: space.sm }]}>
                  <Text style={[s.pencilNote, !p.zonesLeft && { color: M.graphite, opacity: 0.7 }]}>
                    {p.hasScene ? (badge ?? '') : t('desk.map.noScene')}
                  </Text>
                  <View style={s.pushRight}>{action}</View>
                </View>
              </Slip>
            </View>
          );
        })}
      </View>
    </Section>
  );
}

const THUMB_W = 112;
const THUMB_H = 63;

function Around({ view, t }: { view: InvestigationView; t: Translate }) {
  const { run, pending } = useAction();
  // W41 (P1#18): one tap on a chip spent 30 minutes with no confirm (People's door is a second tap). The first tap now
  // arms the chip ("Tap again to start · 30 min"); the second starts. It disarms by itself after a few seconds.
  const [armed, setArmed] = useState<string | null>(null);
  useEffect(() => {
    if (!armed) return;
    const id = setTimeout(() => setArmed(null), 4500);
    return () => clearTimeout(id);
  }, [armed]);
  const people = (id?: string) => router.navigate(`/desk/${view.sessionId}/people${id ? `?focus=${id}` : ''}` as never);
  return (
    <Section title={t('desk.map.around')} right={<Pressable onPress={() => people()} hitSlop={8} accessibilityRole="button" style={s.headLink}><T v="small" style={{ color: color.textDim }}>{t('desk.map.allPeople')}</T></Pressable>}>
      <View style={s.aroundGrid}>
        {view.suspects.map((p) => {
          const a = availabilityLine(t, p, view.clock);
          // W24-P (PLAYTEST_V12 #3): a chip for someone who can be seen now goes straight into the room; the cost is
          // on the chip first. Anyone else opens People, scrolled to them.
          const cost = p.interview.resumeFree ? 0 : view.clock.costs.startInterview;
          const move = suspectChipMove({
            investigating: view.phase === 'investigating', open: p.interview.open, now: a.now,
            refusedToday: p.interview.refusedToday, cost, remainingToday: view.clock.remainingToday,
          });
          const go = async () => {
            tap();
            if (move === 'people') { people(p.id); return; }
            if (move === 'start' && cost > 0 && armed !== p.id) { haptic('select'); setArmed(p.id); return; }
            setArmed(null);
            if (move === 'start' && !(await run(`chip:${p.id}`, 'interview', { suspectId: p.id }))) return;
            router.push(`/desk/${view.sessionId}/interview/${p.id}` as never);
          };
          const isArmed = armed === p.id && move === 'start' && cost > 0;
          const cta = move === 'start' ? (isArmed ? t('w41.chip.confirm', { cost: fmtCost(t, cost) }) : cost ? t('desk.people.interview', { cost: fmtCost(t, cost) }) : t('desk.people.resume')) : null;
          return (
            <Pressable key={p.id} style={({ pressed }) => [s.aroundItem, move !== 'people' && s.aroundLive, pressed && { opacity: 0.8 }]} onPress={go} disabled={pending === `chip:${p.id}`} accessibilityRole="button" accessibilityLabel={`${p.name}: ${a.text}${cta ? ` · ${cta}` : ''}`} testID={`around-${p.id}`}>
              <View style={s.aroundHead}>
                <FaceCrop id={p.id} size={34} stage={p.composure} initials={p.initials} tone={p.portraitTone} ring={a.now ? color.greenBright : undefined} />
                <Text style={s.aroundName} numberOfLines={2}>{p.name.split(' ')[0]}</Text>
              </View>
              <Text style={[s.aroundWhen, a.now && { color: '#3E5A40' }]}>{a.text}</Text>
              {cta ? <Text style={[s.aroundCta, isArmed && s.aroundCtaArmed]} testID={isArmed ? `around-confirm-${p.id}` : undefined}>{cta}</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </Section>
  );
}

function LabBench({ view, t }: { view: InvestigationView; t: Translate }) {
  const { run, pending } = useAction();
  const { lab, clock } = view;
  const slots = Array.from({ length: lab.slots }, (_, i) => lab.jobs.filter((j) => j.status === 'running')[i]);
  const ready = lab.jobs.filter((j) => j.status === 'ready');
  const options: (LabOptionView & { evidence: string })[] = view.notebook.evidence.flatMap((e) =>
    e.analyses.map((a) => ({ ...a, evidence: `${e.code} ${e.name}` })));
  // W26-F: rows already on screen keep their places; a job a confirmation just opened is appended and marked new
  const open = options.filter((o) => o.status === 'available');
  const labOrder = labOrderFor(view.sessionId, open.map((o) => o.id));
  const available = labOrder.order.map((id) => open.find((o) => o.id === id)!).filter(Boolean);
  const locked = options.filter((o) => o.status === 'locked');
  const done = options.filter((o) => o.status === 'done');
  const full = lab.running >= lab.slots;
  const closed = view.phase === 'closed' || view.phase === 'finale';

  const send = (o: LabOptionView) => {
    // tearing the request slip off the pad
    playSound('rustle');
    haptic('light');
    return run(`lab:${o.id}`, 'lab', { analysisId: o.id });
  };

  return (
    <Section title={t('desk.lab.title')} right={<T v="small">{t('desk.lab.free')}</T>}>
      <View style={s.slots}>
        {slots.map((job, i) => {
          const total = job ? (job.readyAt.day === job.submitted.day ? job.readyAt.minute - job.submitted.minute : job.minutesLeft + 60) : 0;
          const frac = job && total > 0 ? 1 - job.minutesLeft / total : 0;
          return (
            <View key={i} style={s.tray} testID={`lab-slot-${i}`}>
              <View style={s.trayLip} pointerEvents="none" />
              <TubeRack filled={!!job} />
              <Text style={s.trayLabel}>{t('w27b.lab.tray', { n: i + 1 })}</Text>
              {job ? (
                <Animated.View entering={FadeInDown.duration(260)} style={{ marginTop: 6 }}>
                  <Slip tilt={i % 2 ? 1.2 : -1.4} edge="torn" inner={s.request}>
                    <Text style={s.requestHead}>{t('w27b.lab.request')}</Text>
                    <Text style={s.requestName} numberOfLines={2}>{job.name}</Text>
                    <View style={s.requestRow}>
                      <Stopwatch size={26} frac={frac} />
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={s.countdown}>{fmtMinutes(t, job.minutesLeft)}</Text>
                        <Text style={s.requestAt}>{t('desk.lab.readyAt', { at: fmtGameTime(t, job.readyAt, clock.day) })}</Text>
                      </View>
                    </View>
                  </Slip>
                </Animated.View>
              ) : <Text style={s.awaiting}>{t('w27b.lab.awaiting')}</Text>}
            </View>
          );
        })}
      </View>

      {ready.length ? (
        <Animated.View entering={FadeInDown.duration(300)} style={{ marginTop: space.lg }}>
          <Slip tone="telegram" edge="perf" inner={{ padding: space.md }}>
            <Text style={s.requestHead}>{t('w27b.lab.result')} · {t('desk.lab.readyTitle', { n: ready.length })}</Text>
            {ready.map((j) => <Text key={j.analysisId} style={[s.requestName, { fontSize: 15, marginTop: 4 }]}>{j.name}</Text>)}
            <Button label={t('desk.lab.collectAll')} icon="check" onPress={() => run('collect', 'lab/collect', {})} busy={pending === 'collect'} style={{ marginTop: space.md }} disabled={closed} />
          </Slip>
        </Animated.View>
      ) : null}

      <Eyebrow style={{ marginTop: space.xl, marginBottom: space.sm }}>{t('desk.lab.send')}</Eyebrow>
      {available.length === 0 ? <T v="bodyDim">{t('desk.lab.nothing')}</T> : null}
      <View style={{ gap: space.md }}>
        {available.map((o, k) => (
          <Slip key={o.id} tilt={k % 2 ? 0.35 : -0.3} inner={s.labSlip}>
            <View style={s.labSlipBody}>
              <View style={s.labTitleRow}>
                <Text style={[s.cardTitle, { flexShrink: 1 }]} numberOfLines={2}>{o.name}</Text>
                {labOrder.fresh.includes(o.id) ? <Text style={s.freshMark}>{t('desk.lab.new')}</Text> : null}
              </View>
              <Text style={s.labEvidence} numberOfLines={1}>{o.evidence}</Text>
              <Text style={s.pencilNote}>{t('desk.lab.resultIn', { time: fmtMinutes(t, o.minutes) })}</Text>
            </View>
            {/* the stub you tear off and send: dotted tear line, then the stub */}
            <View style={s.tearLine} pointerEvents="none" />
            <Pressable
              onPress={() => send(o)}
              disabled={full || view.phase !== 'investigating' || pending === `lab:${o.id}`}
              accessibilityRole="button"
              accessibilityLabel={full ? t('desk.lab.full') : t('desk.lab.submit')}
              style={({ pressed }) => [s.stub, pressed && { transform: [{ translateX: 2 }, { rotate: '2deg' }] }, (full || view.phase !== 'investigating') && { opacity: 0.4 }]}
            >
              {full ? <Text style={s.stubSmall}>{t('desk.lab.full')}</Text> : (
                <>
                  <Text style={s.stubText}>{pending === `lab:${o.id}` ? '…' : t('w27b.lab.send')}</Text>
                  <Text style={s.stubSmall}>{t('w27b.lab.sendFree')}</Text>
                </>
              )}
            </Pressable>
          </Slip>
        ))}
      </View>
      {full && available.length ? <T v="small" style={{ marginTop: space.sm, color: color.amber }}>{t('desk.lab.fullNote')}</T> : null}

      {/* V8: a job with its own reason (the judge signs tonight, the fire service keeps the heater) is not "needs a
          warrant or a lead", so it sits under a neutral heading; only reasonless locks keep the old hint */}
      {[locked.filter((o) => !o.lockedReason), locked.filter((o) => !!o.lockedReason)].map((group, gi) => group.length ? (
        <View key={gi} style={{ marginTop: space.lg, gap: 6 }}>
          <Eyebrow>{t(gi === 0 ? 'desk.lab.locked' : 'desk.lab.lockedWhy')}</Eyebrow>
          {group.map((o) => (
            <View key={o.id} style={s.lockedRow}>
              <Icon name="lock" size={14} tint={color.textFaint} />
              <T v="small" style={{ flex: 1 }}>{o.name}{o.lockedReason ? ` — ${o.lockedReason}` : ''}</T>
            </View>
          ))}
        </View>
      ) : null)}

      {done.length ? (
        <View style={{ marginTop: space.lg, gap: space.sm }}>
          <Eyebrow>{t('desk.lab.results')}</Eyebrow>
          {done.map((o) => (
            <Slip key={o.id} tone="carbon" inner={s.doneRow}>
              {labArt(o.id, o.discipline) ? <Image source={labArt(o.id, o.discipline)!.src} style={s.doneThumb} resizeMode="cover" /> : null}
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={s.cardTitle}>{o.name}</Text>
                {o.conclusion ? <Text style={[s.cardSummary, { marginTop: 2 }]} numberOfLines={3}>{o.conclusion}</Text> : null}
              </View>
            </Slip>
          ))}
        </View>
      ) : null}
    </Section>
  );
}

/** A rack of three test tubes on the tray; amber liquid in them while a job runs. */
function TubeRack({ filled }: { filled: boolean }) {
  return (
    <Svg width={56} height={30} viewBox="0 0 56 30" style={{ position: 'absolute', right: 8, top: 8 }}>
      {[10, 24, 38].map((x, i) => (
        <Path key={x} d={`M${x} 2 v20 a4 4 0 0 0 8 0 v-20`} fill={filled && i < 2 ? 'rgba(200,160,90,0.35)' : 'rgba(220,230,235,0.06)'} stroke="rgba(220,230,235,0.5)" strokeWidth={0.9} />
      ))}
      <Rect x={4} y={14} width={48} height={4} rx={1} fill={M.brassLo} />
    </Svg>
  );
}

function Sergeant({ view, t }: { view: InvestigationView; t: Translate }) {
  const { run, pending } = useAction();
  const { hints, clock } = view;
  // W41 (P2#23): asking spent 45 minutes (a tenth of the day) on one tap. The first tap now asks "Spend 45 min?"
  const [asking, setAsking] = useState(false);
  if (view.phase !== 'investigating' && hints.used.length === 0) return null;
  const affordable = fits(clock, hints.cost);
  const ask = async () => { setAsking(false); await run('hint', 'hint'); };
  return (
    <Section title={t('desk.hint.title')}>
      <View style={s.sgtRow}>
        <SergeantBust />
        <View style={{ flex: 1, minWidth: 0, gap: space.sm }}>
          {hints.used.length ? <Text style={s.sgtSays}>{t('w27b.sgt.says')}</Text> : null}
          {hints.used.map((h, i) => (
            <Slip key={i} tilt={i % 2 ? 0.6 : -0.8} inner={s.sgtSlip}>
              <Text style={s.sgtLine}>{h}</Text>
            </Slip>
          ))}
          {view.phase === 'investigating' ? (
            hints.available ? (
              asking && affordable ? (
                <View style={{ gap: space.sm }} testID="sgt-confirm">
                  <Text style={s.sgtSays}>{t('w41.sgt.confirm', { cost: fmtCost(t, hints.cost), left: fmtMinutes(t, clock.remainingToday) })}</Text>
                  <View style={{ flexDirection: 'row', gap: space.sm, flexWrap: 'wrap' }}>
                    <PaperButton
                      filled
                      label={t('w41.sgt.yes')}
                      sub={fmtCost(t, hints.cost)}
                      accessibilityLabel={t('desk.hint.ask', { cost: fmtCost(t, hints.cost) })}
                      busy={pending === 'hint'}
                      onPress={ask}
                      testID="sgt-confirm-yes"
                    />
                    <PaperButton label={t('w41.sgt.no')} onPress={() => { tap(); setAsking(false); }} testID="sgt-confirm-no" />
                  </View>
                </View>
              ) : (
                <PaperButton
                  filled
                  label={affordable ? t('w27b.sgt.ask') : t('desk.noTime')}
                  sub={affordable ? fmtCost(t, hints.cost) : undefined}
                  accessibilityLabel={affordable ? t('desk.hint.ask', { cost: fmtCost(t, hints.cost) }) : t('desk.noTime')}
                  disabled={!affordable}
                  busy={pending === 'hint'}
                  onPress={() => { tap(); setAsking(true); }}
                  style={{ alignSelf: 'flex-start' }}
                  testID="sgt-ask"
                />
              )
            ) : <Text style={s.sgtQuiet}>{t('desk.hint.none')}</Text>
          ) : null}
        </View>
      </View>
    </Section>
  );
}

/** The desk sergeant in ink: a peaked cap, a moustache, a mug at his elbow (no painted portrait exists for him). */
function SergeantBust() {
  return (
    <Svg width={64} height={78} viewBox="0 0 64 78">
      <Circle cx={32} cy={40} r={30} fill="rgba(255,190,96,0.10)" />
      {/* shoulders */}
      <Path d="M6 78 C8 60, 20 54, 32 54 C44 54, 56 60, 58 78 Z" fill="#26303A" stroke="#0E1216" strokeWidth={1} />
      <Path d="M24 56 L32 66 L40 56" stroke="#C9B27A" strokeWidth={1.2} fill="none" />
      {/* head */}
      <Path d="M20 36 C20 24, 44 24, 44 36 C44 47, 39 54, 32 54 C25 54, 20 47, 20 36 Z" fill="#C7A585" stroke="#3A2A1E" strokeWidth={1} />
      {/* cap */}
      <Path d="M16 27 C18 15, 46 15, 48 27 Z" fill="#1B2430" stroke="#0E1216" strokeWidth={1} />
      <Path d="M17 27 L47 27 L50 31 C40 33, 24 33, 14 31 Z" fill="#11161C" />
      <Circle cx={32} cy={21} r={2.2} fill="#C9B27A" />
      {/* eyes in the cap's shadow, the moustache */}
      <Path d="M25 37 h4 M35 37 h4" stroke="#2A1D15" strokeWidth={1.4} strokeLinecap="round" />
      <Path d="M26 45 C29 43, 31 44, 32 45 C33 44, 35 43, 38 45" stroke="#4A3626" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* the mug */}
      <Rect x={50} y={62} width={10} height={12} rx={1.5} fill="#E9E2D0" stroke="#3A342C" strokeWidth={0.8} />
      <Path d="M60 65 c3 0 3 6 0 6" stroke="#3A342C" strokeWidth={0.8} fill="none" />
    </Svg>
  );
}

function Diary({ view, t }: { view: InvestigationView; t: Translate }) {
  if (!view.reports.length) return null;
  return (
    <Section title={t('desk.diary.title')}>
      <View style={{ gap: space.sm }}>
        {view.reports.map((r) => (
          <Pressable key={r.day} onPress={() => { tap(); router.push(`/desk/${view.sessionId}/report?day=${r.day}`); }} style={s.linkRow} accessibilityRole="button">
            <Icon name="moon" size={18} tint={color.textDim} />
            <View style={{ flex: 1 }}>
              <T v="body">{t('desk.diary.day', { d: r.day })}</T>
              <T v="small">{t('desk.diary.summary', { facts: r.facts.length, labs: r.labsReady.length })}{r.night ? ` · ${r.night.title}` : ''}</T>
            </View>
            <Icon name="chevron" size={16} tint={color.textFaint} />
          </Pressable>
        ))}
      </View>
    </Section>
  );
}

const s = StyleSheet.create({
  memo: { padding: space.lg },
  memoHead: { fontSize: 10.5, letterSpacing: 1.4, color: color.stamp, textTransform: 'uppercase' },
  memoBody: { fontFamily: font.sans, fontSize: 14, lineHeight: 20, color: color.ink, marginTop: space.sm },
  page: { paddingHorizontal: space.lg, paddingBottom: space.xxxl, maxWidth: 760, width: '100%', alignSelf: 'center' },
  whereRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.sm },
  hereCard: { padding: 8, paddingBottom: 0 },
  hereImg: { width: '100%', aspectRatio: 16 / 9, overflow: 'hidden', borderWidth: 3, borderColor: '#F1ECDF' },
  hereBody: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, paddingHorizontal: 4 },
  cardTitle: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 21, color: color.ink },
  cardSummary: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.inkDim, marginTop: 2 },
  pencilNote: { ...hand, fontSize: 14, lineHeight: 18, color: M.pencilRed, flexShrink: 1 },
  plateBox: { overflow: 'hidden', backgroundColor: color.elevated, borderRadius: radius.sm },
  plateImg: { position: 'absolute', left: 0, right: 0, top: '-12%', width: '100%', height: '124%' },
  plateDim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(12,13,14,0.55)' },
  badgeRow: { position: 'absolute', left: space.sm, right: space.sm, bottom: space.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  badge: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 0.8, color: color.text, backgroundColor: 'rgba(14,15,16,0.82)', paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.sm, overflow: 'hidden', textTransform: 'uppercase' },
  badgeHot: { color: color.amber },
  badgeHere: { color: '#F3E3D3', backgroundColor: 'rgba(120,40,44,0.9)', borderWidth: 1, borderColor: '#E7A3A0', transform: [{ rotate: '-3deg' }] },
  indexCard: { paddingVertical: space.md, paddingHorizontal: space.md },
  indexRule: { position: 'absolute', left: 0, right: 0, top: 6, height: 1, backgroundColor: 'rgba(160,60,60,0.35)' },
  thumbPrint: { borderWidth: 3, borderColor: '#F6F2E8', shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 2, shadowOffset: { width: 0, height: 1 }, transform: [{ rotate: '-1.5deg' }] },
  placeRow: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start', marginTop: 4 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md },
  rowWrap: { flexWrap: 'wrap', rowGap: space.xs },
  pushRight: { marginLeft: 'auto' },
  // W40-A: the section's "All" link: a 44 pt target (hitSlop does nothing on the web), the word where it was
  headLink: { minHeight: 44, minWidth: 44, marginVertical: -12, alignItems: 'flex-end', justifyContent: 'center' },
  aroundGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  aroundItem: {
    width: '48.5%', padding: space.sm, gap: 4, borderRadius: 2, backgroundColor: '#D9C79F',
    borderTopWidth: 3, borderTopColor: '#C4AE80', shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2
  },
  aroundLive: { borderTopColor: '#6E8A6F' },
  aroundHead: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  aroundName: { flex: 1, fontFamily: font.serifBold, fontSize: 15, lineHeight: 18, color: color.ink },
  aroundCta: { fontFamily: font.monoMedium, fontSize: 11, lineHeight: 14, letterSpacing: 0.2, color: color.stamp },
  aroundCtaArmed: { color: M.pencilRed, textDecorationLine: 'underline' },
  aroundWhen: { fontFamily: font.sans, fontSize: 11.5, lineHeight: 15, color: color.inkDim },
  slots: { flexDirection: 'row', gap: space.sm },
  tray: {
    flex: 1, minHeight: 150, padding: 10, borderRadius: 8, backgroundColor: '#2B302F', borderWidth: 1, borderColor: '#151817',
    shadowColor: '#000', shadowOpacity: 0.6, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3
  },
  trayLip: { position: 'absolute', left: 4, right: 4, top: 4, bottom: 4, borderRadius: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)' },
  trayLabel: { fontFamily: font.mono, fontSize: 10, letterSpacing: 1.4, color: '#9AA3A0', textTransform: 'uppercase' },
  awaiting: { ...hand, fontSize: 15, color: 'rgba(214,206,190,0.55)', marginTop: 40 },
  request: { paddingHorizontal: 8, paddingTop: 8, paddingBottom: 8 },
  requestHead: { ...typed, fontSize: 9.5, letterSpacing: 1.2, color: M.pencilRed, textTransform: 'uppercase' },
  requestName: { fontFamily: font.serifBold, fontSize: 13, lineHeight: 16, color: color.ink, marginTop: 2 },
  requestRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  requestAt: { ...typed, fontSize: 10, color: color.inkDim },
  countdown: { fontFamily: font.monoMedium, fontSize: 14, color: color.stamp },
  labTitleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' },
  labSlip: { flexDirection: 'row', alignItems: 'stretch', paddingLeft: space.md },
  labSlipBody: { flex: 1, minWidth: 0, paddingVertical: space.md, paddingRight: space.sm },
  labEvidence: { ...typed, fontSize: 11, color: color.inkDim, marginTop: 2 },
  freshMark: { ...hand, fontSize: 13, color: M.pencilRed, borderWidth: 1, borderColor: M.pencilRed, borderRadius: 10, paddingHorizontal: 6, transform: [{ rotate: '-4deg' }] },
  tearLine: { width: 0, borderLeftWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(30,29,27,0.4)', marginVertical: 6 },
  stub: { width: 74, minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  stubText: { fontFamily: font.monoMedium, fontSize: 13, letterSpacing: 1, color: color.stamp, textTransform: 'uppercase' },
  stubSmall: { fontFamily: font.mono, fontSize: 10, color: color.inkDim, textAlign: 'center' },
  lockedRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  doneRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md, padding: space.md },
  doneThumb: { width: 48, height: 48, borderRadius: 2, backgroundColor: color.paper, borderWidth: 2, borderColor: '#F6F2E8' },
  sgtRow: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  sgtSays: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 0.4, color: color.textFaint },
  sgtSlip: { paddingHorizontal: space.md, paddingVertical: space.sm },
  sgtLine: { ...hand, fontSize: 15.5, lineHeight: 21, color: M.inkBlue },
  sgtQuiet: { ...hand, fontSize: 15, color: color.textDim },
  linkRow: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, marginTop: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.borderSoft,
  },
});

// W29-T: a tab that is not in front does not re-render on every view change (src/components/Freeze.tsx)
export default frozenWhenAway(MapTab);
