import { useCallback, useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';
import { Button, Chip, ErrorState, Eyebrow, Hint, Screen, T, Tag, tap } from '../../src/components/ui';
import { Icon, type IconName } from '../../src/components/Icon';
import { Stars } from '../../src/components/Stars';
import { HqSkeleton } from '../../src/components/Skeleton';
import { Wordmark } from '../../src/components/Wordmark';
import { Scrim } from '../../src/components/Scrim';
import { CoverCard } from '../../src/art/components';
import { useHq, difficultyLabel, caseHref, caseStars } from '../../src/state/hq';
import { hqHeading, nextCase } from '../../src/state/catalog';
import { toast } from '../../src/state/toasts';
import { applyAssistDefault } from '../../src/state/assist';
import { noteRankShown } from '../../src/state/rankSeen';
import { api, ApiFailure } from '../../src/api/client';
import { useLocale } from '../../src/i18n';
import { useShellT } from '../../src/i18n/shell';
import { DESK_ART, rankInsignia } from '../../src/theme/keyArt';
import { HqDailyCard, useDaily } from '../../src/features/daily';
import { PlusShelfCard } from '../../src/features/ftue/PlusShelf';
import { showPlusShelf } from '../../src/features/ftue/ftue';
import { DeskTitle } from '../../src/features/career/Career';
import { color, font, radius, space } from '../../src/theme/tokens';
import { useMusic } from '../../src/sound/music';
import { Appear } from '../../src/feel/juice';

export default function Headquarters() {
  const t = useShellT();
  const locale = useLocale();
  const safe = useSafeAreaInsets();
  const { cases, profile, error, refresh } = useHq();
  // W25-D: HQ reads today's cold case itself, so it can put a new file on top of the desk
  const daily = useDaily();
  const [w, setW] = useState(343);
  const [open, setOpen] = useState<'join' | 'orders' | null>(null);
  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  // W23-A: the theme once per launch, when the desk has sat still a few seconds (src/sound/music.ts)
  useMusic('theme', { delayMs: 4000, once: true });
  // W23: remember the rank HQ shows, so the verdict can stamp the first promotion too
  useEffect(() => { if (profile) noteRankShown(profile.rankIndex); }, [profile]);

  if (error && !profile) return <ErrorState message={error} onRetry={refresh} />;
  if (!cases || !profile) return <HqSkeleton label={t('hq.loading')} />;

  // W17: the same pick as the verdict's "what next" (src/state/catalog.ts nextCase): the open investigation most recently
  // touched, else the best unplayed case for this player (a Plus player is offered an unplayed Plus case before free
  // Kessler, PLAYTEST_V8), else a Plus teaser for a free player, else the weakest case to replay; the last closed case
  // when everything is at three stars
  const pick = nextCase(cases, { plus: profile.plan === 'plus' });
  const picked = pick && pick.kind !== 'cold' ? cases.find((c) => c.id === pick.id) : undefined;
  const active = pick?.kind === 'resume' ? picked : undefined;
  const lastClosed = cases.filter((c) => c.session?.status === 'closed').sort((a, b) => (b.session?.updatedAt ?? 0) - (a.session?.updatedAt ?? 0))[0];
  const featured = picked ?? lastClosed ?? cases[0];
  const teaser = pick?.kind === 'teaser';
  // W15-U: a player with the default name gets the rank as the heading ("Komiser" over "Başkomiser" read as a clash)
  const heading = hqHeading(profile.displayName, ['Investigator', t('desk.room.investigator')], t('desk.room.investigator'), profile.rank);
  const next = profile.nextRank;
  const progress = next ? profile.stars / Math.max(1, profile.stars + next.needed) : 1;
  // the free-question allowance is shown only once the player has used it (product.md F3: don't frame a new
  // player's game as rationed)
  const showQuota = profile.usage.questionsToday > 0;
  const toggle = (k: 'join' | 'orders') => { tap(); setOpen((o) => (o === k ? null : k)); };
  // W25-D: a returning detective (a case closed, or a cold case played) whose cold case today is still to do sees it
  // first — it is what is new since yesterday. A first-session player keeps the featured case on top (FTUE).
  const dailyStatus = daily?.view.play.status;
  const dailyFirst = !!daily && (dailyStatus === 'unopened' || dailyStatus === 'open' || dailyStatus === 'proving')
    && (profile.stats.casesClosed > 0 || daily.view.streak.played > 0);

  return (
    <Screen texture="desk" noInset>
      {/* the desk: a picture header the player's name sits on (DESK_ART is swappable in src/theme/keyArt.ts) */}
      <View style={[s.desk, { height: safe.top + Math.round(Math.min(w * 0.62, 280)) }]}>
        <Image source={DESK_ART.src} style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]} resizeMode="cover" accessibilityLabel={locale === 'tr' ? DESK_ART.alt.tr : DESK_ART.alt.en} />
        {/* W26-L: the foot is darker sooner, so the eyebrow and the name read off the desk's clutter, then melt into the page */}
        <Scrim stops={[[0, 0.72], [0.22, 0.08], [0.42, 0.42], [0.62, 0.86], [0.8, 0.96], [1, 1]]} />
        <View style={[s.deskTop, { paddingTop: safe.top + space.md }]}>
          <Wordmark size={18} />
          {profile.plan === 'plus' ? (
            <Pressable onPress={() => router.push('/premium?source=hq')} accessibilityRole="button" accessibilityLabel={t('hq.plan')} hitSlop={12}>
              <Chip label={t('hq.planPlusName')} tint={color.amber} dot />
            </Pressable>
          ) : null}
        </View>
        <Animated.View entering={FadeIn.duration(400)} style={s.deskFoot}>
          <Eyebrow tint={color.amber} style={s.shadow} numberOfLines={1}>{t('hq.eyebrow')}</Eyebrow>
          {heading.rankLine ? (
            <>
              {/* W22-M: the name in the rank's ink, on a brass plate from Senior Detective up */}
              <View style={{ marginTop: 4 }}><DeskTitle text={heading.title} rankIndex={profile.rankIndex} style={{ fontSize: 28, lineHeight: 33 }} /></View>
              <View style={s.rankLine}>
                <Image source={rankInsignia(profile.rankIndex)} style={s.insignia} accessibilityIgnoresInvertColors />
                <T v="small" style={{ color: color.text }}>{profile.rank}</T>
              </View>
            </>
          ) : (
            <View style={[s.rankLine, { marginTop: 4, gap: space.sm }]}>
              <Image source={rankInsignia(profile.rankIndex)} style={s.insigniaBig} accessibilityIgnoresInvertColors />
              <View style={{ flexShrink: 1 }}><DeskTitle text={heading.title} rankIndex={profile.rankIndex} style={{ fontSize: 28, lineHeight: 33 }} /></View>
            </View>
          )}
          {next ? (
            <View style={s.rankRow}>
              <View style={s.bar}><View style={[s.barFill, { width: `${Math.round(progress * 100)}%` }]} /></View>
              <Hint style={{ flexShrink: 1 }}>{t('dossier.nextRank', { n: next.needed, rank: next.name })}</Hint>
            </View>
          ) : null}
        </Animated.View>
      </View>

      <View style={s.body} onLayout={(e) => setW(Math.min(e.nativeEvent.layout.width, 520))}>
        {dailyFirst ? <Appear delay={120}><HqDailyCard daily={daily} first /></Appear> : null}
        {featured ? (
          <Appear delay={dailyFirst ? 220 : 120}>
            <Eyebrow style={{ marginBottom: space.sm }}>{active ? t('hq.open') : featured.session?.status === 'closed' ? t('hq.last') : t('hq.onDesk')}</Eyebrow>
            <CoverCard
              onPress={() => router.push(`/case/${featured.id}`)}
              caseId={featured.id}
              width={w}
              height={Math.round(Math.min(w * 1.1, 440))}
              eyebrow={featured.caseNumber}
              title={featured.title}
              tagline={featured.tagline}
              right={active ? <Tag label={t('hq.inProgress')} tint={color.burgundyBright} />
                : teaser ? <Tag label={t('hq.planPlusName')} tint={color.amber} />
                : caseStars(featured) !== undefined ? <Stars count={caseStars(featured)!} />
                : <Tag label={difficultyLabel(featured.difficulty)} tint={color.textDim} />}
            >
              <Button
                label={active ? t('hq.resume') : featured.session?.status === 'closed' ? t('hq.review') : t('hq.openFile')}
                onPress={() => router.push(active || featured.session?.status === 'closed' ? caseHref(featured) : `/case/${featured.id}`)}
              />
            </CoverCard>
          </Appear>
        ) : null}

        {dailyFirst ? null : <Appear delay={220}><HqDailyCard daily={daily} /></Appear>}

        {profile.stats.casesClosed > 0 || profile.stars > 0 ? (
          <Appear delay={300} style={s.stats}>
            <Stat label={t('hq.stat.closed')} value={profile.stats.casesClosed} />
            <View style={s.statRule} />
            <Stat label={t('hq.stat.correct')} value={profile.stats.correctAccusations} />
            <View style={s.statRule} />
            <Stat label={t('hq.stat.stars')} value={profile.stars || '—'} />
          </Appear>
        ) : null}

        {/* W24-F: the Plus shelf, once a free player has closed a case (never in the first session) */}
        {showPlusShelf(profile, cases, teaser) ? <PlusShelfCard cases={cases} /> : null}

        <Appear delay={360} style={{ marginTop: space.xl }}>
          <Row icon="people" label={t('hq.join')} open={open === 'join'} onPress={() => toggle('join')} />
          {open === 'join' ? <JoinRoom /> : null}
          <Row icon="gavel" label={t('hq.orders')} open={open === 'orders'} onPress={() => toggle('orders')} />
          {open === 'orders' ? (
            <View style={{ gap: space.md, paddingVertical: space.md }}>
              <Order n="1" text={t('hq.order1')} />
              <Order n="2" text={t('hq.order2')} />
              <Order n="3" text={t('hq.order3')} />
            </View>
          ) : null}
        </Appear>

        {showQuota ? <Hint style={{ marginTop: space.xl }}>{t('hq.questionsToday', { n: profile.usage.questionsToday, max: profile.usage.dailyLimit })}</Hint> : null}
      </View>
    </Screen>
  );
}

