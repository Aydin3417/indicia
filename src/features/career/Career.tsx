// W22-M: the detective's career on screen. The dossier as a trophy case (service record, commendations, case files
// with what is left to earn, ranks and their privileges) and the verdict's medal moment.
//
// Everything shown comes from Profile.career (server-derived); the only device state is the chosen pen ink.
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import type { Career, CaseRecordView, CommendationView, Profile, StarKey } from '../../../shared/api';
import { Button, Card, Eyebrow, Hint, Section, T, tap } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { Stars } from '../../components/Stars';
import { ArtBox } from '../../art/components';
import { coverArt } from '../../art';
import { DrawnCover } from '../../art/fallback';
import { MEDAL_ART, rankInsignia } from '../../theme/keyArt';
import { Appear, InkStamp, Thump, useReduceMotion } from '../../feel/juice';
import { haptic } from '../../feel';
import { playSound } from '../../sound';
import { api, ApiFailure, v2 } from '../../api/client';
import { applyAssistDefault } from '../../state/assist';
import { toast } from '../../state/toasts';
import { fmtMinutes, useLocale, useT, type Translate } from '../../i18n';
import { color, font, radius, space } from '../../theme/tokens';
import { INK_ORDER, INKS, RANK_PERKS, closingNote, earnedBy, hasPerk, inkUnlocked, missingStars, offerDetective, perkFor, trophyOrder, type InkId } from './perks';
import { chooseInk, useInk } from './ink';

const dateOf = (ms: number, locale: string) => new Date(ms).toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-GB');

// ───────────────────────────────────────────────────────────── service record

export function ServiceTotals({ career }: { career: Career }) {
  const t = useT();
  const k = career.totals;
  const cells: [string, string][] = [
    [t('career.total.closed'), String(k.casesClosed)],
    [t('career.total.confessions'), String(k.confessions)],
    [t('career.total.lies'), String(k.liesCaught)],
    [t('career.total.deductions'), String(k.deductionsConfirmed)],
    [t('career.total.cold'), String(k.coldBestStreak)],
    [t('career.total.medals'), `${k.commendations}/${k.commendationsTotal}`],
  ];
  return (
    <View style={s.ledger} testID="career-totals">
      {cells.map(([label, v]) => (
        <View key={label} style={s.cell}>
          <T v="title" style={{ fontSize: 26, lineHeight: 30 }}>{v}</T>
          {/* W26-L: a narrower track, so a long word ("COMMENDATIONS") wraps between words, never inside one */}
          <Eyebrow style={s.cellLabel} numberOfLines={2}>{label}</Eyebrow>
        </View>
      ))}
    </View>
  );
}

// ───────────────────────────────────────────────────────────── commendations

/** One medal: brass when awarded, an empty ring while open, a wax seal while secret. */
export function Medal({ c, size = 52 }: { c: CommendationView; size?: number }) {
  if (c.earned) return <Image source={MEDAL_ART} style={{ width: size, height: size }} accessibilityIgnoresInvertColors />;
  if (c.sealed) {
    return (
      <View style={[s.seal, { width: size * 0.78, height: size * 0.78, borderRadius: size }]}>
        <Text style={[s.sealMark, { fontSize: size * 0.34 }]}>?</Text>
      </View>
    );
  }
  const p = c.progress ? c.progress.n / Math.max(1, c.progress.of) : 0;
  return (
    <View style={[s.ring, { width: size * 0.78, height: size * 0.78, borderRadius: size }]}>
      {p > 0 ? <View style={[s.ringFill, { height: `${Math.round(p * 100)}%` }]} /> : null}
      <Icon name="lock" size={size * 0.28} tint={color.textDecor} />
    </View>
  );
}

