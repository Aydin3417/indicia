// W30-G: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../src/components/Crash';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Image, Linking, Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Profile } from '../shared/api';
import { Button, ErrorState, Eyebrow, Hint, IconButton, Screen, T, Tag, tap } from '../src/components/ui';
import { PageSkeleton } from '../src/components/Skeleton';
import { Icon } from '../src/components/Icon';
import { Scrim } from '../src/components/Scrim';
import { StampIn, useReduceMotion } from '../src/feel/juice';
import { RubberStamp, Typed } from '../src/components/paper';
import { haptic } from '../src/feel';
import { playSound } from '../src/sound';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';
import { altText, coverArt } from '../src/art';
import { DrawnCover } from '../src/art/fallback';
import { api, ApiFailure } from '../src/api/client';
import { APPLE_EULA, StoreError, store, type Plan, type StoreFailure } from '../src/purchases';
import { legalUrls } from '../src/purchases/legal';
import { buyPlan, restorePlan, watchEntitlement } from '../src/purchases/flow';
import { failureKey } from '../src/purchases/errors';
import { ctaKey, introLine, monthlyOf } from '../src/purchases/price';
import { usePurchaseT } from '../src/purchases/usePurchaseT';
import { toast } from '../src/state/toasts';
import { difficultyLabel, useHq } from '../src/state/hq';
import { freeCaseTitles, joinList } from '../src/features/ftue/ftue';
import { useLocale } from '../src/i18n';
import { PAYWALL_HERO_CASE } from '../src/theme/keyArt';
import { keepTogether, paywallHero } from '../src/state/catalog';
import { color, font, material, radius, space } from '../src/theme/tokens';
import { a11yState } from '../src/features/a11y/state';

let configuredFor: string | null = null;

/**
 * Everything the paywall *says* lives here, so a change of business model (product.md: one-time casebook unlock)
 * is a data change: which case is the hero, which benefits and in what order, which plan period gets the badge.
 * Copy keys resolve through useShellT (src/i18n/shell.ts first, then the shared dictionaries).
 */
const PAYWALL = {
  /** the cover shown as the product; the first locked Plus case in the catalogue wins over this fallback */
  heroCase: PAYWALL_HERO_CASE,
  title: 'shell.premium.title',
  titleActive: 'premium.titleActive',
  sub: 'shell.premium.sub',
  /** benefit keys: `${key}.title` / `${key}.text` */
  benefits: ['premium.b2', 'premium.b1', 'premium.b3'],
  /** the plan period that carries the "best value" badge */
  badgePeriod: 'year' as Plan['period'],
} as const;

