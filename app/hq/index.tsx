// W30-G: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../src/components/Crash';
import { useCallback, useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInUp, FadeOut } from 'react-native-reanimated';
import { Button, Chip, ErrorState, Eyebrow, Hint, Screen, T } from '../../src/components/ui';
import { DrawerFront, DrawerTray, PaperSlip, RubberStamp, Typed } from '../../src/components/paper';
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
import { joinRefusal } from '../../src/api/joinRefusal';
import { DESK_ART, rankInsignia } from '../../src/theme/keyArt';
import { altText } from '../../src/art';
import { HqDailyCard, useDaily } from '../../src/features/daily';
import { PlusShelfCard } from '../../src/features/ftue/PlusShelf';
import { firstNight, showPlusShelf } from '../../src/features/ftue/ftue';
import { FirstNightNote } from '../../src/features/ftue/FirstNight';
import { Signature } from '../../src/features/career/Career';
import { KeepFilePrompt } from '../../src/features/account/KeepFile';
import { useAccount } from '../../src/features/account/state';
import { shouldPrompt } from '../../src/features/account/flow';
import { usePrefs } from '../../src/state/prefs';
import { color, font, material, radius, space, type } from '../../src/theme/tokens';
import { FitText } from '../../src/components/FitText';
import { useMusic } from '../../src/sound/music';
import { sound } from '../../src/sound';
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
  // W32-S: how the file is kept, for the one "seal your file" prompt
  const keepFileAsked = usePrefs((x) => x.keepFileAsked);
  const { ready: accountReady, offered, account, hydrate: hydrateAccount } = useAccount();
  useEffect(() => { hydrateAccount().catch(() => undefined); }, [hydrateAccount]);
  // W23-A: the theme once per launch, when the desk has sat still a few seconds (src/sound/music.ts)
  useMusic('theme', { delayMs: 4000, once: true });
  // W27-A: the office's quiet room tone under HQ (the ambience switch governs it); a case's own rooms take over on the desk
  useFocusEffect(useCallback(() => {
    const id = setTimeout(() => sound.setRoom('quiet'), 300);
    return () => { clearTimeout(id); sound.setRoom(null); };
  }, []));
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
  const toggle = (k: 'join' | 'orders') => setOpen((o) => (o === k ? null : k));
  // W25-D: a returning detective (a case closed, or a cold case played) whose cold case today is still to do sees it
  // first — it is what is new since yesterday. A first-session player keeps the featured case on top (FTUE).
  const dailyStatus = daily?.view.play.status;
  const dailyFirst = !!daily && (dailyStatus === 'unopened' || dailyStatus === 'open' || dailyStatus === 'proving')
    && (profile.stats.casesClosed > 0 || daily.view.streak.played > 0);
  // W29-F: from the tutorial's verdict until a real case is opened, the Chief's note says what comes next (and carries
  // the one offer of a morning note). It stands in for the roster and the daily slip, which it lists itself.
  const night = firstNight(cases, daily ? { status: daily.view.play.status, played: daily.view.streak.played } : null);
  // W32-S: once, after the first real case closes (never in the tutorial's first night): offer to seal the file
  const keepPrompt = !night && shouldPrompt({
    profile, tutorialIds: cases.filter((c) => c.tutorial).map((c) => c.id), answered: keepFileAsked,
    available: accountReady && offered.length > 0 && !(account && !account.anonymous),
  });
  const tutorial = night ? cases.find((c) => c.tutorial) : undefined;

  return (
    <Screen texture="desk" noInset>
      {/* the desk: a picture header the player's name sits on (DESK_ART is swappable in src/theme/keyArt.ts) */}
      <View style={[s.desk, { height: safe.top + Math.round(Math.min(w * 0.62, 280)) }]}>
        <Image source={DESK_ART.src} style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]} resizeMode="cover" accessibilityLabel={altText(DESK_ART.alt, locale)} />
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
          {/* W40-A: shrinks to the line when it does not fit (TR "… AĞIR SUÇLAR BÜROSU" was cut at large text); a second
              line would push the name card up into the wordmark */}
          <View><FitText style={[type.eyebrow, { color: color.amber }, s.shadow]} align="left" minScale={0.7}>{t('hq.eyebrow')}</FitText></View>
          {/* W27-A: the name is a signature on a name card (the brass plate from Senior Detective up) */}
          <View style={{ marginTop: space.sm }}>
            <Signature text={heading.title} label={t('shell.hq.onDuty')} rankIndex={profile.rankIndex} maxWidth={w * 0.78} />
          </View>
          <View style={[s.rankLine, { marginTop: space.sm }]}>
            <Image source={rankInsignia(profile.rankIndex)} style={s.insignia} accessibilityIgnoresInvertColors />
            {/* the rank is already the signature when the player kept the default name: don't say it twice */}
            {heading.title !== profile.rank ? <T v="small" style={[{ color: color.text, flexShrink: 0 }, s.shadow]} numberOfLines={1}>{profile.rank}</T> : null}
            {next ? <View style={s.bar}><View style={[s.barFill, { width: `${Math.round(progress * 100)}%` }]} /></View> : null}
            {next ? <Hint style={[{ flex: 1, color: color.textDim }, s.shadow]} numberOfLines={2}>{t('dossier.nextRank', { n: next.needed, rank: next.name })}</Hint> : null}
          </View>
        </Animated.View>
      </View>

      <View style={s.body} onLayout={(e) => setW(Math.min(e.nativeEvent.layout.width, 520))}>
        {/* W27-A: the service numbers as one typed line on the duty roster, not a stats widget */}
        {night && tutorial ? (
          <Appear delay={80} style={{ marginBottom: space.xl }}>
            <FirstNightNote night={night} tutorialTitle={tutorial.title} daily={daily?.view} casesClosed={profile.stats.casesClosed} />
          </Appear>
        ) : profile.stats.casesClosed > 0 || profile.stars > 0 ? (
          <Appear delay={80} style={{ marginBottom: space.lg }}>
            <PaperSlip tone="carbon" edge="torn" edgeAt="top" tilt={-0.6} fastener="tape" style={{ marginHorizontal: space.xs }}>
              <View style={s.roster}>
                <Typed size={9.5} caps red>{t('shell.hq.roster')}</Typed>
                <Typed size={12.5} numberOfLines={2}>
                  {t('shell.hq.rosterLine', { closed: profile.stats.casesClosed, correct: profile.stats.correctAccusations, stars: profile.stars || '—' })}
                </Typed>
              </View>
            </PaperSlip>
          </Appear>
        ) : null}
        {keepPrompt ? <Appear delay={100} style={{ marginBottom: space.lg }}><KeepFilePrompt /></Appear> : null}
        {dailyFirst && !night ? <Appear delay={120}><HqDailyCard daily={daily} first /></Appear> : null}
        {featured ? (
          <Appear delay={dailyFirst && !night ? 220 : 120}>
            <Eyebrow style={{ marginBottom: space.sm }}>{active ? t('hq.open') : featured.session?.status === 'closed' ? t('hq.last') : t('hq.onDesk')}</Eyebrow>
            <CoverCard
              onPress={() => router.push(`/case/${featured.id}`)}
              caseId={featured.id}
              width={w}
              height={Math.round(Math.min(w * 1.1, 440))}
              eyebrow={featured.caseNumber}
              title={featured.title}
              tagline={featured.tagline}
              right={active ? <RubberStamp label={t('hq.inProgress')} tone="bright" size="sm" rotate={4} />
                : teaser ? <RubberStamp label={t('shell.premium.plusStamp')} tone="amber" size="sm" rotate={4} />
                : caseStars(featured) !== undefined ? <Stars count={caseStars(featured)!} size={16} />
                : <Typed size={11} caps style={{ color: color.textDim }}>{difficultyLabel(featured.difficulty)}</Typed>}
            >
              <Button
                label={active ? t('hq.resume') : featured.session?.status === 'closed' ? t('hq.review') : t('hq.openFile')}
                onPress={() => router.push(active || featured.session?.status === 'closed' ? caseHref(featured) : `/case/${featured.id}`)}
              />
            </CoverCard>
          </Appear>
        ) : null}

        {dailyFirst || night ? null : <Appear delay={220}><HqDailyCard daily={daily} /></Appear>}

        {/* W24-F: the Plus shelf, once a free player has closed a case (never in the first session) */}
        {showPlusShelf(profile, cases, teaser) ? <PlusShelfCard cases={cases} /> : null}

        {/* W27-A: two drawers of the filing cabinet instead of settings rows; they slide out with a paper sound */}
        <Appear delay={360} style={{ marginTop: space.xl, gap: space.sm }}>
          <View>
            <DrawerFront label={t('hq.join')} open={open === 'join'} onPress={() => toggle('join')} testID="hq-drawer-join" />
            {open === 'join' ? <Animated.View entering={FadeInUp.duration(220)} exiting={FadeOut.duration(120)}><DrawerTray><JoinRoom /></DrawerTray></Animated.View> : null}
          </View>
          <View>
            <DrawerFront label={t('hq.orders')} open={open === 'orders'} onPress={() => toggle('orders')} testID="hq-drawer-orders" />
            {open === 'orders' ? (
              <Animated.View entering={FadeInUp.duration(220)} exiting={FadeOut.duration(120)}>
                <DrawerTray>
                  <PaperSlip tone="index" style={{ gap: space.md }}>
                    <View style={{ gap: space.md }}>
                      <Order n="1" text={t('hq.order1')} />
                      <Order n="2" text={t('hq.order2')} />
                      <Order n="3" text={t('hq.order3')} />
                    </View>
                  </PaperSlip>
                </DrawerTray>
              </Animated.View>
            ) : null}
          </View>
        </Appear>

        {showQuota ? <Hint style={{ marginTop: space.xl }}>{t('hq.questionsToday', { n: profile.usage.questionsToday, max: profile.usage.dailyLimit })}</Hint> : null}
      </View>
    </Screen>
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
      // W27-A: the server's refusal is English; a wrong or closed code gets the player's language
      // W31 (RC1-15): every known refusal (Plus-only, locked, full, closed) now has a line in both languages
      const why = joinRefusal(e);
      if (why?.paywall) router.push('/premium?source=join');
      toast({ title: e instanceof ApiFailure && e.code === 'not_found' ? t('shell.hq.noRoom') : why ? t(why.key, why.vars) : e instanceof ApiFailure && e.code === 'network' ? e.message : t('hq.joinFailed'), tone: 'alert' });
    } finally {
      setBusy(false);
    }
  };
  return (
    <View style={{ paddingVertical: space.md, gap: space.sm }}>
      <Hint style={{ color: color.textDim }}>{t('shell.hq.friendsNote')}</Hint>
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

function Order({ n, text }: { n: string; text: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: space.md }}>
      <Typed red size={13}>{n.padStart(2, '0')}</Typed>
      <Typed size={13} style={{ flex: 1, lineHeight: 20 }}>{text}</Typed>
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
  bar: { height: 4, width: 44, marginLeft: 4, borderRadius: 2, backgroundColor: 'rgba(232,229,222,0.16)', overflow: 'hidden' },
  barFill: { height: 4, backgroundColor: color.amber },
  body: { marginTop: space.md },
  roster: { gap: 2 },
  shadow: { textShadowColor: 'rgba(0,0,0,0.9)', textShadowRadius: 6, textShadowOffset: { width: 0, height: 1 } },
  joinRow: { flexDirection: 'row', gap: space.sm, alignItems: 'center' },
  joinInput: {
    flex: 1, height: 48, borderWidth: 1, borderRadius: radius.sm, paddingHorizontal: space.md,
    fontFamily: font.monoMedium, fontSize: 18, letterSpacing: 4, color: material.typed, backgroundColor: material.index, borderColor: material.brassLo,
  },
});
