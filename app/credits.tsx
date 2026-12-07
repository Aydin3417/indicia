// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../src/components/Crash';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Divider, PaperText, Screen, Section, T, TopBar } from '../src/components/ui';
import { PaperSlip, Typed } from '../src/components/paper';
import { OFL_URL, RECORDINGS, TYPEFACES, useCreditsT } from '../src/i18n/credits';
import { useT } from '../src/i18n';
import { color, font, space } from '../src/theme/tokens';

/**
 * Credits (wave 7): the CC BY attribution the room tones require (title, author, source, licence, "modified"), the
 * typefaces and their licence, and where the pictures come from. Reached from Settings.
 */
/** each typeface's name is set in that typeface (Newsreader, then Plex) */
const SPECIMEN = [font.serifBold, font.sansBold];

export default function Credits() {
  const c = useCreditsT();
  const t = useT();
  const open = (url: string) => { Linking.openURL(url).catch(() => undefined); };

  const Link = ({ label, url }: { label: string; url: string }) => (
    // W33-QA: 44 pt to the finger (the two links of a credit sat 27 pt apart, 37 pt with their slop)
    <Pressable onPress={() => open(url)} accessibilityRole="link" accessibilityHint={c('credits.openLink', { name: label })} hitSlop={{ left: 6, right: 6 }} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' }}>
      <Text style={s.link}>{label}</Text>
    </Pressable>
  );

  return (
    <Screen texture="desk">
      <TopBar title={c('credits.title')} />
      <T v="bodyDim">{c('credits.intro')}</T>

      <Section title={c('credits.sound')}>
        <T v="bodyDim">{c('credits.soundUi')}</T>
        <T v="bodyDim" style={{ marginTop: space.md }}>{c('credits.soundRooms')}</T>
        <View style={{ gap: space.md, marginTop: space.md }}>
          {RECORDINGS.map((r) => (
            <PaperSlip key={r.source} tone="index" tilt={RECORDINGS.indexOf(r) % 2 ? 0.4 : -0.4}>
              <PaperText style={s.work} selectable>“{r.title}”</PaperText>
              <PaperText selectable>{r.author}</PaperText>
              <View style={s.meta}>
                <Link label={`${c('credits.licence')}: ${r.licence}`} url={r.licenceUrl} />
                <Link label={`${c('credits.source')}: Wikimedia Commons`} url={r.source} />
              </View>
              <Typed size={11.5} dim style={{ marginTop: space.sm }}>
                {c('credits.usedIn', { rooms: r.rooms.map((k) => c(`credits.room.${k}`)).join(', ') })} · {c('credits.modified')}
              </Typed>
            </PaperSlip>
          ))}
        </View>
      </Section>

      <Section title={c('credits.fonts')}>
        {/* W28-X: the typefaces as a type specimen card: each family set in itself */}
        <PaperSlip tone="paper" fastener="clip">
          {TYPEFACES.map((f, i) => (
            <View key={f.name} style={i > 0 ? s.specRule : undefined}>
              <Text style={[s.specName, { fontFamily: SPECIMEN[i] ?? font.serifBold }]}>{f.name}</Text>
              <PaperText dim style={{ marginTop: 2, fontSize: 12.5, lineHeight: 18 }} selectable>{f.by} · {f.copyright}</PaperText>
              <View style={[s.meta, { marginTop: 4 }]}><Link label="SIL OFL 1.1" url={OFL_URL} /><Link label={c('credits.source')} url={f.url} /></View>
            </View>
          ))}
        </PaperSlip>
        <T v="bodyDim" style={{ marginTop: space.md }}>{c('credits.fontsText')}</T>
      </Section>

      <Section title={c('credits.art')}>
        <T v="bodyDim">{c('credits.artText')}</T>
      </Section>

      <Section title={c('credits.software')}>
        <T v="bodyDim">{c('credits.softwareText')}</T>
      </Section>

      <Divider style={{ marginTop: space.xxl }} />
      <T v="small">{t('settings.version')}</T>
    </Screen>
  );
}

const s = StyleSheet.create({
  work: { fontFamily: font.serifBold, fontSize: 16, lineHeight: 21 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space.lg, rowGap: 4, marginTop: space.sm },
  /** every link sits on paper here, so it is in the stamp's red (the bright red is for the dark desk) */
  link: { fontFamily: font.sans, fontSize: 13, lineHeight: 18, color: color.stamp, textDecorationLine: 'underline', minHeight: 24 },
  specName: { fontSize: 19, lineHeight: 24, color: color.ink },
  specRule: { marginTop: space.md, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(30,29,27,0.35)' },
});