export default function Premium() {
  const { source, case: fromCase } = useLocalSearchParams<{ source?: string; case?: string }>();
  const t = usePurchaseT();
  const locale = useLocale();
  const safe = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const cases = useHq((s) => s.cases);

  const refreshHq = useHq((s) => s.refresh);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const [busy, setBusy] = useState<'buy' | 'restore' | null>(null);
  // W29-M: the offerings could not be loaded (offline, store down): a retry instead of an empty page
  const [plansError, setPlansError] = useState<StoreFailure | null>(null);
  // W29-M: a purchase waiting for approval (Ask to Buy) or for the server's confirmation; Plus is being watched for
  const [waiting, setWaiting] = useState<'pending' | 'unconfirmed' | null>(null);
  const stopWatch = useRef<(() => void) | null>(null);
  useEffect(() => () => stopWatch.current?.(), []);
  // W27-A: the PLUS stamp that lands on the chosen coupon when the button is pressed (a new key each press)
  const [stamped, setStamped] = useState(0);
  const tracked = useRef(false);

  // opened straight from a link: load the catalogue so the hero can be the actual Plus case
  useEffect(() => { if (!useHq.getState().cases) refreshHq().catch(() => undefined); }, [refreshHq]);

  // W19-R: when the profile cannot be fetched the page used to spin forever (plans were set, the profile never was)
  const [failed, setFailed] = useState<string | null>(null);
  const load = useCallback(async () => {
    setFailed(null);
    let me: Profile | null = null;
    try {
      me = await api.me();
      setProfile(me);
      if (configuredFor !== me.userId) {
        await store.configure(me.userId);
        configuredFor = me.userId;
      }
      // W29-M: a build without store keys talking to a server that refuses test purchases sells nothing (never test
      // prices in a release build)
      if (store.kind === 'test' && !me.billing.devPurchases) setPlans([]);
      else await loadPlans();
      if (!tracked.current) {
        tracked.current = true;
        api.event('paywall_viewed', { source: source ?? 'direct', plan: me.plan });
      }
    } catch (e) {
      const msg = e instanceof ApiFailure ? e.message : t('premium.storeDown');
      setPlans([]);
      // no profile: a full-page error with a retry; a profile but no store: the page shows and the toast says why
      if (!me) setFailed(msg);
      else { setPlansError('store'); toast({ title: msg, tone: 'alert' }); }
    }
  }, [source, t]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [load]);

  async function loadPlans() {
    setPlansError(null);
    try {
      const list = await store.plans();
      setPlans(list);
      setChosen((list.find((p) => p.period === PAYWALL.badgePeriod) ?? list[0])?.id ?? null);
    } catch (e) {
      setPlans([]);
      setPlansError(e instanceof StoreError ? e.failure : 'unknown');
    }
  }

  // Plus that arrives some other way (the SDK listener after an Ask to Buy approval, a webhook seen by HQ) shows here too
  const hqProfile = useHq((s) => s.profile);
  useEffect(() => {
    if (hqProfile?.plan === 'plus' && profile && profile.plan !== 'plus') { setProfile(hqProfile); setWaiting(null); }
  }, [hqProfile]); // eslint-disable-line react-hooks/exhaustive-deps

  const unlocked = async (me: Profile, verb: string) => {
    stopWatch.current?.();
    setWaiting(null);
    setProfile(me);
    await refreshHq();
    toast({ title: t('premium.activeToast'), text: verb, tone: 'evidence' });
  };

  /** pending / unconfirmed: keep looking for Plus while the page is open (the webhook flips the server) */
  const watch = (kind: 'pending' | 'unconfirmed') => {
    setWaiting(kind);
    stopWatch.current?.();
    stopWatch.current = watchEntitlement(api, (me) => { unlocked(me, t('premium.thanks')).catch(() => undefined); });
  };

  const buy = async () => {
    const plan = plans?.find((p) => p.id === chosen);
    if (!plan || busy) return;
    setStamped((n) => n + 1);
    setBusy('buy');
    api.event('purchase_started', { plan: plan.id, store: store.kind, trial: !!plan.intro?.free });
    try {
      const r = await buyPlan({ store, api }, plan);
      if (r.kind === 'active') await unlocked(r.profile, t('premium.thanks'));
      else if (r.kind === 'cancelled') api.event('purchase_cancelled', { plan: plan.id });
      else if (r.kind === 'pending') { api.event('purchase_pending', { plan: plan.id }); watch('pending'); }
      else if (r.kind === 'unconfirmed') { if (r.profile) setProfile(r.profile); watch('unconfirmed'); }
      else {
        api.event('purchase_failed', { plan: plan.id, reason: r.failure });
        toast({ title: t(failureKey(r.failure) ?? 'purchases.fail.unknown'), tone: 'alert' });
      }
    } finally {
      setBusy(null);
    }
  };

  const restore = async () => {
    if (busy) return;
    setBusy('restore');
    try {
      const r = await restorePlan({ store, api });
      if (r.kind === 'restored') await unlocked(r.profile, t('premium.restored'));
      else if (r.kind === 'none') { setProfile(r.profile); toast({ title: t('purchases.restore.none'), tone: 'neutral' }); }
      else toast({ title: r.failure && r.failure !== 'unknown' ? t(failureKey(r.failure) ?? 'purchases.restore.failed') : r.message ?? t('purchases.restore.failed'), tone: 'alert' });
    } finally {
      setBusy(null);
    }
  };

  const storeName = t(Platform.OS === 'ios' ? 'purchases.store.ios' : Platform.OS === 'android' ? 'purchases.store.android' : 'purchases.store.other');
  // W29-M (3.1.2): public/privacy.html and public/terms.html on the legal site (src/purchases/legal.ts); while that is
  // still a placeholder, the privacy link opens the in-app copy and the terms link Apple's standard EULA
  const legal = legalUrls();
  const openPrivacy = () => { tap(); if (legal.placeholder) router.push('/privacy'); else Linking.openURL(legal.privacy).catch(() => router.push('/privacy')); };
  const openTerms = () => { tap(); Linking.openURL(legal.placeholder ? APPLE_EULA : legal.terms).catch(() => undefined); };
  const manage = async () => { tap(); const url = await store.manageUrl(); if (url) Linking.openURL(url).catch(() => undefined); };

  const close = () => (router.canGoBack() ? router.back() : router.replace('/hq'));

  if (failed && !profile) return <ErrorState message={failed} onRetry={load} />;
  if (!profile || !plans) return <PageSkeleton label={t('premium.loading')} />;
  const active = profile.plan === 'plus';
  const testMode = store.kind === 'test';
  const chosenPlan = plans.find((p) => p.id === chosen);
  const lapsedOpen = (cases ?? []).some((c) => c.tier === 'plus' && !c.locked && c.session?.status === 'active');

  // the product is the hero: the case the player tapped, else the newest Plus case with a cover (W15-U: it used to
  // be the oldest), else the fallback. W20-A: the case the player tapped wins even before its poster exists (it is
  // shown with its drawn cover, the same one they just saw); browsing the shelf still leads with a painted poster.
  const tapped = fromCase && cases?.some((c) => c.id === fromCase) ? fromCase : undefined;
  const heroId = tapped ?? paywallHero(cases, (id) => !!coverArt(id), fromCase, PAYWALL.heroCase);
  const heroCase = cases?.find((c) => c.id === heroId);
  const boughtFor = fromCase ? cases?.find((c) => c.id === fromCase) : undefined;
  // every Plus case by name, newest first, so the paywall sells the shelf and not one cover
  const plusTitles = (cases ?? []).filter((c) => c.tier === 'plus').map((c) => keepTogether(c.title)).reverse();
  // W24-F (PLAYTEST_V12 #7): sell the stories, not a list of titles — every Plus case with its cover, length and its
  // own catalogue hook line (spoiler-free by design: the same line the case list shows)
  const plusCases = (cases ?? []).filter((c) => c.tier === 'plus').reverse();
  // what stays free is read from the catalogue (the copy used to name two free cases when there were three)
  const freeTitles = freeCaseTitles(cases);
  const hero = coverArt(heroId);
  const colW = Math.min(width, 760);
  // short screens (360×640) keep the plans and the button above the fold
  const heroH = Math.round(Math.min(colW * 0.62, height < 700 ? 190 : 270));

  return (
    <Screen texture="desk" noInset padded={false}>
      <View style={{ height: safe.top + heroH, overflow: 'hidden' }}>
        {hero ? (
          // a cover's top 30 % is empty title space: frame the poster's subject (≈ 62 % down) in the banner instead
          <Image source={hero.src} style={{ position: 'absolute', left: 0, width: colW, height: colW * (hero.h / hero.w), top: Math.min(0, safe.top + heroH * 0.55 - colW * (hero.h / hero.w) * 0.62) }} resizeMode="cover"
            accessibilityLabel={altText(hero.alt, locale)} />
        ) : heroId ? (
          <DrawnCover caseId={heroId} caseNumber={heroCase?.caseNumber} width={colW} height={safe.top + heroH} clearTop={0.18} clearBottom={0.02} style={{ position: 'absolute', left: 0, top: 0 }} />
        ) : null}
        <Scrim stops={[[0, 0.55], [0.45, 0.1], [0.7, 0.45], [1, 1]]} />
        <View style={[s.heroTop, { paddingTop: safe.top + space.xs }]}>
          <Eyebrow tint={color.amber}>{heroCase?.title ?? t('premium.eyebrow')}</Eyebrow>
          <IconButton icon="close" label={t('shell.premium.close')} onPress={close} tint={color.text} />
        </View>
        <StampIn label={t('shell.premium.plusStamp')} tint={color.amber} rotate={-6} size="md" style={s.stamp} delay={250} />
      </View>

      <View style={s.body}>
        <T v="title" style={{ fontSize: 26, lineHeight: 31 }}>{active ? t(PAYWALL.titleActive) : t(PAYWALL.title)}</T>
        {active && profile.plusUntil ? (
          <T v="bodyDim" style={{ marginTop: space.xs }}>
            {t('premium.activeUntil', { date: new Date(profile.plusUntil).toLocaleDateString(locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-GB') })}
          </T>
        ) : (
          <T v="bodyDim" style={{ marginTop: space.xs }}>{source === 'quota' ? t('premium.quota') : t(PAYWALL.sub)}</T>
        )}
        {plusTitles.length > 1 ? (
          <Hint style={{ marginTop: space.xs }}>{t('w15.premium.cases', { n: plusTitles.length, list: plusTitles.join(' · ') })}</Hint>
        ) : null}

        {/* W29-M: a Plus that ended while cases were open: those files stay open (server: fair lapse rule) */}
        {!active && lapsedOpen ? <Hint style={{ marginTop: space.sm }}>{t('purchases.lapsed')}</Hint> : null}

        {!active ? (
          <>
            {plansError ? (
              <View style={{ marginTop: space.md }} testID="paywall-plans-failed">
                <T v="bodyDim">{t('purchases.plans.failed')} {t(failureKey(plansError) ?? 'purchases.fail.unknown')}</T>
                <Button label={t('purchases.plans.retry')} kind="secondary" compact style={{ marginTop: space.sm, alignSelf: 'flex-start' }} onPress={() => { tap(); loadPlans(); }} />
              </View>
            ) : plans.length === 0 ? <T v="bodyDim" style={{ marginTop: space.md }}>{t('premium.unavailable')}</T> : null}
            {/* W27-A: the plans are two printed subscription coupons; the chosen one is torn a little forward */}
            <View style={{ gap: space.md, marginTop: space.lg }} accessibilityRole="radiogroup">
              {plans.map((p) => {
                const on = chosen === p.id;
                const month = monthlyOf(p);
                return (
                  <Coupon
                    key={p.id}
                    on={on}
                    onPress={() => { tap(); playSound('page'); setChosen(p.id); }}
                    title={/^(annual|yearly|monthly)$/i.test(p.title.trim()) ? t(`premium.plan.${p.period}`) : p.title}
                    price={p.price}
                    per={t('premium.per', { period: t(`premium.period.${p.period}`) })}
                    month={month ? t('shell.premium.perMonth', { price: month }) : undefined}
                    badge={p.period === PAYWALL.badgePeriod && plans.length > 1 ? t('premium.bestValue') : undefined}
                    head={t('shell.premium.coupon')}
                    stamp={on && stamped ? { key: stamped, label: t('shell.premium.plusStamp') } : undefined}
                    offer={introLine(p, t) ?? undefined}
                  />
                );
              })}
            </View>
            <Button label={t(ctaKey(chosenPlan))} style={{ marginTop: space.md }} onPress={buy} busy={busy === 'buy'} disabled={!chosen || busy !== null || waiting === 'pending'} testID="paywall-buy" />
            {waiting ? <Hint style={{ marginTop: space.sm }}>{t(waiting === 'pending' ? 'purchases.fail.pending' : 'purchases.unconfirmed')}</Hint> : null}
          </>
        ) : null}
        {/* V9: bought from a case's page → the way into that case, not just "Back" */}
        {active && boughtFor && !boughtFor.locked ? (
          <Button label={t('premium.openCase', { title: boughtFor.title })} onPress={() => (router.canGoBack() ? router.back() : router.replace(`/case/${fromCase}`))} style={{ marginTop: space.md }} />
        ) : null}

        {active ? (
          <View style={{ marginTop: space.md }}>
            <Button label={t('purchases.manage')} kind="secondary" icon="link" onPress={manage} testID="paywall-manage" />
            <T v="small" style={{ marginTop: space.xs }}>{t('purchases.manageNote', { store: storeName })}</T>
          </View>
        ) : null}

        {/* W29-M (App Store 3.1.2, Play): restore, the auto-renew terms, and working links to the terms and the privacy
            policy are always on the page, never behind a toggle */}
        {/* W31 (RC1-11): restore on its own line; three links in one wrapping row left a dot hanging at a line end in TR */}
        <View style={s.links}>
          <Pressable onPress={restore} disabled={busy !== null} style={s.link} accessibilityRole="button" testID="paywall-restore">
            <Text style={s.linkText}>{busy === 'restore' ? '…' : t('premium.restore')}</Text>
          </Pressable>
        </View>
        <View style={[s.links, { marginTop: 0 }]}>
          <Pressable onPress={openTerms} style={s.link} accessibilityRole="link" testID="paywall-terms">
            <Text style={s.linkText}>{t('purchases.link.terms')}</Text>
          </Pressable>
          <View style={s.linkDot} />
          <Pressable onPress={openPrivacy} style={s.link} accessibilityRole="link" testID="paywall-privacy">
            <Text style={s.linkText}>{t('purchases.link.privacy')}</Text>
          </Pressable>
        </View>
        {!active && plans.length ? (
          <Hint style={{ textAlign: 'center' }}>
            {t('purchases.legal', {
              store: storeName,
              plans: plans.map((p) => t('purchases.legal.plan', { title: t(`premium.plan.${p.period}`), price: p.price, period: t(`premium.period.${p.period}`) })).join('; '),
            })}
          </Hint>
        ) : null}

        {plusCases.length ? (
          <View style={{ marginTop: space.xl }} testID="paywall-shelf">
            <T v="heading">{t('w24f.premium.shelf')}</T>
            <View style={{ marginTop: space.md, gap: space.md }}>
              {plusCases.map((c) => {
                const art = coverArt(c.id);
                return (
                  <View key={c.id} style={s.shelfRow}>
                    <View style={s.shelfThumb}>
                      {art ? <Image source={art.src} style={{ width: 52, height: 70 }} resizeMode="cover" accessibilityIgnoresInvertColors />
                        : <DrawnCover caseId={c.id} caseNumber={c.caseNumber} width={52} height={70} clearTop={0.02} clearBottom={0.02} />}
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <T v="heading" style={{ fontFamily: font.serif, fontSize: 18, lineHeight: 23 }}>{c.title}</T>
                      <Text style={s.shelfMeta}>
                        {[c.category, difficultyLabel(c.difficulty), t('w24f.premium.minutes', { from: c.durationMinutes[0], to: c.durationMinutes[1] }).replace(/ /g, '\u00a0')].filter(Boolean).join(' · ')}
                      </Text>
                      <T v="bodyDim" style={{ marginTop: 4, fontSize: 13.5, lineHeight: 19 }}>{c.tagline}</T>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}

        <T v="heading" style={{ marginTop: space.xl }}>{t('shell.premium.included')}</T>
        <View style={{ marginTop: space.md, gap: space.lg }}>
          {PAYWALL.benefits.map((b) => (
            <View key={b} style={s.benefit}>
              <Icon name="check" size={18} tint={color.amber} />
              <View style={{ flex: 1 }}>
                <T v="heading">{t(`${b}.title`)}</T>
                <T v="bodyDim" style={{ marginTop: 2 }}>
                  {b === 'premium.b2' && freeTitles.length ? t('w24f.premium.freeStay', { list: joinList(freeTitles, locale) }) : t(`${b}.text`)}
                </T>
              </View>
            </View>
          ))}
        </View>

        {testMode ? (
          <View style={s.testBox}>
            <Eyebrow tint={color.amber}>{t('premium.dev.title')}</Eyebrow>
            <T v="small" style={{ marginTop: 4 }}>
              {t('premium.dev.text')} {profile.billing.devPurchases ? t('premium.dev.accepted') : t('premium.dev.refused')}
            </T>
          </View>
        ) : null}
        <Button label={active ? t('premium.back') : t('premium.notNow')} kind="ghost" onPress={close} style={{ marginTop: space.lg }} />
      </View>
    </Screen>
  );
}

/**
 * W27-A: a subscription coupon: a printed card with a dashed cut line, a stub with the tick box, the price typed in.
 * The chosen coupon is pulled forward (a slight turn and lift, 180 ms; reduce motion: no movement) and takes the PLUS
 * stamp when the subscribe button is pressed.
 */
function Coupon({ on, onPress, title, price, per, month, badge, head, stamp, offer }: {
  on: boolean; onPress: () => void; title: string; price: string; per: string; month?: string; badge?: string; head: string;
  stamp?: { key: number; label: string };
  /** W29-M: an intro offer line ("1 week free, then $44.99 a year") */
  offer?: string;
}) {
  const reduce = useReduceMotion();
  const k = useSharedValue(on ? 1 : 0);
  useEffect(() => { k.value = reduce ? (on ? 1 : 0) : withTiming(on ? 1 : 0, { duration: 180, easing: Easing.out(Easing.cubic) }); }, [on, reduce, k]);
  const st = useAnimatedStyle(() => ({
    transform: [{ rotate: `${-1.4 * k.value}deg` }, { translateY: -3 * k.value }, { scale: 1 + 0.012 * k.value }],
    shadowOpacity: 0.25 + 0.3 * k.value,
  }));
  return (
    <Pressable onPress={onPress} accessibilityRole="radio" {...a11yState({ checked: on })} accessibilityLabel={`${title}, ${price} ${per}${offer ? `. ${offer}` : ''}`}>
      <Animated.View style={[s.coupon, !on && s.couponOff, st]}>
        <View style={s.couponFrame}>
          <View style={s.stub}>
            <View style={[s.box, on && s.boxOn]}>{on ? <Icon name="check" size={13} tint={color.paper} weight={2.6} /> : null}</View>
          </View>
          <Svg width={2} height="100%" style={s.cut} pointerEvents="none">
            <Line x1={1} y1={0} x2={1} y2={400} stroke={material.typed} strokeWidth={1.2} strokeDasharray="3 4" opacity={0.45} />
          </Svg>
          <View style={{ flex: 1, minWidth: 0, paddingVertical: space.md, paddingLeft: space.md, paddingRight: space.sm }}>
            <Typed size={9} caps dim numberOfLines={1}>{head}</Typed>
            <Typed size={13} caps style={{ marginTop: 3 }} numberOfLines={1}>{title}</Typed>
            <Text style={s.couponPrice}>{price}<Text style={s.couponPer}> {per}</Text></Text>
            {month ? <Typed size={11} dim>{month}</Typed> : null}
            {offer ? <Typed size={11} red style={{ marginTop: 2 }}>{offer}</Typed> : null}
          </View>
        </View>
        {badge ? <RubberStamp label={badge} tone="red" size="sm" rotate={8} style={s.badge} /> : null}
        {stamp ? <StampIn key={stamp.key} label={stamp.label} tint={color.stamp} rotate={-12} size="lg" onDone={() => { haptic('land'); playSound('stamp'); }} style={s.couponStamp} /> : null}
      </Animated.View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  coupon: {
    backgroundColor: material.index, borderRadius: 3, padding: 5,
    shadowColor: '#000', shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, elevation: 4,
  },
  couponOff: { backgroundColor: material.carbon },
  couponFrame: { flexDirection: 'row', borderWidth: 1, borderStyle: 'dashed', borderColor: 'rgba(43,39,34,0.45)', borderRadius: 2, minHeight: 78 },
  stub: { width: 48, alignItems: 'center', justifyContent: 'center' },
  // W29-M: out of the layout flow (on the web a 100 %-tall SVG in a row stretched every coupon to ~150 px of air)
  cut: { position: 'absolute', left: 48, top: 0, bottom: 0 },
  box: { width: 20, height: 20, borderWidth: 1.5, borderColor: material.typed, borderRadius: 2, alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: color.stamp, borderColor: color.stamp },
  couponPrice: { fontFamily: font.serifBold, fontSize: 24, lineHeight: 29, color: color.ink, marginTop: 2 },
  couponPer: { fontFamily: font.mono, fontSize: 12, color: color.inkDim },
  badge: { position: 'absolute', right: 12, top: 10 },
  couponStamp: { position: 'absolute', right: 26, top: 22 },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingLeft: space.lg, paddingRight: space.xs },
  stamp: { position: 'absolute', right: space.lg, bottom: space.lg },
  body: { paddingHorizontal: space.lg, marginTop: -space.sm },
  benefit: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  plan: { flexDirection: 'row', alignItems: 'center', gap: space.md, borderWidth: 1, borderColor: color.border, borderRadius: radius.md, paddingHorizontal: space.lg, paddingVertical: space.md, minHeight: 60, backgroundColor: color.surface },
  planOn: { borderColor: color.amber, backgroundColor: '#22201B', shadowColor: color.amber, shadowOpacity: 0.22, shadowRadius: 12, shadowOffset: { width: 0, height: 0 }, elevation: 3 },
  // W26-L: the chosen plan glows faintly in the lamp's colour; a pressed plan gives under the finger
  planPressed: { transform: [{ scale: 0.985 }], backgroundColor: color.elevated },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: color.textFaint, alignItems: 'center', justifyContent: 'center' },
  radioOn: { borderColor: color.amber, backgroundColor: color.amber },
  price: { fontFamily: font.serif, fontSize: 20, color: color.text },
  per: { fontFamily: font.sans, fontSize: 12, color: color.textDim },
  links: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', marginTop: space.xs },
  link: { minHeight: 44, paddingHorizontal: space.md, justifyContent: 'center' },
  linkText: { fontFamily: font.sans, fontSize: 13, color: color.textDim, textDecorationLine: 'underline' },
  linkDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: color.textDecor },
  shelfRow: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  shelfThumb: { width: 52, height: 70, borderRadius: 2, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge, backgroundColor: '#0D0E0F' },
  shelfMeta: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 0.8, color: color.amber, textTransform: 'uppercase', marginTop: 2 },
  testBox: { marginTop: space.xl, borderWidth: 1, borderColor: color.amber, borderStyle: 'dashed', borderRadius: radius.md, padding: space.md },
});