export function Commendations({ career }: { career: Career }) {
  const t = useT();
  const locale = useLocale();
  const list = trophyOrder(career.commendations);
  const [open, setOpen] = useState<string | null>(list.find((c) => c.earned)?.id ?? null);
  const sel = list.find((c) => c.id === open);
  return (
    <Section title={t('career.medals')} right={<Hint>{t('career.medals.count', { n: career.totals.commendations, max: career.totals.commendationsTotal })}</Hint>}>
      {sel ? (
        <View style={s.medalDetail} testID="career-medal-detail">
          <Medal c={sel} size={60} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <T v="heading" style={!sel.earned ? { color: color.textDim } : undefined}>{sel.name}</T>
            <T v="small" style={{ marginTop: 2 }}>{sel.desc}</T>
            <T v="mono" style={s.medalMeta}>
              {sel.earned && sel.at ? t('career.medal.earned', { date: dateOf(sel.at, locale) })
                : sel.sealed ? t('career.medal.sealed')
                : sel.progress ? t('career.medal.progress', { n: sel.progress.n, of: sel.progress.of })
                : t('career.medal.locked')}
            </T>
          </View>
        </View>
      ) : null}
      <View style={s.grid}>
        {list.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => { tap(); setOpen(c.id); }}
            style={({ pressed }) => [s.tile, open === c.id && s.tileOn, pressed && { opacity: 0.7 }]}
            accessibilityRole="button"
            accessibilityLabel={`${c.name}. ${c.earned ? '' : t('career.medal.locked')}`}
            accessibilityState={{ selected: open === c.id }}
          >
            <Medal c={c} size={44} />
            <Text style={[s.tileName, !c.earned && { color: color.textFaint }]} numberOfLines={2}>{c.name}</Text>
          </Pressable>
        ))}
      </View>
    </Section>
  );
}

// ───────────────────────────────────────────────────────────── case files + replay pull

function noteLine(t: Translate, r: CaseRecordView): string {
  const n = closingNote(r);
  const parts: string[] = [];
  if (n.outcome) parts.push(t(`career.note.${n.outcome}`));
  if (n.day !== undefined) parts.push(t('career.note.day', { n: n.day, of: r.days }));
  if (n.lies) parts.push(t('career.note.lies', { n: n.lies }));
  if (r.detective) parts.push(t('career.note.detective'));
  return parts.join(' · ');
}

const starName = (t: Translate, k: StarKey) => t(`career.star.${k}`);

/** What is left to earn on a closed case, how to earn it, and the way back in. */
export function ReplayPull({ record, compact, detectiveOnly }: { record: CaseRecordView; compact?: boolean; detectiveOnly?: boolean }) {
  const t = useT();
  const [busy, setBusy] = useState<'plain' | 'detective' | null>(null);
  const missing = missingStars(record);
  const left = 3 - record.bestStars;
  const reopen = async (detective: boolean) => {
    if (busy) return;
    setBusy(detective ? 'detective' : 'plain');
    try {
      const { sessionId } = await api.start(record.caseId, true);
      if (detective) await v2.assist(sessionId, 'detective');
      else await applyAssistDefault(sessionId);
      router.push(`/desk/${sessionId}`);
    } catch (e) {
      toast({ title: e instanceof ApiFailure ? e.message : t('career.reopenFailed'), tone: 'alert' });
    } finally {
      setBusy(null);
    }
  };
  const how = (k: StarKey) => (k === 'truth' ? t('career.how.truth')
    : k === 'proof' ? t('career.how.proof', { first: record.needs.firstTry, rounds: record.needs.rounds, d: record.needs.deductions, dt: record.needs.deductionsTotal })
    : record.needs.clockBy ? t('career.how.clockBy', { day: record.needs.clockBy.day, time: record.needs.clockBy.time })
      : t('career.how.clock', { time: fmtMinutes(t, record.needs.clockMinutes) }));
  return (
    <View style={{ marginTop: space.md, gap: space.sm }} testID={`replay-${record.caseId}`}>
      {left <= 0 ? <T v="small" style={{ color: color.greenBright }}>{t('career.left.none')}</T> : (
        <>
          <T v="heading" style={{ color: color.amber }}>
            {missing.length
              ? t(left === 1 ? 'career.left.one' : 'career.left.many', { n: left, stars: missing.map((k) => starName(t, k)).join(', ') })
              : t('career.left.unknown', { n: left })}
          </T>
          {!compact ? missing.map((k) => (
            <View key={k} style={s.howRow}>
              <Icon name="star" size={13} tint={color.amber} />
              <T v="small" style={{ flex: 1 }}>{how(k)}</T>
            </View>
          )) : null}
        </>
      )}
      <View style={s.actions}>
        {record.openSessionId ? (detectiveOnly ? null : (
          <Button label={t('career.resume')} kind="secondary" compact onPress={() => router.push(`/desk/${record.openSessionId}`)} />
        )) : (
          <>
            {left > 0 && !detectiveOnly ? <Button label={t('career.reopen')} kind="secondary" compact busy={busy === 'plain'} onPress={() => reopen(false)} /> : null}
            {offerDetective(record) ? (
              <Button label={t('career.reopenDetective')} kind={left > 0 && !detectiveOnly ? 'ghost' : 'secondary'} compact busy={busy === 'detective'} onPress={() => reopen(true)} testID={`reopen-detective-${record.caseId}`} />
            ) : null}
          </>
        )}
      </View>
      {offerDetective(record) && !compact ? <Hint>{t('career.reopenDetective.sub')}</Hint> : null}
    </View>
  );
}

