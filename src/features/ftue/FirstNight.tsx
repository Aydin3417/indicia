// W29-F: HQ on the first night. Between the tutorial's verdict and the first real case, HQ used to lay three equal
// things on the desk (the daily file, Kessler, the Plus shelf) and say nothing about which comes first. Now the Chief
// leaves a typed note: the tutorial ticked off, today's cold case (short; ticked once played), the next real case by
// name. Each line opens its file. The note goes away by itself once a real case is opened (ftue.ts `firstNight`).
//
// The same slip carries the desk sergeant's offer of a morning note (the in-world pre-prompt): asked once, after a
// win, with tomorrow's file as the reason; the OS prompt only follows "Leave me a note". Native only (web has no local
// notifications). The daily result keeps its own offer for a player who meets the cold case first.
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { DailyView } from '../../../shared/api';
import { PaperButton, PaperSlip, Typed } from '../../components/paper';
import { Icon } from '../../components/Icon';
import { useT } from '../../i18n';
import { useShellT } from '../../i18n/shell';
import { usePrefs } from '../../state/prefs';
import { toast } from '../../state/toasts';
import { api } from '../../api/client';
import { haptic } from '../../feel';
import { askReminderPermission, reminderSupported, syncDailyReminder } from '../../notify/reminder';
import { color, font, material, space } from '../../theme/tokens';
import { offerReminder, type FirstNight } from './ftue';

export function FirstNightNote({ night, tutorialTitle, daily, casesClosed }: {
  night: FirstNight;
  tutorialTitle: string;
  daily: DailyView | null | undefined;
  casesClosed: number;
}) {
  const t = useT();
  const next = night.next;
  const sub = next?.durationMinutes
    ? t('w29f.night.nextSub', { from: next.durationMinutes[0], to: next.durationMinutes[1] })
    : t('w29f.night.nextSubShort');
  return (
    <PaperSlip tone="index" edge="torn" edgeAt="top" tilt={-0.5} fastener="tape" style={{ marginHorizontal: space.xs }} testID="hq-first-night">
      <Typed size={9.5} caps red>{t('w29f.night.eyebrow')}</Typed>
      <Text style={s.title}>{t('w29f.night.title', { case: tutorialTitle })}</Text>
      <Typed size={12} dim style={{ marginTop: 2 }}>{t((night.dailyDone || !daily) && next ? 'w29f.night.leadOne' : 'w29f.night.lead')}</Typed>
      <View style={s.list}>
        <Line done label={tutorialTitle} sub={t('w29f.night.tutorial')} t={t} />
        {daily ? (
          <Line
            done={night.dailyDone}
            label={t('w29f.night.daily')}
            sub={night.dailyDone ? t('w29f.night.dailyDone') : t('w29f.night.dailySub')}
            onPress={night.dailyDone ? undefined : () => router.push('/daily')}
            t={t}
            testID="first-night-daily"
          />
        ) : null}
        {next ? <Line label={next.title} sub={sub} onPress={() => router.push(`/case/${next.id}`)} t={t} testID="first-night-next" /> : null}
      </View>
      <ReminderOffer daily={daily} casesClosed={casesClosed} />
    </PaperSlip>
  );
}

function Line({ done, label, sub, onPress, t, testID }: {
  done?: boolean; label: string; sub: string; onPress?: () => void; t: (k: string) => string; testID?: string;
}) {
  const body = (
    <>
      {/* a typed box, ticked in red pencil when done */}
      <View style={[s.box, done && s.boxDone]}>{done ? <Icon name="check" size={14} tint={material.redPencil} weight={2.2} /> : null}</View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[s.label, done && s.labelDone]} numberOfLines={2}>{label}</Text>
        <Typed size={11} dim numberOfLines={2}>{sub}</Typed>
      </View>
      {onPress ? <Icon name="chevron" size={16} tint={material.typed} /> : null}
    </>
  );
  const a11y = `${done ? t('w29f.night.done') : t('w29f.night.todo')}: ${label}. ${sub}`;
  if (!onPress) return <View style={s.line} accessible accessibilityLabel={a11y} testID={testID}>{body}</View>;
  return (
    <Pressable
      onPress={() => { haptic('light'); onPress(); }}
      style={({ pressed }) => [s.line, pressed && { opacity: 0.7 }]}
      accessibilityRole="button"
      accessibilityLabel={a11y}
      testID={testID}
    >
      {body}
    </Pressable>
  );
}

/** The desk sergeant's offer: one morning note when the next file lands. Either answer closes it for good. */
function ReminderOffer({ daily, casesClosed }: { daily: DailyView | null | undefined; casesClosed: number }) {
  const t = useT();
  const st = useShellT();
  const asked = usePrefs((p) => p.reminderAsked);
  const on = usePrefs((p) => p.dailyReminder);
  const setPrefs = usePrefs((p) => p.set);
  const [busy, setBusy] = useState(false);
  if (!offerReminder({ supported: reminderSupported, asked, on, casesClosed })) return null;
  const yes = async () => {
    setBusy(true);
    const ok = await askReminderPermission();
    setBusy(false);
    setPrefs({ reminderAsked: true, dailyReminder: ok });
    api.event('notification_opt_in', { granted: ok, from: 'hq_first_night' });
    if (ok) {
      toast({ title: st('shell.notify.on'), tone: 'neutral' });
      if (daily) syncDailyReminder(daily).catch(() => undefined);
    } else {
      toast({ title: st('shell.notify.denied'), text: st('shell.notify.deniedText'), tone: 'neutral' });
    }
  };
  const no = () => {
    setPrefs({ reminderAsked: true });
    api.event('notification_opt_in', { granted: false, from: 'hq_first_night', dismissed: true });
  };
  return (
    <View style={s.offer} testID="first-night-reminder">
      <Typed size={9.5} caps red>{t('w29f.note.eyebrow')}</Typed>
      <Typed size={12.5} style={{ marginTop: 2 }}>{t('w29f.note.text')}</Typed>
      <View style={s.offerRow}>
        <PaperButton label={t('w29f.note.no')} onPress={no} disabled={busy} style={{ flex: 1 }} />
        <PaperButton label={t('w29f.note.yes')} onPress={yes} busy={busy} filled style={{ flex: 1.4 }} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  title: { fontFamily: font.serifBold, fontSize: 19, lineHeight: 24, color: material.typed, marginTop: 4 },
  list: { marginTop: space.md, gap: 2 },
  line: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 48, paddingVertical: 4 },
  box: { width: 20, height: 20, borderWidth: 1.4, borderColor: material.typed, borderRadius: 2, alignItems: 'center', justifyContent: 'center' },
  boxDone: { borderColor: material.pencil },
  label: { fontFamily: font.serifBold, fontSize: 16, lineHeight: 20, color: material.typed },
  labelDone: { color: material.pencil, textDecorationLine: 'line-through' },
  offer: { marginTop: space.md, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.paperEdge },
  offerRow: { flexDirection: 'row', gap: space.sm, marginTop: space.md },
});
