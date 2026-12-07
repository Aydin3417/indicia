// W32-S: "Keep your file" on screen — the sealed personnel card (Settings, the dossier), the two-files choice (mounted
// once at the root) and the one gentle prompt on HQ after the first real case closes. Paper on the desk
// (docs/STYLE_KIT.md); Sign in with Apple is Apple's own button (HIG: the system button, black on a light card).
import { useEffect, useRef, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PaperButton, PaperSlip, RubberStamp, Typed } from '../../components/paper';
import { Insignia } from '../career/Career';
import { useT, type Translate } from '../../i18n';
import { api } from '../../api/client';
import type { Provider } from '../../api/gotrue';
import { usePrefs } from '../../state/prefs';
import { color, font, material, space } from '../../theme/tokens';
import { useAccount } from './state';
import { webBuild } from './device';
import type { FileSummary } from './flow';

const providerList = (t: Translate, ps: Provider[]) => ps.map((p) => t(`w32s.provider.${p}`)).join(' · ');

/** Apple's button where Apple is offered (iOS), then Google as a paper button. */
function SignInButtons({ from, compact }: { from: string; compact?: boolean }) {
  const t = useT();
  const { offered, busy, keep } = useAccount();
  return (
    <View style={{ gap: space.sm, marginTop: compact ? space.sm : space.md }}>
      {offered.includes('apple') && Platform.OS === 'ios' ? (
        <View style={{ opacity: busy ? 0.5 : 1 }} pointerEvents={busy ? 'none' : 'auto'}>
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
            buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
            cornerRadius={4}
            style={s.apple}
            onPress={() => { keep('apple', from).catch(() => undefined); }}
          />
        </View>
      ) : null}
      {offered.includes('google') ? (
        <PaperButton
          label={t('w32s.google.button')}
          busy={busy === 'google'}
          disabled={!!busy}
          onPress={() => { keep('google', from).catch(() => undefined); }}
          testID="keepfile-google"
        />
      ) : null}
      {busy ? <Typed size={11} dim>{t('w32s.busy')}</Typed> : null}
    </View>
  );
}

/**
 * The sealed personnel card. Guest file: what sealing does + the sign-in buttons (or why there are none). Sealed:
 * under which sign-in, and (Settings) sign out with a clear warning first.
 */
export function KeepFileCard({ from, signOut, onSignedOut }: { from: 'settings' | 'dossier'; signOut?: boolean; onSignedOut?: () => void }) {
  const t = useT();
  const { ready, account, offered, lost, hydrate } = useAccount();
  const [confirm, setConfirm] = useState(false);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => { hydrate().catch(() => undefined); }, [hydrate]);
  if (!ready) return null;
  const kept = !!account && !account.anonymous && account.providers.length > 0;
  const note = offered.length ? null : webBuild ? t('w32s.web.note') : t('w32s.unavailable.note');

  return (
    <PaperSlip tone="index" fastener="clip" testID={`keepfile-${from}`}>
      <View style={s.head}>
        <Typed size={9.5} caps red style={{ flex: 1 }} numberOfLines={2}>{t('w32s.card.form')}</Typed>
        <RubberStamp label={kept ? t('w32s.card.stamp.kept') : t('w32s.card.stamp.guest')} tone={kept ? 'green' : 'red'} size="sm" rotate={kept ? -5 : 4} />
      </View>
      <View style={s.rule} />
      <Text style={s.title} accessibilityRole="header">
        {kept ? t('w32s.card.title.kept') : lost ? t('w32s.lost.title') : t('w32s.card.title.guest')}
      </Text>
      <Typed size={12} style={{ marginTop: space.xs }}>
        {kept ? t('w32s.card.body.kept', { provider: providerList(t, account!.providers) })
          : lost ? t('w32s.lost.body', { provider: providerList(t, lost) })
          : t('w32s.card.body.guest')}
      </Typed>
      {!kept ? (note ? <Typed size={11} dim style={{ marginTop: space.md }}>{note}</Typed> : <SignInButtons from={from} />) : null}
      {kept && signOut ? (
        <View style={{ marginTop: space.md }}>
          {confirm ? (
            <>
              <Typed size={11.5} red>{t('w32s.signout.warn', { provider: providerList(t, account!.providers) })}</Typed>
              <View style={s.row}>
                <PaperButton label={t('w32s.signout.cancel')} onPress={() => setConfirm(false)} disabled={leaving} />
                <PaperButton
                  label={t('w32s.signout.confirm')}
                  filled
                  busy={leaving}
                  disabled={leaving}
                  testID="keepfile-signout-confirm"
                  onPress={async () => {
                    setLeaving(true);
                    try {
                      await useAccount.getState().signOut();
                      onSignedOut?.();
                    } finally { setLeaving(false); setConfirm(false); }
                  }}
                />
              </View>
            </>
          ) : (
            <PaperButton label={t('w32s.signout')} onPress={() => setConfirm(true)} style={{ alignSelf: 'flex-start' }} testID="keepfile-signout" />
          )}
        </View>
      ) : null}
    </PaperSlip>
  );
}

