import { useEffect, useState } from 'react';
import { AppState, Linking, Pressable, StyleSheet, Switch, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Divider, Screen, Section, Segmented, T, TopBar } from '../src/components/ui';
import { usePrefs } from '../src/state/prefs';
import { useSoundPrefs } from '../src/sound/prefs';
import { api, resetIdentity } from '../src/api/client';
import { useI18n, type Locale } from '../src/i18n';
import { useShellT } from '../src/i18n/shell';
import { hydrateAssistLevel, setAssistLevel, useAssistLevel, type AssistLevel } from '../src/state/assist';
import { useCreditsT } from '../src/i18n/credits';
import { Icon } from '../src/components/Icon';
import type { Profile } from '../shared/api';
import { color, space } from '../src/theme/tokens';
import {
  askReminderPermission, cancelDailyReminder, getReminderPermission, reminderSupported, syncDailyReminder,
  type ReminderPermission,
} from '../src/notify/reminder';

type LangChoice = Locale | 'device';

export default function Settings() {
  const t = useShellT();
  const assist = useAssistLevel();
  useEffect(() => { hydrateAssistLevel().catch(() => undefined); }, []);
  const c = useCreditsT();
  const { haptics, idleAssist, dailyReminder, set } = usePrefs();
  // wave 13: the daily cold-case reminder. Native only (hidden on the web); re-read the OS permission when the
  // player comes back from the phone's settings.
  const [notifyPerm, setNotifyPerm] = useState<ReminderPermission | null>(null);
  useEffect(() => {
    if (!reminderSupported) return;
    const read = () => { getReminderPermission().then(setNotifyPerm).catch(() => undefined); };
    read();
    const sub = AppState.addEventListener('change', (st) => { if (st === 'active') read(); });
    return () => sub.remove();
  }, []);
  const reminderOn = dailyReminder && notifyPerm === 'granted';
  const toggleReminder = async (on: boolean) => {
    if (!on) {
      set({ dailyReminder: false });
      cancelDailyReminder().catch(() => undefined);
      return;
    }
    const ok = await askReminderPermission();
    setNotifyPerm(await getReminderPermission());
    set({ dailyReminder: ok, reminderAsked: true });
    api.event('notification_opt_in', { granted: ok, from: 'settings' });
    // schedule straight away if today's case is already closed
    if (ok) api.daily().then(syncDailyReminder).catch(() => undefined);
  };
  const choice = useI18n((s) => s.choice);
  const choose = useI18n((s) => s.choose);
  const sfx = useSoundPrefs((x) => x.sfx);
  const ambience = useSoundPrefs((x) => x.ambience);
  const music = useSoundPrefs((x) => x.music);
  const setSound = useSoundPrefs((x) => x.set);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [deleteStep, setDeleteStep] = useState<'idle' | 'confirm' | 'busy' | 'failed'>('idle');
  useEffect(() => { api.me().then(setProfile).catch(() => undefined); }, []);
  useEffect(() => { useSoundPrefs.getState().hydrate().catch(() => undefined); }, []);
  const toggleAnalytics = async (share: boolean) => {
    if (!profile) return;
    setProfile({ ...profile, analyticsOptOut: !share });
    setProfile(await api.setPrivacy(!share).catch(() => profile));
  };
  return (
    <Screen texture="desk">
      <TopBar title={t('settings.title')} />
      <Section title={t('settings.language')}>
        <Segmented<LangChoice>
          value={choice ?? 'device'}
          onChange={(v) => { choose(v === 'device' ? null : v); }}
          options={[
            { value: 'en', label: t('settings.lang.en') },
            { value: 'tr', label: t('settings.lang.tr') },
            { value: 'device', label: t('settings.languageDevice') },
          ]}
        />
        <T v="small" style={{ marginTop: space.sm }}>{t('settings.languageNote')}</T>
      </Section>
      <Section title={t('settings.feedback')}>
        <Pressable style={s.row} onPress={() => set({ haptics: !haptics })} accessibilityRole="switch" accessibilityState={{ checked: haptics }}>
          <T>{t('settings.haptics')}</T>
          <Switch value={haptics} onValueChange={(v) => set({ haptics: v })} trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)} />
        </Pressable>
        <Pressable style={s.row} onPress={() => setSound({ sfx: !sfx })} accessibilityRole="switch" accessibilityState={{ checked: sfx }} testID="settings-sfx">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.sfx')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.sfxNote')}</T>
          </View>
          <Switch value={sfx} onValueChange={(v) => setSound({ sfx: v })} trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)} />
        </Pressable>
        <Pressable style={s.row} onPress={() => setSound({ ambience: !ambience })} accessibilityRole="switch" accessibilityState={{ checked: ambience }} testID="settings-ambience">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.ambience')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.ambienceNote')}</T>
          </View>
          <Switch value={ambience} onValueChange={(v) => setSound({ ambience: v })} trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)} />
        </Pressable>
        {/* W23-A: the motif (headquarters, the night report, the verdict) has its own switch */}
        <Pressable style={s.row} onPress={() => setSound({ music: !music })} accessibilityRole="switch" accessibilityState={{ checked: music }} testID="settings-music">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.music')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.musicNote')}</T>
          </View>
          <Switch value={music} onValueChange={(v) => setSound({ music: v })} trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)} />
        </Pressable>
      </Section>
      {reminderSupported ? (
        <Section title={t('shell.settings.notify')}>
          <Pressable style={s.row} onPress={() => toggleReminder(!reminderOn)} disabled={notifyPerm === null} accessibilityRole="switch" accessibilityState={{ checked: reminderOn }} testID="settings-daily-reminder">
            <View style={{ flex: 1, paddingRight: space.md }}>
              <T>{t('shell.settings.notify.daily')}</T>
              <T v="small" style={{ marginTop: 2 }}>{t('shell.settings.notify.dailyNote')}</T>
            </View>
            <Switch value={reminderOn} disabled={notifyPerm === null} onValueChange={toggleReminder} trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)} />
          </Pressable>
          {notifyPerm === 'blocked' ? (
            <View style={{ marginTop: space.xs }}>
              <T v="small">{t('shell.settings.notify.blocked')}</T>
              <Button label={t('shell.settings.notify.openSettings')} kind="secondary" compact style={{ marginTop: space.sm, alignSelf: 'flex-start' }}
                onPress={() => { Linking.openSettings().catch(() => undefined); }} />
            </View>
          ) : null}
        </Section>
      ) : null}
      <Section title={t('shell.settings.assist')}>
        {/* wave 10: one control for how much the game helps (guided ↔ detective); see src/state/assist.ts */}
        <Segmented<AssistLevel>
          value={assist}
          onChange={setAssistLevel}
          options={[
            { value: 'guided', label: t('shell.settings.assist.guided') },
            { value: 'detective', label: t('shell.settings.assist.detective') },
          ]}
        />
        <T v="small" style={{ marginTop: space.sm }}>{assist === 'guided' ? t('shell.settings.assist.guidedNote') : t('shell.settings.assist.detectiveNote')}</T>
        <Pressable style={[s.row, { marginTop: space.sm }]} onPress={() => set({ idleAssist: !idleAssist })} accessibilityRole="switch" accessibilityState={{ checked: idleAssist }}>
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.idleAssist')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.idleAssistNote')}</T>
          </View>
          <Switch value={idleAssist} onValueChange={(v) => set({ idleAssist: v })} trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)} />
        </Pressable>
      </Section>
      <Section title={t('settings.privacy')}>
        <Pressable style={s.row} onPress={() => profile && toggleAnalytics(profile.analyticsOptOut)} disabled={!profile}>
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.analytics')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.analyticsNote')}</T>
          </View>
          <Switch
            value={profile ? !profile.analyticsOptOut : true}
            disabled={!profile}
            onValueChange={toggleAnalytics}
            trackColor={{ true: color.burgundy, false: color.border }} thumbColor={color.paper} {...({ activeThumbColor: color.paper } as object)}
          />
        </Pressable>
      </Section>
      <Section title={t('settings.content')}>
        <T v="bodyDim">{t('settings.contentText')}</T>
        <Pressable style={[s.row, { marginTop: space.md }]} onPress={() => router.push('/credits')} accessibilityRole="button" testID="settings-credits">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{c('credits.open')}</T>
            <T v="small" style={{ marginTop: 2 }}>{c('credits.openNote')}</T>
          </View>
          <Icon name="chevron" size={16} tint={color.textDim} />
        </Pressable>
      </Section>
      <Section title={t('settings.data')}>
        <T v="bodyDim">{t('settings.dataText')}</T>
        <Button
          label={t('settings.reset')}
          kind="danger"
          style={{ marginTop: space.lg }}
          onPress={async () => { await resetIdentity(); set({ onboarded: false, briefed: [] }); router.replace('/onboarding'); }}
        />
        <T v="small" style={{ marginTop: space.sm }}>{t('settings.resetNote')}</T>
        {/* wave 10: real account deletion (Apple 5.1.1(v), GDPR) — two taps, then the same exit as Reset */}
        <Button
          label={deleteStep === 'confirm' ? t('shell.settings.delete.confirm') : t('shell.settings.delete')}
          kind={deleteStep === 'confirm' ? 'danger' : 'secondary'}
          busy={deleteStep === 'busy'}
          disabled={deleteStep === 'busy'}
          style={{ marginTop: space.lg }}
          testID="settings-delete"
          onPress={async () => {
            if (deleteStep === 'idle' || deleteStep === 'failed') { setDeleteStep('confirm'); return; }
            setDeleteStep('busy');
            try {
              await api.deleteAccount();
              set({ onboarded: false, briefed: [] });
              router.replace('/onboarding');
            } catch { setDeleteStep('failed'); }
          }}
        />
        <T v="small" style={{ marginTop: space.sm }}>
          {deleteStep === 'failed' ? t('shell.settings.delete.failed') : deleteStep === 'confirm' ? t('shell.settings.delete.confirmNote') : t('shell.settings.delete.note')}
        </T>
      </Section>
      {profile?.billing.devPurchases ? (
        <Section title={t('settings.dev')}>
          <T v="small">{t('settings.devPlan', { plan: profile.plan })}</T>
          <Button label={t('settings.devReset')} kind="secondary" compact style={{ marginTop: space.sm, alignSelf: 'flex-start' }}
            onPress={async () => setProfile(await api.devResetPlan())} />
        </Section>
      ) : null}
      <Divider style={{ marginTop: space.xxl }} />
      <T v="small">{t('settings.version')}</T>
    </Screen>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: space.sm },
});