export function CaseFiles({ career, rankIndex, caseNumbers }: { career: Career; rankIndex: number; caseNumbers?: Record<string, string> }) {
  const t = useT();
  const stamp = hasPerk(rankIndex, 'stamp');
  return (
    <Section title={t('career.files')}>
      {career.cases.length === 0 ? <T v="bodyDim">{t('career.files.empty')}</T> : null}
      <View style={{ gap: space.md }}>
        {career.cases.map((r) => (
          <Card key={r.caseId}>
            <Pressable onPress={() => router.push(`/desk/${r.sessionId}/finale`)} accessibilityRole="button" accessibilityLabel={`${r.title}, ${t('career.verdictLink')}`} style={s.fileHead}>
              {coverArt(r.caseId) ? <ArtBox art={coverArt(r.caseId)} width={40} height={54} style={s.thumb} />
                : <DrawnCover caseId={r.caseId} caseNumber={caseNumbers?.[r.caseId]} width={40} height={54} clearTop={0.02} clearBottom={0.02} style={s.thumb} />}
              <View style={{ flex: 1, minWidth: 0 }}>
                <T v="heading" numberOfLines={1}>{r.title}</T>
                <T v="small" style={{ marginTop: 2 }} numberOfLines={2}>{noteLine(t, r)}</T>
                <T v="small" style={{ marginTop: 2, color: color.textFaint }}>{t('career.files.closedTimes', { n: r.closed })}</T>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 10 }}>
                <Stars count={r.bestStars} />
                {/* the CID case stamp (a rank perk) */}
                {stamp ? <InkStamp label={t('career.files.stamp')} tint={color.burgundyBright} size={9} rotate={-7} delay={0} /> : null}
              </View>
            </Pressable>
            <ReplayPull record={r} />
          </Card>
        ))}
      </View>
    </Section>
  );
}

// ───────────────────────────────────────────────────────────── ranks and privileges

/** The detective's name, written with the pen their rank allows. */
export function InkName({ name, rankIndex, style }: { name: string; rankIndex: number; style?: object }) {
  const ink = useInk(rankIndex);
  return <T v="display" style={[style, { color: ink.color }]}>{name}</T>;
}

export function RankLadder({ career, rankIndex }: { career: Career; rankIndex: number }) {
  const t = useT();
  const ink = useInk(rankIndex);
  return (
    <Section title={t('career.ranks')}>
      <View style={{ gap: 2 }}>
        {career.ranks.map((r, i) => {
          const perk = RANK_PERKS[i];
          const have = i <= rankIndex;
          return (
            <View key={i} style={[s.rankRow, i === rankIndex && s.rankRowOn]} testID={`rank-row-${i}`}>
              <Image source={rankInsignia(i)} style={[s.rankPic, !have && { opacity: 0.35 }]} accessibilityIgnoresInvertColors />
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.sm }}>
                  <T v="heading" style={!have ? { color: color.textFaint } : undefined} numberOfLines={1}>{r.name}</T>
                  <T v="mono" style={{ color: color.textFaint, fontSize: 11 }}>{t('career.rank.stars', { n: r.stars })}</T>
                </View>
                <T v="small" style={[{ marginTop: 1 }, !have && { color: color.textFaint }]}>{t(`career.perk.${perk}`)} — {t(`career.perk.${perk}.desc`)}</T>
              </View>
              {have ? <Icon name="check" size={16} tint={i === rankIndex ? color.amber : color.greenBright} /> : <Icon name="lock" size={14} tint={color.textDecor} />}
            </View>
          );
        })}
      </View>
      <Eyebrow style={{ marginTop: space.lg }}>{t('career.ink')}</Eyebrow>
      <View style={s.inks}>
        {INK_ORDER.map((id: InkId) => {
          const ok = inkUnlocked(rankIndex, id);
          const on = ink.id === id;
          return (
            <Pressable
              key={id}
              disabled={!ok}
              onPress={() => { tap(); chooseInk(id); }}
              style={[s.ink, on && { borderColor: INKS[id].color }]}
              accessibilityRole="button"
              accessibilityState={{ selected: on, disabled: !ok }}
              accessibilityLabel={ok ? t(`career.ink.${id}`) : t('career.ink.locked', { rank: career.ranks[INKS[id].rank]?.name ?? '' })}
              testID={`ink-${id}`}
            >
              <View style={[s.inkDot, { backgroundColor: ok ? INKS[id].color : color.border }]} />
              <Text style={[s.inkLabel, !ok && { color: color.textFaint }]} numberOfLines={1}>{ok ? t(`career.ink.${id}`) : career.ranks[INKS[id].rank]?.name ?? ''}</Text>
            </Pressable>
          );
        })}
      </View>
    </Section>
  );
}

