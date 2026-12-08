// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../src/components/Crash';
import { useEffect, useState } from 'react';
import { AppState, Linking, Platform, Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Divider, Screen, Section, Segmented, T, Toggle, TopBar } from '../src/components/ui';
import { usePrefs } from '../src/state/prefs';
import { useSoundPrefs } from '../src/sound/prefs';
import { api, resetIdentity } from '../src/api/client';
import { useI18n, type Locale } from '../src/i18n';
import { useShellT } from '../src/i18n/shell';
import { hydrateAssistLevel, setAssistLevel, useAssistLevel, type AssistLevel } from '../src/state/assist';
import { useCreditsT } from '../src/i18n/credits';
import { usePurchaseT } from '../src/purchases/usePurchaseT';
import { Icon } from '../src/components/Icon';
import { legalLink, type LegalPage } from '../src/features/a11y/legal';
import { PaperSlip, Typed } from '../src/components/paper';
import { KeepFileCard } from '../src/features/account/KeepFile';
import { useAccount } from '../src/features/account/state';
import { device as signInDevice } from '../src/features/account/device';
import type { ReactNode } from 'react';
import type { Profile } from '../shared/api';
import { color, material, space } from '../src/theme/tokens';
import {
  askReminderPermission, cancelDailyReminder, getReminderPermission, reminderSupported, syncDailyReminder,
  type ReminderPermission,
} from '../src/notify/reminder';
import { a11yState } from '../src/features/a11y/state';

type LangChoice = Locale | 'device';

