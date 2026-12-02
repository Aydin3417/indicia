// W24-F (PLAYTEST_V12 #6): HQ's Plus shelf. A free player who has closed a case sees the Plus files as a row of
// covers with the newest one's own hook line, one tap from the paywall. Never in the first session, never to a Plus
// player, never next to a Plus teaser (showPlusShelf). It is a shelf, not a pop-up: it sits below the desk's own
// cards and asks for nothing.
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { CaseSummary } from '../../../shared/api';
import { coverArt } from '../../art';
import { DrawnCover } from '../../art/fallback';
import { Icon } from '../../components/Icon';
import { tap } from '../../components/ui';
import { useT } from '../../i18n';
import { color, font, radius, space } from '../../theme/tokens';
import { plusShelf } from './ftue';

const W = 54;
const H = 72;

export function PlusShelfCard({ cases }: { cases: readonly CaseSummary[] }) {
  const t = useT();
  const shelf = plusShelf(cases);
  if (!shelf.length) return null;
  const lead = shelf[0];
  return (
    <Pressable
      onPress={() => { tap(); router.push(`/premium?source=hq_shelf&case=${lead.id}` as never); }}
      accessibilityRole="button"
      accessibilityLabel={`${t('w24f.shelf.eyebrow')}: ${t('w24f.shelf.title', { n: shelf.length })}`}
      style={({ pressed }) => [s.card, pressed && { opacity: 0.85 }]}
      testID="hq-plus-shelf"
    >
      <View style={s.covers}>
        {shelf.slice(0, 4).map((c, i) => {
          const art = coverArt(c.id);
          return (
            <View key={c.id} style={[s.cover, { marginLeft: i === 0 ? 0 : -W * 0.42, zIndex: 10 - i, transform: [{ rotate: `${(i - 1.5) * 3}deg` }] }]}>
              {art ? <Image source={art.src} style={{ width: W, height: H }} resizeMode="cover" accessibilityIgnoresInvertColors />
                : <DrawnCover caseId={c.id} caseNumber={c.caseNumber} width={W} height={H} clearTop={0.02} clearBottom={0.02} />}
            </View>
          );
        })}
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={s.eyebrow}>{t('w24f.shelf.eyebrow')}</Text>
        <Text style={s.title}>{t('w24f.shelf.title', { n: shelf.length })}</Text>
        <Text style={s.hook} numberOfLines={2}><Text style={s.hookTitle}>{lead.title}. </Text>{lead.tagline}</Text>
      </View>
      <Icon name="chevron" size={16} tint={color.amber} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg, padding: space.md, borderRadius: radius.md,
    borderWidth: 1, borderColor: 'rgba(184,154,98,0.55)', backgroundColor: color.surface,
  },
  covers: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4 },
  cover: { width: W, height: H, borderRadius: 2, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, backgroundColor: '#0D0E0F' },
  eyebrow: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 1.4, color: color.amber, textTransform: 'uppercase' },
  title: { fontFamily: font.serif, fontSize: 17, lineHeight: 22, color: color.text, marginTop: 2 },
  hook: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.textDim, marginTop: 4 },
  hookTitle: { color: color.text },
});
