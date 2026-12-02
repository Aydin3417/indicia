import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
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
    <View style={{ gap: space.sm }}>
      <Button label={t('w10.fork.decide')} icon="moon" disabled onPress={() => undefined} />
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

      <At on={isFresh} delay={beat[0]!}>
        <View style={[s.statRow, asStep ? { marginTop: space.sm } : null]}>
          <Stat n={report.facts.length} label={t('desk.report.statFacts')} count={isFresh ? beat[0]! + 180 : undefined} />
          <Stat n={report.evidence.length} label={t('desk.report.statEvidence')} count={isFresh ? beat[0]! + 300 : undefined} />
          <Stat n={report.deductionsConfirmed.length} label={t('desk.report.statConfirmed')} count={isFresh ? beat[0]! + 420 : undefined} />
        </View>
        <T v="small" style={{ marginTop: space.sm }}>
          {report.unusedMinutes > 0 ? t('desk.report.unused', { time: fmtMinutes(t, report.unusedMinutes) }) : t('desk.report.fullDay')}
        </T>
      </At>

      {report.facts.length ? (
        <At on={isFresh} delay={beat[1]!}><Section title={t('desk.report.found')}>
          {report.facts.slice(0, MAX_FACTS).map((f) => (
            <View key={f.id} style={s.fact}><View style={s.bullet} /><T v="body" style={{ flex: 1 }}>{f.text}</T></View>
          ))}
          {extraFacts ? <T v="small" style={{ marginTop: 4 }}>{t('desk.report.more', { n: extraFacts })}</T> : null}
        </Section></At>
      ) : null}

      {report.evidence.length ? (
        <At on={isFresh} delay={beat[2]!}><Section title={t('desk.report.evidence')}>
          {report.evidence.map((e) => {
            const pic = itemArt(e.id, view.notebook.evidence.find((x) => x.id === e.id)?.kind);
            return (
              <View key={e.id} style={s.ev}>
                {pic ? <Image source={pic.art.src} style={s.evThumb} /> : <View style={[s.evThumb, s.evEmpty]}><Icon name="evidence" size={16} tint={color.textFaint} /></View>}
                <T v="body" style={{ flex: 1 }}>{e.name}</T>
              </View>
            );
          })}
        </Section></At>
      ) : null}

      {report.deductionsConfirmed.length || report.deductionsOpened.length ? (
        <At on={isFresh} delay={beat[3]!}><Section title={t('desk.report.questions')}>
          {report.deductionsConfirmed.map((d) => (
            <View key={d.id} style={s.fact}><Icon name="check" size={16} tint={color.greenBright} /><T v="body" style={{ flex: 1 }}>{d.title}</T></View>
          ))}
          {report.deductionsOpened.map((d) => (
            <View key={d.id} style={s.fact}><Icon name="deduce" size={16} tint={color.amber} /><T v="body" style={{ flex: 1 }}>{t('desk.report.opened', { title: d.title })}</T></View>
          ))}
        </Section></At>
      ) : null}

      {report.labsReady.length || report.labsRunning.length ? (
        <At on={isFresh} delay={beat[4]!}><Section title={t('desk.report.lab')}>
          {report.labsReady.map((l) => (
            <View key={l.analysisId} style={s.fact}><Icon name="lab" size={16} tint={color.amber} /><T v="body" style={{ flex: 1 }}>{t('desk.report.labReady', { name: l.name })}</T></View>
          ))}
          {report.labsRunning.map((l) => (
            <View key={l.analysisId} style={s.fact}><Icon name="clock" size={16} tint={color.textDim} /><T v="bodyDim" style={{ flex: 1 }}>{t('desk.report.labRunning', { name: l.name, at: fmtGameTime(t, l.readyAt) })}</T></View>
          ))}
        </Section></At>
      ) : null}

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
      <Eyebrow style={{ marginTop: 2 }}>{label}</Eyebrow>
    </View>
  );
}

const s = StyleSheet.create({
  footer: { paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.border, backgroundColor: color.bg },
  statRow: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  stat: { flex: 1, paddingVertical: space.md, alignItems: 'flex-start' },
  statNum: { fontFamily: font.serif, fontSize: 24, lineHeight: 29, color: color.text },
  fact: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start', marginBottom: space.sm },
  bullet: { width: 5, height: 5, borderRadius: 3, backgroundColor: color.greenBright, marginTop: 8 },
  ev: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginBottom: space.sm },
  evThumb: { width: 40, height: 40, borderRadius: 2, backgroundColor: color.paper },
  evEmpty: { backgroundColor: 'transparent', borderWidth: 1, borderColor: color.border, alignItems: 'center', justifyContent: 'center' },
  nightHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
