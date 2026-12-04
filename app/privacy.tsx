import { useState } from 'react';
import { Linking, Platform, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { Button, Screen, Section, T, TopBar } from '../src/components/ui';
import { PaperSlip, Typed } from '../src/components/paper';
import { api } from '../src/api/client';
import { legalUrls } from '../src/purchases/legal';
import { usePurchaseT } from '../src/purchases/usePurchaseT';
import { color, font, space } from '../src/theme/tokens';

/** A copy longer than this is shared whole but shown cut (a long career is a lot of JSON). */
const SHOW_MAX = 6000;

/**
 * W29-M: what Indicia keeps, who handles it, how long, and the two rights the stores ask for — a copy of your data
 * and its erasure (Settings → Delete my account and data). Reached from Settings and from the paywall's privacy link.
 * The same text is in docs/legal/privacy.{en,tr}.md for the store listing's privacy policy URL.
 */
export default function Privacy() {
  const t = usePurchaseT();
  const [busy, setBusy] = useState(false);
  const [copy, setCopy] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const exportData = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const json = JSON.stringify(await api.exportData(), null, 2);
      setCopy(json);
      if (Platform.OS !== 'web') await Share.share({ message: json, title: 'indicia-data.json' }).catch(() => undefined);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const block = (title: string, text: string) => (
    <Section title={t(title)}>
      <T v="bodyDim">{t(text)}</T>
    </Section>
  );

  return (
    <Screen texture="desk">
      <TopBar title={t('privacy.title')} />
      <T v="bodyDim">{t('privacy.intro')}</T>
      <T v="bodyDim" style={{ marginTop: space.md }}>{t('privacy.sealed')}</T>
      {block('privacy.store.title', 'privacy.store.text')}
      {block('privacy.who.title', 'privacy.who.text')}
      {block('privacy.keep.title', 'privacy.keep.text')}
      <Section title={t('privacy.rights.title')}>
        <T v="bodyDim">{t('privacy.rights.text')}</T>
        <Button label={t('privacy.export')} kind="secondary" icon="link" busy={busy} disabled={busy} onPress={exportData} style={{ marginTop: space.lg }} testID="privacy-export" />
        <T v="small" style={{ marginTop: space.sm }}>{failed ? t('privacy.exportFailed') : t('privacy.exportNote')}</T>
        {copy ? (
          <PaperSlip tone="index" style={{ marginTop: space.md }}>
            <Typed size={10} caps dim>{t('privacy.exportShown')}</Typed>
            <Text style={s.json} selectable testID="privacy-export-json">
              {copy.length > SHOW_MAX ? `${copy.slice(0, SHOW_MAX)}\n…` : copy}
            </Text>
          </PaperSlip>
        ) : null}
      </Section>
      {!legalUrls().placeholder ? (
        <Pressable onPress={() => Linking.openURL(legalUrls().privacy).catch(() => undefined)} accessibilityRole="link" style={s.linkRow}>
          <Text style={s.link}>{t('purchases.link.privacy')}</Text>
        </Pressable>
      ) : null}
      <View style={{ marginTop: space.xl }}>
        <T v="small">{t('privacy.contact')}</T>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  json: { fontFamily: font.mono, fontSize: 10.5, lineHeight: 15, color: color.ink, marginTop: space.sm },
  linkRow: { minHeight: 44, justifyContent: 'center', marginTop: space.lg },
  link: { fontFamily: font.sans, fontSize: 14, color: color.textDim, textDecorationLine: 'underline' },
});