function Row({ icon, label, open, onPress }: { icon: IconName; label: string; open: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [s.row, pressed && { backgroundColor: color.surface }]} accessibilityRole="button" accessibilityState={{ expanded: open }}>
      <Icon name={icon} size={18} tint={color.textDim} />
      <T v="body" style={{ flex: 1 }}>{label}</T>
      <View style={{ transform: [{ rotate: open ? '-90deg' : '90deg' }] }}><Icon name="chevron" size={16} tint={color.textDim} /></View>
    </Pressable>
  );
}

function JoinRoom() {
  const t = useShellT();
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const clean = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const join = async () => {
    setBusy(true);
    try {
      const { sessionId } = await api.join(clean);
      await applyAssistDefault(sessionId);
      setCode('');
      router.push(`/desk/${sessionId}/room`);
    } catch (e) {
      toast({ title: e instanceof ApiFailure ? e.message : t('hq.joinFailed'), tone: 'alert' });
    } finally {
      setBusy(false);
    }
  };
  return (
    <View style={{ paddingVertical: space.md, gap: space.sm }}>
      <Hint>{t('shell.hq.friendsNote')}</Hint>
      <View style={s.joinRow}>
        <TextInput
          value={clean}
          onChangeText={setCode}
          placeholder={t('hq.joinPlaceholder')}
          placeholderTextColor={color.textFaint}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={8}
          style={s.joinInput}
          onSubmitEditing={() => clean.length === 6 && join()}
          accessibilityLabel={t('hq.joinPlaceholder')}
        />
        <Button label={t('hq.joinButton')} kind="secondary" onPress={join} busy={busy} disabled={clean.length !== 6} />
      </View>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={s.stat}>
      <T v="title" style={{ fontSize: 26, lineHeight: 30 }}>{String(value)}</T>
      <Eyebrow style={{ marginTop: 4, fontSize: 10, letterSpacing: 1.2 }} numberOfLines={1}>{label}</Eyebrow>
    </View>
  );
}

