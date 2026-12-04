// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../src/components/Crash';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { altOf, caseArtKey, itemArt, nightArt, preload, reportArt } from '../../../src/art';
import { ForkCard, NightPlate } from '../../../src/features/night';
import { router, useLocalSearchParams } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Button, Eyebrow, Paper, PaperText, Screen, Section, Stamp, T, TopBar } from '../../../src/components/ui';
import { Icon } from '../../../src/components/Icon';
import { ToastGuard } from '../../../src/components/Toasts';
import { useDesk } from '../../../src/state/desk';
import { toast } from '../../../src/state/toasts';
import { fmtMinutes, useT } from '../../../src/i18n';
import { fmtGameTime } from '../../../src/features/desk/format';
import { useAction } from '../../../src/features/desk/useAction';
import { useMusic } from '../../../src/sound/music';
import { color, font, space } from '../../../src/theme/tokens';
import { Appear, TickCount } from '../../../src/feel/juice';
import { haptic } from '../../../src/feel';
import { useStage } from '../../../src/feel/stage';
import { useHoldToasts } from '../../../src/feel/FeelOverlay';
import { cascade } from '../../../src/features/polish/logic';
import { M, Slip, hand, typed } from '../../../src/features/desk/materials';

const MAX_FACTS = 6;

/**
 * Daily report: what the day turned up, what is still cooking in the lab, and the night's event (PLAN §3.1).
 * Wave 10 (ui.md B3): while the night's decision is open it is the page's first step, right under the night's
 * picture, and the footer cannot move on to the morning until it is made (or handed to the morning team, which is
 * the default option, chosen out loud instead of silently).
 */
