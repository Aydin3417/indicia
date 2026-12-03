import { useEffect, useRef, type ComponentRef } from 'react';
import { useCoachAnchor, useCollapseOnScroll } from '../../../../src/features/desk/chrome';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import type { InvestigationView, LabOptionView, SceneView } from '../../../../shared/api';
import { Button, Card, Eyebrow, Section, T, Tag, tap } from '../../../../src/components/ui';
import { FaceCrop, Textured, useArtReady } from '../../../../src/art/components';
import { labArt, sceneArt, type Layered } from '../../../../src/art';
import { PlanThumb } from '../../../../src/art/fallback';
import { ForkWaiting } from '../../../../src/features/night';
import { Icon } from '../../../../src/components/Icon';
import { useDesk } from '../../../../src/state/desk';
import { fmtCost, fmtMinutes, useT, type Translate } from '../../../../src/i18n';
import { useAction } from '../../../../src/features/desk/useAction';
import { availabilityLine, fits, fmtGameTime } from '../../../../src/features/desk/format';
import { WaitCard } from '../../../../src/features/desk/WaitCard';
import { labOrderFor } from '../../../../src/features/desk/labOrder';
import { suspectChipMove } from '../../../../src/features/polish/logic';
import { color, font, radius, space } from '../../../../src/theme/tokens';
import { TeamMarks, TeamPanel } from '../../../../src/features/coop';

/** Map tab: where you are, where you can go and what it costs, who can be seen now, and the lab bench. */
export default function MapTab() {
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
      <Where view={view} t={t} />
      {view.team ? <TeamPanel view={view} /> : null}
      <Places view={view} t={t} />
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
      <Pressable onPress={() => { tap(); router.replace('/hq'); }} style={s.linkRow} accessibilityRole="button">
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
    <Card accent={a.ready ? color.amber : color.border} style={{ marginTop: space.lg }}>
      <Eyebrow tint={a.ready ? color.amber : undefined}>{t(a.ready ? 'desk.map.readyEyebrow' : 'desk.map.lastDayEyebrow')}</Eyebrow>
      <T v="small" style={{ marginTop: space.sm }}>
        {a.ready ? t('desk.map.readyText', { n: a.confirmed, total: view.deductions.length }) : t('desk.map.lastDayText', { n: a.confirmed, need: a.need })}
      </T>
      <Button label={t('desk.map.toProsecutor')} kind="secondary" compact onPress={() => router.push(`/desk/${view.sessionId}/finale`)} style={{ marginTop: space.md, alignSelf: 'flex-start' }} />
    </Card>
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
    <Card accent={color.burgundyBright} style={{ marginTop: space.lg }}>
      <Eyebrow tint={color.burgundyBright}>{t('desk.map.waitingEyebrow')}</Eyebrow>
      <T v="body" style={{ marginTop: space.sm }}>{t(view.phase === 'closed' ? 'desk.map.closedText' : 'desk.map.waitingText')}</T>
      <Button label={t(view.phase === 'closed' ? 'desk.map.toVerdict' : 'desk.map.toProsecutor')} onPress={() => router.push(`/desk/${view.sessionId}/finale`)} style={{ marginTop: space.md }} />
    </Card>
  );
}

/**
 * Where you stand. Wave 10 (ui.md B2/B4): the room's plate now sits on its own place card below, so this is only the
 * heading (it used to print the plate *and* a "you are here" card under it).
 */