/** The rank insignia, in a gold laurel ring once the top rank's perk is unlocked. */
export function Insignia({ rankIndex, size = 88, label }: { rankIndex: number; size?: number; label?: string }) {
  const laurel = hasPerk(rankIndex, 'laurel');
  return (
    <View style={laurel ? [s.laurel, { borderRadius: 12 }] : undefined}>
      <Image source={rankInsignia(rankIndex)} style={{ width: size, height: size, borderRadius: 8 }} accessibilityLabel={label} />
    </View>
  );
}

/** HQ's heading: the name in the rank's ink, on the brass plate from Senior Detective up. */
export function DeskTitle({ text, rankIndex, style }: { text: string; rankIndex: number; style?: object }) {
  const ink = useInk(rankIndex);
  return (
    <NamePlate rankIndex={rankIndex}>
      <T v="title" style={[style, { color: ink.color }]} numberOfLines={1}>{text}</T>
    </NamePlate>
  );
}

/** HQ: the brass nameplate under the name (Senior Detective and up). Renders its child bare below that rank. */
export function NamePlate({ rankIndex, children }: { rankIndex: number; children: React.ReactNode }) {
  if (!hasPerk(rankIndex, 'plate')) return <>{children}</>;
  return <View style={s.plate} testID="hq-nameplate">{children}</View>;
}

// ───────────────────────────────────────────────────────────── verdict: the medal moment

/**
 * The commendations this investigation earned, pinned one after another: the medal presses in like a seal, a brass
 * AWARDED stamp lands beside it with the rank roll and a weighted tap. Reads the profile the verdict already refreshes
 * (useHq), so it appears as soon as the server has counted the case. Nothing when nothing was earned.
 */
export function VerdictMedals({ sessionId, profile, delay = 0 }: { sessionId: string; profile: Profile | null; delay?: number }) {
  const t = useT();
  const list = earnedBy(profile?.career?.commendations, sessionId);
  if (!list.length) return null;
  const STEP = 520;
  const SHOWN = 6;
  return (
    <Appear delay={delay} style={s.verdictBox}>
      <View testID="verdict-medals">
        <Eyebrow tint={color.amber}>{t('career.verdict.eyebrow')}</Eyebrow>
        <T v="small" style={{ marginTop: 2, marginBottom: space.sm }}>{list.length === 1 ? t('career.verdict.one') : t('career.verdict.many', { n: list.length })}</T>
        {list.slice(0, SHOWN).map((c, i) => <MedalPin key={c.id} c={c} delay={delay + 200 + i * STEP} first={i === 0} />)}
        {/* W23: "the Chief signed 8" with six on screen read as two missing; say where the rest are */}
        {list.length > SHOWN ? (
          <Pressable onPress={() => router.push('/hq/dossier')} accessibilityRole="link" hitSlop={6} style={{ marginTop: space.sm }}>
            <Appear delay={delay + 200 + SHOWN * STEP}>
              <T v="small" style={{ color: color.amber }}>{t('career.verdict.more', { n: list.length - SHOWN })}</T>
            </Appear>
          </Pressable>
        ) : null}
      </View>
    </Appear>
  );
}