export default function Settings() {
  const t = useShellT();
  const assist = useAssistLevel();
  useEffect(() => { hydrateAssistLevel().catch(() => undefined); }, []);
  const c = useCreditsT();
  const pt = usePurchaseT();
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
  // W32-S: a file sealed with Apple: Apple asks once more at deletion, so its tokens are revoked too
  const sealed = useAccount((a) => !!a.account && !a.account.anonymous);
  const sealedWithApple = useAccount((a) => !!a.account && !a.account.anonymous && a.account.providers.includes('apple') && a.offered.includes('apple'));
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
      {/* W27-A: the settings are a requisition for the desk: a typed form header, the switches on steel switch plates */}
      <PaperSlip tone="index" edge="torn" edgeAt="bottom" tilt={-0.5} style={{ marginTop: space.xs }}>
        <Typed size={10} caps red>{t('shell.settings.form')}</Typed>
        <Typed size={12} dim style={{ marginTop: 2 }}>{t('settings.languageNote')}</Typed>
      </PaperSlip>
      {/* W32-S: keep the file across phones and reinstalls (Sign in with Apple / Google); sign out lives here too */}
      <Section title={t('w32s.card.eyebrow')}>
        <KeepFileCard from="settings" signOut onSignedOut={() => { set({ onboarded: false, briefed: [], keepFileAsked: false }); router.replace('/onboarding'); }} />
      </Section>
      <Section title={t('settings.language')}>
        <Segmented<LangChoice>
          value={choice ?? 'device'}
          onChange={(v) => { choose(v === 'device' ? null : v); }}
          options={[
            { value: 'en', label: t('settings.lang.en') },
            { value: 'tr', label: t('settings.lang.tr') },
            { value: 'de', label: t('settings.lang.de') },
            { value: 'device', label: t('settings.languageDevice') },
          ]}
        />
      </Section>
      <Section title={t('settings.feedback')}>
        <Plate>
        <Pressable style={s.row} onPress={() => set({ haptics: !haptics })} accessibilityRole="switch" {...a11yState({ checked: haptics })}>
          <T>{t('settings.haptics')}</T>
          <Toggle inRow value={haptics} onChange={(v) => set({ haptics: v })} />
        </Pressable>
        <Pressable style={s.row} onPress={() => setSound({ sfx: !sfx })} accessibilityRole="switch" {...a11yState({ checked: sfx })} testID="settings-sfx">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.sfx')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.sfxNote')}</T>
          </View>
          <Toggle inRow value={sfx} onChange={(v) => setSound({ sfx: v })} />
        </Pressable>
        <Pressable style={s.row} onPress={() => setSound({ ambience: !ambience })} accessibilityRole="switch" {...a11yState({ checked: ambience })} testID="settings-ambience">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.ambience')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.ambienceNote')}</T>
          </View>
          <Toggle inRow value={ambience} onChange={(v) => setSound({ ambience: v })} />
        </Pressable>
        {/* W23-A: the motif (headquarters, the night report, the verdict) has its own switch */}
        <Pressable style={s.row} onPress={() => setSound({ music: !music })} accessibilityRole="switch" {...a11yState({ checked: music })} testID="settings-music">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.music')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.musicNote')}</T>
          </View>
          <Toggle inRow value={music} onChange={(v) => setSound({ music: v })} />
        </Pressable>
        </Plate>
      </Section>
      {reminderSupported ? (
        <Section title={t('shell.settings.notify')}>
          <Pressable style={s.row} onPress={() => toggleReminder(!reminderOn)} disabled={notifyPerm === null} accessibilityRole="switch" {...a11yState({ checked: reminderOn })} testID="settings-daily-reminder">
            <View style={{ flex: 1, paddingRight: space.md }}>
              <T>{t('shell.settings.notify.daily')}</T>
              <T v="small" style={{ marginTop: 2 }}>{t('shell.settings.notify.dailyNote')}</T>
            </View>
            <Toggle inRow value={reminderOn} disabled={notifyPerm === null} onChange={toggleReminder} />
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
        <Plate style={{ marginTop: space.md }}>
        <Pressable style={s.row} onPress={() => set({ idleAssist: !idleAssist })} accessibilityRole="switch" {...a11yState({ checked: idleAssist })}>
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.idleAssist')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.idleAssistNote')}</T>
          </View>
          <Toggle inRow value={idleAssist} onChange={(v) => set({ idleAssist: v })} />
        </Pressable>
        </Plate>
      </Section>
      <Section title={t('settings.privacy')}>
        <Plate>
        <Pressable style={s.row} onPress={() => profile && toggleAnalytics(profile.analyticsOptOut)} disabled={!profile} accessibilityRole="switch" accessibilityLabel={t('settings.analytics')} {...a11yState({ checked: profile ? !profile.analyticsOptOut : true, disabled: !profile })}>
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{t('settings.analytics')}</T>
            <T v="small" style={{ marginTop: 2 }}>{t('settings.analyticsNote')}</T>
          </View>
          <Toggle inRow value={profile ? !profile.analyticsOptOut : true} disabled={!profile} onChange={toggleAnalytics} />
        </Pressable>
        </Plate>
        {/* W29-M: what is kept, who handles it, a copy of it (app/privacy.tsx) */}
        <Pressable style={[s.row, { marginTop: space.md }]} onPress={() => router.push('/privacy')} accessibilityRole="button" testID="settings-privacy">
          <View style={{ flex: 1, paddingRight: space.md }}>
            <T>{pt('privacy.open')}</T>
            <T v="small" style={{ marginTop: 2 }}>{pt('privacy.openNote')}</T>
          </View>
          <Icon name="chevron" size={16} tint={color.textDim} />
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
      {/* W29-T: privacy policy, terms and support, one tap each (Apple 3.1.2 / 5.1.1) */}
      <Section title={t('legal.title')}>
        <Plate>
          {(['privacy', 'terms', 'support'] as LegalPage[]).map((page, i) => (
            <Pressable
              key={page}
              style={[s.row, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#0E1011' }]}
              onPress={() => { Linking.openURL(legalLink(page)).catch(() => undefined); }}
              accessibilityRole="link"
              accessibilityLabel={t(`legal.${page}`)}
              accessibilityHint={t('legal.opensBrowser')}
              testID={`settings-legal-${page}`}
            >
              <T style={{ flex: 1, paddingRight: space.md }}>{t(`legal.${page}`)}</T>
              <Icon name="chevron" size={16} tint={color.textDim} />
            </Pressable>
          ))}
        </Plate>
      </Section>
      <Section title={t('settings.data')}>
        <T v="bodyDim">{t('settings.dataText')}</T>
        {/* W32-S: a sealed file signs out from its card above (with the warning); Reset is for a guest file */}
        {sealed ? null : (
          <>
            <Button
              label={t('settings.reset')}
              kind="danger"
              style={{ marginTop: space.lg }}
              onPress={async () => { await resetIdentity(); set({ onboarded: false, briefed: [], keepFileAsked: false }); router.replace('/onboarding'); }}
            />
            <T v="small" style={{ marginTop: space.sm }}>{t('settings.resetNote')}</T>
          </>
        )}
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
              let appleAuthorizationCode: string | undefined;
              if (sealedWithApple) {
                // best effort: a cancelled sheet still deletes everything on our side
                const n = await signInDevice.nonce().catch(() => null);
                const cred = n ? await signInDevice.apple(n.hashed).catch(() => null) : null;
                appleAuthorizationCode = cred?.authorizationCode;
              }
              await api.deleteAccount({ appleAuthorizationCode });
              set({ onboarded: false, briefed: [], keepFileAsked: false });
              router.replace('/onboarding');
            } catch { setDeleteStep('failed'); }
          }}
        />
        <T v="small" style={{ marginTop: space.sm }}>
          {deleteStep === 'failed' ? t('shell.settings.delete.failed') : deleteStep === 'confirm' ? t('shell.settings.delete.confirmNote') : t('shell.settings.delete.note')}
        </T>
        {deleteStep === 'confirm' && sealedWithApple ? <T v="small" style={{ marginTop: space.xs }}>{t('w32s.delete.apple')}</T> : null}
        {/* W29-M: Apple asks that a subscriber is told deletion does not cancel the subscription */}
        {profile?.plan === 'plus' ? (
          <T v="small" style={{ marginTop: space.sm, color: color.amber }}>
            {pt('purchases.deleteNote', { store: pt(Platform.OS === 'ios' ? 'purchases.store.ios' : Platform.OS === 'android' ? 'purchases.store.android' : 'purchases.store.other') })}
          </T>
        ) : null}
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

/** W27-A: a steel switch plate with four screws; its rows are split by hairlines */
function Plate({ children, style }: { children: ReactNode; style?: object }) {
  return (
    <View style={[s.plate, style]}>
      {[{ top: 5, left: 5 }, { top: 5, right: 5 }, { bottom: 5, left: 5 }, { bottom: 5, right: 5 }].map((p, i) => <View key={i} style={[s.screw, p]} />)}
      {children}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: space.sm + 2, minHeight: 52 },
  plate: {
    backgroundColor: material.steel, borderRadius: 4, paddingHorizontal: space.lg, paddingVertical: space.xs, borderWidth: 1, borderColor: '#0E1011', borderTopColor: '#454C50',
    shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3,
  },
  screw: { position: 'absolute', width: 5, height: 5, borderRadius: 3, backgroundColor: '#5A6064', borderWidth: StyleSheet.hairlineWidth, borderColor: '#1A1D1F' },
});