function Where({ view, t }: { view: InvestigationView; t: Translate }) {
  return (
    <View style={{ marginTop: space.lg }} testID="map-where">
      <Eyebrow>{view.case.caseNumber} · {view.case.title}</Eyebrow>
      <View style={s.whereRow}>
        <Icon name="pin" size={20} tint={color.burgundyBright} />
        <T v="title" style={{ flex: 1 }} numberOfLines={1}>{view.map.currentName}</T>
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

function Places({ view, t }: { view: InvestigationView; t: Translate }) {
  const { run, pending } = useAction();
  const ended = view.phase !== 'investigating';
  const searchRef = useRef<ComponentRef<typeof View>>(null);
  const here = view.map.places.find((p) => p.here);
  useCoachAnchor('coach-scene', searchRef, !!here?.hasScene && !ended);
  const go = async (id: string, hasScene: boolean) => {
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
      <View style={{ gap: space.sm }}>
        {view.map.places.map((p) => {
          const cost = p.travelCost;
          const affordable = fits(view.clock, cost);
          const plate = plateOf(p.id);
          const badge = zonesBadge(t, p);
          const open = () => { tap(); if (p.here && p.hasScene && !ended) router.push(`/desk/${view.sessionId}/scene/${p.id}`); };
          const action = p.here ? (
            p.hasScene ? (
              <View ref={searchRef} collapsable={false}>
                <Button label={t('desk.map.search')} compact icon="search" disabled={ended} onPress={() => router.push(`/desk/${view.sessionId}/scene/${p.id}`)} />
              </View>
            ) : null
          ) : (
            <Button
              compact
              kind="secondary"
              label={affordable ? t('desk.map.go', { cost: fmtCost(t, cost) }) : t('desk.noTime')}
              disabled={!affordable || ended}
              busy={pending === `travel:${p.id}`}
              onPress={() => go(p.id, p.hasScene)}
            />
          );
          if (p.here && plate) {
            // where you are: the plate large, as a print, with the search right under it
            return (
              <View key={p.id} style={s.hereCard} testID={`place-${p.id}`}>
                <Pressable onPress={open} accessibilityRole="button" accessibilityLabel={`${p.name}. ${t('desk.map.search')}`} style={s.hereImg}>
                  <PlateCrop plate={plate} width="100%" height="100%" />
                  <View style={s.badgeRow} pointerEvents="none">
                    {badge ? <Text style={[s.badge, p.zonesLeft ? s.badgeHot : null]}>{badge}</Text> : <View />}
                    <Text style={[s.badge, s.badgeHere]}>{t('desk.map.here')}</Text>
                  </View>
                </Pressable>
                <View style={s.hereBody}>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <T v="heading" numberOfLines={1}>{p.name}</T>
                    <T v="small" style={{ marginTop: 2 }} numberOfLines={2}>{p.summary}</T>
                    {view.team ? <TeamMarks marks={p.team} privatePlace={p.private} kind="place" /> : null}
                  </View>
                  {action}
                </View>
              </View>
            );
          }
          const closed = !p.here && (!affordable || ended);
          return (
            <Card key={p.id} accent={p.here ? color.burgundyBright : undefined} style={s.placeCard}>
              <View style={s.placeRow} testID={`place-${p.id}`}>
                {plate ? (
                  <View>
                    <PlateCrop plate={plate} width={THUMB_W} height={THUMB_H} dim={closed} />
                    {badge && p.zonesLeft ? <Text style={[s.badge, s.badgeHot, s.thumbBadge]} numberOfLines={1}>{p.zonesLeft}</Text> : null}
                  </View>
                ) : null}
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={s.rowBetween}>
                    <T v="heading" style={{ flex: 1 }} numberOfLines={2}>{p.name}</T>
                    {p.here ? <Tag label={t('desk.map.here')} tint={color.burgundyBright} /> : null}
                  </View>
                  <T v="small" style={{ marginTop: 2 }} numberOfLines={plate ? 1 : 2}>{p.summary}</T>
                  {view.team ? <TeamMarks marks={p.team} privatePlace={p.private} kind="place" /> : null}
                </View>
              </View>
              <View style={[s.rowBetween, { marginTop: space.sm }]}>
                <T v="small" style={{ color: p.zonesLeft ? color.amber : color.textFaint, flexShrink: 1 }} numberOfLines={1}>
                  {p.hasScene ? (badge ?? '') : t('desk.map.noScene')}
                </T>
                {action}
              </View>
            </Card>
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
  const people = (id?: string) => router.navigate(`/desk/${view.sessionId}/people${id ? `?focus=${id}` : ''}` as never);
  return (
    <Section title={t('desk.map.around')} right={<Pressable onPress={() => people()} hitSlop={8}><T v="small" style={{ color: color.textDim }}>{t('desk.map.allPeople')}</T></Pressable>}>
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
            if (move === 'start' && !(await run(`chip:${p.id}`, 'interview', { suspectId: p.id }))) return;
            router.push(`/desk/${view.sessionId}/interview/${p.id}` as never);
          };
          const cta = move === 'start' ? (cost ? t('desk.people.interview', { cost: fmtCost(t, cost) }) : t('desk.people.resume')) : null;
          return (
            <Pressable key={p.id} style={({ pressed }) => [s.aroundItem, move !== 'people' && s.aroundLive, pressed && { opacity: 0.75 }]} onPress={go} disabled={pending === `chip:${p.id}`} accessibilityRole="button" accessibilityLabel={`${p.name}: ${a.text}${cta ? ` · ${cta}` : ''}`} testID={`around-${p.id}`}>
              <FaceCrop id={p.id} size={36} stage={p.composure} initials={p.initials} tone={p.portraitTone} ring={a.now ? color.greenBright : undefined} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={s.aroundName} numberOfLines={1}>{p.name.split(' ')[0]}</Text>
                <Text style={[s.aroundWhen, a.now && { color: color.greenBright }]} numberOfLines={cta ? 1 : 2}>{a.text}</Text>
                {cta ? <Text style={s.aroundCta} numberOfLines={1}>{cta}</Text> : null}
              </View>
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

  return (
    <Section title={t('desk.lab.title')} right={<T v="small">{t('desk.lab.free')}</T>}>
      <View style={s.slots}>
        {slots.map((job, i) => (
          <View key={i} style={[s.slot, job && s.slotBusy]} testID={`lab-slot-${i}`}>
            <Eyebrow>{t('desk.lab.slot', { n: i + 1 })}</Eyebrow>
            {job ? (
              <>
                <T v="small" style={{ color: color.text, marginTop: 4 }} numberOfLines={2}>{job.name}</T>
                <Text style={s.countdown}>{fmtMinutes(t, job.minutesLeft)}</Text>
                <T v="small">{t('desk.lab.readyAt', { at: fmtGameTime(t, job.readyAt, clock.day) })}</T>
              </>
            ) : <T v="small" style={{ marginTop: 4, color: color.textFaint }}>{t('desk.lab.empty')}</T>}
          </View>
        ))}
      </View>

      {ready.length ? (
        <Card accent={color.amber} style={{ marginTop: space.md }}>
          <Eyebrow tint={color.amber}>{t('desk.lab.readyTitle', { n: ready.length })}</Eyebrow>
          {ready.map((j) => <T key={j.analysisId} v="body" style={{ marginTop: 4 }}>{j.name}</T>)}
          <Button label={t('desk.lab.collectAll')} icon="check" onPress={() => run('collect', 'lab/collect', {})} busy={pending === 'collect'} style={{ marginTop: space.md }} disabled={closed} />
        </Card>
      ) : null}

      <Eyebrow style={{ marginTop: space.lg, marginBottom: space.sm }}>{t('desk.lab.send')}</Eyebrow>
      {available.length === 0 ? <T v="bodyDim">{t('desk.lab.nothing')}</T> : null}
      <View style={{ gap: space.sm }}>
        {available.map((o) => (
          <View key={o.id} style={s.labRow}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={s.labTitleRow}>
                <T v="heading" numberOfLines={2} style={{ flexShrink: 1 }}>{o.name}</T>
                {labOrder.fresh.includes(o.id) ? <Tag label={t('desk.lab.new')} tint={color.amber} /> : null}
              </View>
              <T v="small" numberOfLines={1}>{o.evidence}</T>
              <T v="small" style={{ color: color.amber, marginTop: 2 }}>{t('desk.lab.resultIn', { time: fmtMinutes(t, o.minutes) })}</T>
            </View>
            <Button
              compact
              kind="secondary"
              label={full ? t('desk.lab.full') : t('desk.lab.submit')}
              disabled={full || view.phase !== 'investigating'}
              busy={pending === `lab:${o.id}`}
              onPress={() => run(`lab:${o.id}`, 'lab', { analysisId: o.id })}
            />
          </View>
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
            <View key={o.id} style={s.doneRow}>
              {labArt(o.id, o.discipline) ? <Image source={labArt(o.id, o.discipline)!.src} style={s.doneThumb} resizeMode="cover" /> : null}
              <View style={{ flex: 1, minWidth: 0 }}>
                <T v="heading">{o.name}</T>
                {o.conclusion ? <T v="small" style={{ marginTop: 2 }} numberOfLines={3}>{o.conclusion}</T> : null}
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </Section>
  );
}

function Sergeant({ view, t }: { view: InvestigationView; t: Translate }) {
  const { run, pending } = useAction();
  const { hints, clock } = view;
  if (view.phase !== 'investigating' && hints.used.length === 0) return null;
  const affordable = fits(clock, hints.cost);
  return (
    <Section title={t('desk.hint.title')}>
      {hints.used.map((h, i) => (
        <View key={i} style={s.hint}><Icon name="bulb" size={16} tint={color.amber} /><T v="bodyDim" style={{ flex: 1 }}>{h}</T></View>
      ))}
      {view.phase === 'investigating' ? (
        hints.available ? (
          <Button
            kind="secondary"
            icon="bulb"
            label={affordable ? t('desk.hint.ask', { cost: fmtCost(t, hints.cost) }) : t('desk.noTime')}
            disabled={!affordable}
            busy={pending === 'hint'}
            onPress={() => run('hint', 'hint')}
            style={{ marginTop: hints.used.length ? space.sm : 0 }}
          />
        ) : <T v="small">{t('desk.hint.none')}</T>
      ) : null}
    </Section>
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
  page: { paddingHorizontal: space.lg, paddingBottom: space.xxxl, maxWidth: 760, width: '100%', alignSelf: 'center' },
  whereRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: space.sm },
  hereCard: { borderRadius: radius.sm, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, backgroundColor: color.surface, borderLeftWidth: 2, borderLeftColor: color.burgundyBright },
  hereImg: { width: '100%', aspectRatio: 16 / 9, overflow: 'hidden' },
  hereBody: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md },
  plateBox: { overflow: 'hidden', backgroundColor: color.elevated, borderRadius: radius.sm },
  plateImg: { position: 'absolute', left: 0, right: 0, top: '-12%', width: '100%', height: '124%' },
  plateDim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(12,13,14,0.55)' },
  badgeRow: { position: 'absolute', left: space.sm, right: space.sm, bottom: space.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  badge: { fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 0.8, color: color.text, backgroundColor: 'rgba(14,15,16,0.82)', paddingHorizontal: 7, paddingVertical: 3, borderRadius: radius.sm, overflow: 'hidden', textTransform: 'uppercase' },
  badgeHot: { color: color.amber },
  badgeHere: { color: color.burgundyBright, borderWidth: 1, borderColor: color.burgundyBright },
  thumbBadge: { position: 'absolute', right: 4, bottom: 4, paddingHorizontal: 5, paddingVertical: 1 },
  placeCard: { paddingVertical: space.sm + 2, paddingHorizontal: space.sm + 2 },
  placeRow: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  placeHead: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.md },
  aroundGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  aroundItem: {
    flexDirection: 'row', alignItems: 'center', gap: space.sm, width: '48.5%', padding: space.sm,
    borderWidth: 1, borderColor: color.borderSoft, borderRadius: radius.md, backgroundColor: color.surface,
  },
  aroundLive: { borderColor: 'rgba(154,174,155,0.45)' },
  aroundName: { fontFamily: font.sansMedium, fontSize: 13, color: color.text },
  aroundCta: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 0.3, color: color.amber, marginTop: 2 },
  aroundWhen: { fontFamily: font.sans, fontSize: 11, lineHeight: 14, color: color.textDim, marginTop: 1 },
  slots: { flexDirection: 'row', gap: space.sm },
  slot: { flex: 1, minHeight: 92, padding: space.md, borderWidth: 1, borderStyle: 'dashed', borderColor: color.border, borderRadius: radius.md },
  slotBusy: { borderStyle: 'solid', borderColor: color.amber, backgroundColor: color.surface },
  countdown: { fontFamily: font.monoMedium, fontSize: 18, color: color.amber, marginTop: 6 },
  labTitleRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' },
  labRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: color.borderSoft },
  lockedRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  doneRow: { flexDirection: 'row', alignItems: 'flex-start', gap: space.md, paddingLeft: space.md, borderLeftWidth: 2, borderLeftColor: color.green },
  doneThumb: { width: 48, height: 48, borderRadius: 2, backgroundColor: color.paper },
  hint: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start', marginBottom: space.sm },
  linkRow: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, marginTop: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.borderSoft,
  },
});