/** One file on the choice card: a small personnel slip. */
function FileSlip({ label, file, t }: { label: string; file: FileSummary; t: Translate }) {
  return (
    <PaperSlip tone="manila" style={{ flex: 1, minWidth: 0 }} padded>
      {/* W33-QA: two lines ("ON THIS PHONE" / "BU TELEFONDAKİ" were cut on a 360 pt phone at large text) */}
      <Typed size={9.5} caps red numberOfLines={2}>{label}</Typed>
      {/* W33-QA: the insignia above the name, not beside it: half a 360 pt card at large text left one long word
          ("Yardımcısı", "Lindqvist") no room and it ran past the slip */}
      <View style={{ gap: space.xs, marginTop: space.sm, alignItems: 'flex-start' }}>
        <Insignia rankIndex={file.rankIndex} size={34} label={file.rank} />
        <Text style={s.name} numberOfLines={3}>{file.name === 'Investigator' ? file.rank : file.name}</Text>
      </View>
      {file.name !== 'Investigator' ? <Typed size={10.5} dim style={{ marginTop: space.xs }}>{file.rank}</Typed> : null}
      <Typed size={10.5} style={{ marginTop: space.xs }}>{t('w32s.choice.line', { closed: file.casesClosed, stars: file.stars })}</Typed>
      {file.plus ? <RubberStamp label="Plus" tone="ink" size="sm" rotate={-3} style={{ marginTop: space.xs, alignSelf: 'flex-start' }} /> : null}
    </PaperSlip>
  );
}

/** The two-files choice, above every screen (mounted in app/_layout.tsx). Closing it is a cancel: nothing changes. */
export function KeepFileChoiceHost() {
  const t = useT();
  const choice = useAccount((x) => x.choice);
  const answer = useAccount((x) => x.answer);
  const safe = useSafeAreaInsets();
  if (!choice) return null;
  const provider = t(`w32s.provider.${choice.provider}`);
  return (
    <Modal visible transparent animationType="fade" onRequestClose={() => answer('cancel')} statusBarTranslucent>
      <View style={[s.backdrop, { paddingTop: safe.top + space.lg, paddingBottom: safe.bottom + space.lg }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => answer('cancel')} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" />
        <ScrollView contentContainerStyle={{ paddingHorizontal: space.lg }} style={{ flexGrow: 0 }} accessibilityViewIsModal>
          <PaperSlip tone="paper" edge="perforated" edgeAt="top" testID="keepfile-choice">
            <Typed size={9.5} caps red>{t('w32s.choice.eyebrow')}</Typed>
            <Text style={[s.title, { marginTop: space.xs }]} accessibilityRole="header">{t('w32s.choice.title', { provider })}</Text>
            <Typed size={12} style={{ marginTop: space.xs }}>{t('w32s.choice.body')}</Typed>
            <View style={[s.row, { alignItems: 'flex-start', marginTop: space.md }]}>
              <FileSlip label={t('w32s.choice.saved')} file={choice.saved} t={t} />
              <FileSlip label={t('w32s.choice.here')} file={choice.here} t={t} />
            </View>
            <PaperButton label={t('w32s.choice.open')} filled onPress={() => answer('open_saved')} style={{ marginTop: space.lg }} testID="keepfile-open-saved" />
            <Typed size={11} dim style={{ marginTop: space.xs }}>{t('w32s.choice.openNote')}</Typed>
            <PaperButton label={t('w32s.choice.keep')} onPress={() => answer('keep_here')} style={{ marginTop: space.md }} testID="keepfile-keep-here" />
            <Typed size={11} dim style={{ marginTop: space.xs }}>{t('w32s.choice.keepNote', { provider })}</Typed>
          </PaperSlip>
        </ScrollView>
      </View>
    </Modal>
  );
}

/**
 * HQ: the one gentle prompt, after the first real case closes (./flow.ts shouldPrompt decides). Either answer files it
 * away for good; Settings and the dossier keep the card.
 */
export function KeepFilePrompt() {
  const t = useT();
  const set = usePrefs((x) => x.set);
  const { busy, account } = useAccount();
  const shown = useRef(false);
  useEffect(() => {
    if (!shown.current) { shown.current = true; api.event('keep_file_prompt_shown', {}); }
  }, []);
  // sealed from here: the prompt has done its job
  useEffect(() => { if (account && !account.anonymous) set({ keepFileAsked: true }); }, [account, set]);
  return (
    <PaperSlip tone="carbon" edge="torn" edgeAt="top" tilt={0.6} fastener="tape" style={{ marginHorizontal: space.xs }} testID="keepfile-prompt">
      <Typed size={9.5} caps red>{t('w32s.prompt.eyebrow')}</Typed>
      <Typed size={12.5} style={{ marginTop: space.xs }}>{t('w32s.prompt.text')}</Typed>
      <SignInButtons from="prompt" compact />
      <Pressable
        onPress={() => { set({ keepFileAsked: true }); api.event('keep_file_prompt_dismissed', {}); }}
        disabled={!!busy}
        accessibilityRole="button"
        style={s.dismiss}
        testID="keepfile-prompt-no"
      >
        <Text style={s.dismissText}>{t('w32s.prompt.no')}</Text>
      </Pressable>
      <Typed size={10.5} dim>{t('w32s.prompt.later')}</Typed>
    </PaperSlip>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  rule: { height: 1, backgroundColor: 'rgba(140,47,51,0.4)', marginTop: space.sm, marginBottom: space.md },
  title: { fontFamily: font.serifBold, fontSize: 18, lineHeight: 23, color: color.ink },
  name: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 19, color: '#24324A' },
  row: { flexDirection: 'row', gap: space.sm, flexWrap: 'wrap', marginTop: space.sm },
  // HIG: at least 44 pt tall, the system's own artwork and wording
  apple: { width: '100%', height: 46 },
  backdrop: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(8,9,10,0.82)' },
  dismiss: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginTop: space.xs },
  dismissText: { fontFamily: font.sansMedium, fontSize: 13, color: material.typed, textDecorationLine: 'underline' },
});