function Order({ n, text }: { n: string; text: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: space.md }}>
      <T v="mono" style={{ color: color.burgundyBright }}>{n.padStart(2, '0')}</T>
      <T v="bodyDim" style={{ flex: 1 }}>{text}</T>
    </View>
  );
}

const s = StyleSheet.create({
  desk: { marginHorizontal: -space.lg, overflow: 'hidden', backgroundColor: color.bg },
  deskTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space.lg, minHeight: 44 },
  deskFoot: { position: 'absolute', left: space.lg, right: space.lg, bottom: space.md },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, marginTop: 6 },
  rankLine: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  insignia: { width: 26, height: 26, borderRadius: 4 },
  insigniaBig: { width: 34, height: 34, borderRadius: 4 },
  bar: { height: 4, width: 72, borderRadius: 2, backgroundColor: 'rgba(232,229,222,0.16)', overflow: 'hidden' },
  barFill: { height: 4, backgroundColor: color.amber },
  body: { marginTop: space.md },
  stats: { flexDirection: 'row', marginTop: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  stat: { flex: 1, paddingVertical: space.lg, alignItems: 'center' },
  statRule: { width: StyleSheet.hairlineWidth, marginVertical: space.lg, backgroundColor: color.border },
  shadow: { textShadowColor: 'rgba(0,0,0,0.9)', textShadowRadius: 6, textShadowOffset: { width: 0, height: 1 } },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, minHeight: 52, borderTopWidth: StyleSheet.hairlineWidth, borderColor: color.border, paddingHorizontal: 2 },
  joinRow: { flexDirection: 'row', gap: space.sm, alignItems: 'center' },
  joinInput: {
    flex: 1, height: 48, borderWidth: 1, borderColor: color.border, borderRadius: radius.md, paddingHorizontal: space.md,
    fontFamily: font.monoMedium, fontSize: 18, letterSpacing: 4, color: color.text, backgroundColor: color.surface,
  },
});