function MedalPin({ c, delay, first }: { c: CommendationView; delay: number; first: boolean }) {
  const t = useT();
  const reduce = useReduceMotion();
  const k = useSharedValue(0);
  useEffect(() => {
    k.value = withDelay(delay, reduce ? withTiming(1, { duration: 180 })
      : withSequence(withTiming(1.08, { duration: 220, easing: Easing.in(Easing.quad) }), withSpring(1, { damping: 9, stiffness: 240 })));
  }, [delay, reduce, k]);
  const st = useAnimatedStyle(() => (reduce ? { opacity: Math.min(1, k.value) }
    : { opacity: Math.min(1, k.value * 1.5), transform: [{ scale: 1 + (1 - Math.min(1, k.value)) * 0.6 }, { rotate: `${(1 - Math.min(1, k.value)) * -18}deg` }] }));
  return (
    <Thump delay={delay + 220} style={s.pin}>
      <Animated.View style={st}><Image source={MEDAL_ART} style={{ width: 54, height: 54 }} accessibilityIgnoresInvertColors /></Animated.View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={s.pinName}>{c.name}</Text>
        <Text style={s.pinDesc}>{c.desc}</Text>
      </View>
      <InkStamp
        label={t('career.verdict.stamp')} tint={color.amber} size={10} rotate={-8} delay={delay + 260}
        onLanded={() => { haptic(first ? 'heavy' : 'land'); if (first) playSound('rank'); }}
      />
    </Thump>
  );
}

/** Under the PROMOTED stamp: what the new rank put on the desk. */
export function PerkUnlocked({ rankIndex, delay = 0 }: { rankIndex: number; delay?: number }) {
  const t = useT();
  const perk = perkFor(rankIndex);
  if (!perk) return null;
  return (
    <Appear delay={delay}>
      <Text style={s.perkLine} testID="verdict-perk">{t('career.verdict.perk', { perk: t(`career.perk.${perk}`) })}</Text>
    </Appear>
  );
}

const s = StyleSheet.create({
  ledger: {
    flexDirection: 'row', flexWrap: 'wrap', rowGap: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: color.border, paddingVertical: space.lg,
  },
  cell: { width: '33.33%', paddingRight: space.xs },
  cellLabel: { marginTop: 4, fontSize: 10, lineHeight: 14, letterSpacing: 0.9 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.md, marginHorizontal: -4 },
  tile: { width: '25%', alignItems: 'center', paddingVertical: space.sm, paddingHorizontal: 4, borderRadius: radius.md, minHeight: 96 },
  tileOn: { backgroundColor: color.surface },
  tileName: { fontFamily: font.sans, fontSize: 11, lineHeight: 14, color: color.text, textAlign: 'center', marginTop: 4 },
  medalDetail: { flexDirection: 'row', gap: space.md, alignItems: 'center', backgroundColor: color.surface, borderRadius: radius.md, padding: space.md, borderWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  medalMeta: { marginTop: 6, fontSize: 11, color: color.amber },
  ring: { alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderStyle: 'dashed', borderColor: color.border, overflow: 'hidden', marginVertical: 5 },
  ringFill: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(184,154,98,0.18)' },
  seal: { alignItems: 'center', justifyContent: 'center', backgroundColor: color.burgundyDeep, borderWidth: 1.5, borderColor: color.burgundy, marginVertical: 5 },
  sealMark: { fontFamily: font.serifBold, color: color.burgundyBright },
  fileHead: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  thumb: { borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
  howRow: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.xs },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm, paddingHorizontal: space.sm, borderRadius: radius.md },
  rankRowOn: { backgroundColor: color.surface, borderWidth: StyleSheet.hairlineWidth, borderColor: color.amber },
  rankPic: { width: 34, height: 34, borderRadius: 4 },
  inks: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.sm },
  ink: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: 1, borderColor: color.border, borderRadius: radius.md, paddingHorizontal: space.md, minHeight: 40 },
  inkDot: { width: 12, height: 12, borderRadius: 6 },
  inkLabel: { fontFamily: font.sans, fontSize: 13, color: color.text, maxWidth: 120 },
  laurel: { padding: 3, borderWidth: 2, borderColor: color.amber, backgroundColor: 'rgba(184,154,98,0.12)' },
  plate: {
    alignSelf: 'flex-start', paddingHorizontal: space.md, paddingVertical: 2, borderRadius: 3, borderWidth: 1,
    borderColor: 'rgba(201,170,107,0.75)', backgroundColor: 'rgba(120,96,52,0.42)',
  },
  verdictBox: { marginTop: space.lg, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  pin: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: 6 },
  pinName: { fontFamily: font.sansBold, fontSize: 15, color: color.text },
  pinDesc: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textDim, marginTop: 1 },
  perkLine: { fontFamily: font.sans, fontSize: 13, color: color.amber, marginTop: 6 },
});