export default function DayReport() {
  const t = useT();
  const { sessionId, day, fresh } = useLocalSearchParams<{ sessionId: string; day?: string; fresh?: string }>();
  const view = useDesk((s) => s.view)!;
  const { run, pending } = useAction();
  const { height: winH } = useWindowDimensions();
  const report = view.reports.find((r) => String(r.day) === day) ?? view.reports[view.reports.length - 1];
  const isFresh = fresh === '1';
  const waiting = view.phase === 'awaiting_finale';
  const base = `/desk/${sessionId}`;
  const caseKey = caseArtKey(view.case.id, view.scenes.map((sc) => sc.art));
  const dayArt = report ? reportArt(caseKey, report.day) : undefined;
  // the pawn night reads differently once the apprentice is already explained (any day up to this one)
  const leoExplained = !!report && view.reports.some((r) => r.day <= report.day && r.deductionsConfirmed.some((d) => d.id === 'd-leo'));
  const nightPic = report ? nightArt(caseKey, report.day, report.night as (typeof report.night & { id?: string }) | undefined, leoExplained) : undefined;
  // the fork: the live one while it waits (it may be newer than the report), else the settled one from history
  const fork = report?.fork ? (view.fork && view.fork.id === report.fork.id ? view.fork : report.fork) : undefined;
  const lead = view.mode !== 'coop' || !!view.room?.isHost;
  // the decision step: an open fork the player can answer
  const deciding = !!fork && fork.pending && !fork.chosen && lead;
  useEffect(() => { preload([nightPic]); }, [nightPic]);
  // W23-A: the night motif when the report opens fresh after a day (not when it is reread from the history)
  useMusic(isFresh ? 'night' : null, { delayMs: 900 });
  // once the page opened as a decision it keeps that layout after the choice (no jump of the card to the bottom)
  const stepMode = useRef(false);
  if (deciding) stepMode.current = true;
  const asStep = !!fork && (stepMode.current || fork.pending);
  // W24-P: while the night's decision is open nothing lands on it: a "lab result ready" toast released after the
  // night veil sat on the fork card's title. Toasts wait until the choice is made.
  useHoldToasts(deciding);
  // W24-P: a fresh report is laid down after the night veil has passed (it used to animate in under the veil and
  // arrive all at once): the tally counts up, then each section follows the one before it
  const [veil] = useState(() => (isFresh ? Math.max(0, useStage.getState().until - Date.now()) : 0));
  const beat = cascade(7, 110, veil + 60, veil + 900);

  const next = () => {
    if (!isFresh) { if (router.canGoBack()) router.back(); else router.replace(base); return; }
    if (view.phase !== 'investigating') router.replace(`${base}/finale`);
    else router.dismissTo(base); // back to the desk tabs already in the stack, not a second copy
  };
  const letTeam = async () => {
    if (!fork?.defaultOption) return;
    const r = await run(`fork:${fork.defaultOption}`, 'night-choice', { optionId: fork.defaultOption });
    if (r?.event?.message) toast({ title: t('night.fork.toastTitle'), text: r.event.message, tone: 'neutral' });
  };

  if (!report) {
    return (
      <Screen>
        <TopBar title={t('desk.report.title', { d: day ?? '' })} />
        <T v="bodyDim">{t('desk.report.none')}</T>
      </Screen>
    );
  }

  const extraFacts = Math.max(0, report.facts.length - MAX_FACTS);
  const nightPaper = report.night ? (
    <Paper>
      <View style={s.nightHead}>
        <Icon name="moon" size={18} tint={color.inkDim} />
        <Stamp label={t('desk.report.nightStamp')} rotate={-3} />
      </View>
      <PaperText style={{ fontFamily: font.serif, fontSize: 21, lineHeight: 26, marginTop: space.md }}>{report.night.title}</PaperText>
      <PaperText style={{ marginTop: space.sm }}>{report.night.text}</PaperText>
      {report.night.newFacts.length || report.night.newEvidence.length ? (
        <PaperText mono dim style={{ marginTop: space.md }}>
          {t('desk.report.nightAdds', { facts: report.night.newFacts.length, evidence: report.night.newEvidence.length })}
        </PaperText>
      ) : null}
    </Paper>
  ) : null;

  const footer = deciding ? (
    // no way past the night without a decision: the default is something the player picks, not something that happens
    <View style={{ gap: space.xs }}>
      <View style={s.pickHint} accessibilityRole="text" accessibilityLabel={t('w10.fork.decide')}>
        <Svg width={18} height={18} viewBox="0 0 18 18"><Path d="M9 16 V3 M4 8 L9 3 L14 8" stroke={M.brassHi} strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></Svg>
        <Text style={s.pickText}>{t('w27b.tg.pick')}</Text>
      </View>
      {fork?.defaultOption ? (
        <Button label={t('w10.fork.letTeam')} kind="ghost" busy={pending === `fork:${fork.defaultOption}`} onPress={letTeam} />
      ) : null}
    </View>
  ) : (
    <Button
      label={!isFresh ? t('common.back') : waiting || view.phase !== 'investigating' ? t('desk.report.toProsecutor') : t('desk.report.nextMorning', { d: view.clock.day })}
      icon={isFresh && waiting ? 'gavel' : undefined}
      onPress={next}
    />
  );

  return (
    <Screen texture="desk" footer={
      // the report's top (the night, the fork card) is what the player is reading: toasts go above this footer.
      // While the decision is open its options sit right above the footer, so toasts go under the title instead.
      deciding ? <View style={s.footer}>{footer}</View> : <ToastGuard edge="bottom" style={s.footer}>{footer}</ToastGuard>
    }>
      {deciding ? (
        <ToastGuard edge="top"><TopBar onBack={isFresh ? false : undefined} eyebrow={view.case.caseNumber} title={t('desk.report.title', { d: report.day })} /></ToastGuard>
      ) : <TopBar onBack={isFresh ? false : undefined} eyebrow={view.case.caseNumber} title={t('desk.report.title', { d: report.day })} />}

      {asStep && fork ? (
        // the decision step: the night's picture, then the choice, above the fold
        <Animated.View entering={FadeInDown.duration(320)} testID="report-fork-step">
          {/* a short strip of the night's picture; on a short screen the options get the room instead */}
          {winH >= 700 ? <NightPlate art={nightPic ?? dayArt} alt={altOf(nightPic ?? dayArt, view.locale)} maxHeight={130} style={{ marginBottom: space.md }} /> : null}
          <ForkCard fork={fork} view={view} />
          {nightPaper ? <View style={{ marginTop: space.lg }}>{nightPaper}</View> : null}
          <Eyebrow style={{ marginTop: space.xl }}>{t('w10.fork.report')}</Eyebrow>
        </Animated.View>
      ) : (
        <NightPlate art={dayArt} alt={altOf(dayArt, view.locale)} maxHeight={230} style={{ marginBottom: space.lg }} />
      )}

      {/* W27-B: the day's tally and lists as a typed carbon copy, a tick box per line */}
      <Slip tone="carbon" tilt={0.3} inner={s.carbon} style={asStep ? { marginTop: space.sm } : undefined}>
        <Text style={s.carbonHead}>{t('w27b.report.carbon', { d: report.day })} · {view.case.caseNumber}</Text>
        <At on={isFresh} delay={beat[0]!}>
          <View style={s.statRow}>
            <Stat n={report.facts.length} label={t('desk.report.statFacts')} count={isFresh ? beat[0]! + 180 : undefined} />
            <Stat n={report.evidence.length} label={t('desk.report.statEvidence')} count={isFresh ? beat[0]! + 300 : undefined} />
            <Stat n={report.deductionsConfirmed.length} label={t('desk.report.statConfirmed')} count={isFresh ? beat[0]! + 420 : undefined} />
          </View>
          <Text style={s.carbonNote}>
            {report.unusedMinutes > 0 ? t('desk.report.unused', { time: fmtMinutes(t, report.unusedMinutes) }) : t('desk.report.fullDay')}
          </Text>
        </At>

        {report.facts.length ? (
          <At on={isFresh} delay={beat[1]!}><CarbonSection title={t('desk.report.found')}>
            {report.facts.slice(0, MAX_FACTS).map((f) => (
              <View key={f.id} style={s.fact}><Tick on /><Text style={s.line}>{f.text}</Text></View>
            ))}
            {extraFacts ? <Text style={s.carbonNote}>{t('desk.report.more', { n: extraFacts })}</Text> : null}
          </CarbonSection></At>
        ) : null}

        {report.evidence.length ? (
          <At on={isFresh} delay={beat[2]!}><CarbonSection title={t('desk.report.evidence')}>
            {report.evidence.map((e) => {
              const pic = itemArt(e.id, view.notebook.evidence.find((x) => x.id === e.id)?.kind);
              return (
                <View key={e.id} style={s.ev}>
                  <Tick on />
                  {pic ? <Image source={pic.art.src} style={s.evThumb} /> : <View style={[s.evThumb, s.evEmpty]}><Icon name="evidence" size={16} tint={color.inkDim} /></View>}
                  <Text style={s.line}>{e.name}</Text>
                </View>
              );
            })}
          </CarbonSection></At>
        ) : null}

        {report.deductionsConfirmed.length || report.deductionsOpened.length ? (
          <At on={isFresh} delay={beat[3]!}><CarbonSection title={t('desk.report.questions')}>
            {report.deductionsConfirmed.map((d) => (
              <View key={d.id} style={s.fact}><Tick on /><Text style={s.line}>{d.title}</Text></View>
            ))}
            {report.deductionsOpened.map((d) => (
              <View key={d.id} style={s.fact}><Tick /><Text style={s.line}>{t('desk.report.opened', { title: d.title })}</Text></View>
            ))}
          </CarbonSection></At>
        ) : null}

        {report.labsReady.length || report.labsRunning.length ? (
          <At on={isFresh} delay={beat[4]!}><CarbonSection title={t('desk.report.lab')}>
            {report.labsReady.map((l) => (
              <View key={l.analysisId} style={s.fact}><Tick on /><Text style={s.line}>{t('desk.report.labReady', { name: l.name })}</Text></View>
            ))}
            {report.labsRunning.map((l) => (
              <View key={l.analysisId} style={s.fact}><Tick /><Text style={[s.line, { color: color.inkDim }]}>{t('desk.report.labRunning', { name: l.name, at: fmtGameTime(t, l.readyAt) })}</Text></View>
            ))}
          </CarbonSection></At>
        ) : null}
      </Slip>

      {report.night && !asStep ? (
        <Animated.View entering={FadeInDown.delay(isFresh ? beat[5]! : 250).duration(400)}>
          <Section title={t('desk.report.night')}>
            <NightPlate art={nightPic} alt={altOf(nightPic, view.locale)} maxHeight={220} style={{ marginBottom: space.md }} />
            {nightPaper}
          </Section>
        </Animated.View>
      ) : null}

      {fork && !asStep ? (
        // settled (history): the card says which way it went; its own eyebrow names it, no second heading (ui.md B4)
        <Animated.View entering={FadeInDown.delay(isFresh ? beat[6]! : 350).duration(400)} style={{ marginTop: space.xl }}>
          <ForkCard fork={fork} view={view} art={report.night ? undefined : nightPic} />
        </Animated.View>
      ) : null}

      {isFresh && waiting ? (
        <Section title={t('desk.report.lastDay')}>
          <T v="body">{t('desk.report.lastDayText')}</T>
        </Section>
      ) : null}
    </Screen>
  );
}

/** One heading of the carbon copy: typed caps over a rule. */
function CarbonSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ marginTop: space.lg }}>
      <Text style={s.carbonTitle}>{title}</Text>
      <View style={s.carbonRule} />
      {children}
    </View>
  );
}

/** A typed tick box, ticked in pencil or left open. */
function Tick({ on }: { on?: boolean }) {
  return (
    <Svg width={16} height={16} viewBox="0 0 16 16" style={{ marginTop: 2 }}>
      <Rect x={1.5} y={2.5} width={11} height={11} fill="none" stroke="rgba(30,29,27,0.7)" strokeWidth={1} />
      {on ? <Path d="M3.5 8 L6.5 11.5 L14.5 1.5" stroke={M.inkBlue} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
    </Svg>
  );
}

/** A section of a fresh report coming in on its beat; a reread report shows at once. */
function At({ on, delay, children }: { on: boolean; delay: number; children: ReactNode }) {
  return on ? <Appear delay={delay}>{children}</Appear> : <>{children}</>;
}

/** One number of the day's tally. `count`: ms after which it ticks up from 0 (a fresh report), else it just shows. */
function Stat({ n, label, count }: { n: number; label: string; count?: number }) {
  const [value, setValue] = useState(count === undefined ? n : 0);
  useEffect(() => {
    if (count === undefined) { setValue(n); return; }
    const id = setTimeout(() => setValue(n), count);
    return () => clearTimeout(id);
  }, [n, count]);
  return (
    <View style={s.stat}>
      <TickCount value={value} style={s.statNum} onTick={() => haptic('select')} />
      <Eyebrow tint={color.inkDim} style={{ marginTop: 2 }}>{label}</Eyebrow>
    </View>
  );
}

const s = StyleSheet.create({
  footer: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.border, backgroundColor: color.bg },
  statRow: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(30,29,27,0.45)', marginTop: space.sm },
  stat: { flex: 1, paddingVertical: space.sm, alignItems: 'flex-start' },
  statNum: { fontFamily: font.monoMedium, fontSize: 24, lineHeight: 29, color: M.inkBlue },
  carbon: { padding: space.lg, paddingTop: space.md },
  carbonHead: { ...typed, fontSize: 10, letterSpacing: 1.4, color: color.inkDim, textTransform: 'uppercase' },
  carbonNote: { ...hand, fontSize: 14, lineHeight: 19, color: M.graphite, marginTop: space.sm },
  carbonTitle: { ...typed, fontFamily: font.monoMedium, fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase' },
  carbonRule: { height: 1, backgroundColor: 'rgba(30,29,27,0.5)', marginTop: 3, marginBottom: space.sm },
  line: { flex: 1, fontFamily: font.mono, fontSize: 12.5, lineHeight: 19, color: '#2A3346' },
  fact: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start', marginBottom: space.sm },
  ev: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginBottom: space.sm },
  evThumb: { width: 36, height: 36, borderRadius: 1, backgroundColor: color.paper, borderWidth: 2, borderColor: '#F6F2E8' },
  evEmpty: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(30,29,27,0.4)', alignItems: 'center', justifyContent: 'center' },
  pickHint: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, minHeight: 36 },
  pickText: { fontFamily: font.serifItalic, fontSize: 15, color: '#E6DCC8' },
  nightHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
