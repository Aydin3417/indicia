// W22-M: the detective's career on screen. The dossier as a trophy case (service record, commendations, case files
// with what is left to earn, ranks and their privileges) and the verdict's medal moment.
//
// Everything shown comes from Profile.career (server-derived); the only device state is the chosen pen ink.
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import type { Career, CaseRecordView, CommendationView, Profile, StarKey } from '../../../shared/api';
import { Button, Eyebrow, Hint, Section, T, tap } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { Stars } from '../../components/Stars';
import { ArtBox } from '../../art/components';
import { coverArt } from '../../art';
import { DrawnCover } from '../../art/fallback';
import { rankInsignia } from '../../theme/keyArt';
import { CommendationMedal } from '../../art/medals';
import { Appear, InkStamp, Thump, useReduceMotion } from '../../feel/juice';
import { haptic } from '../../feel';
import { playSound } from '../../sound';
import { api, ApiFailure, v2 } from '../../api/client';
import { applyAssistDefault } from '../../state/assist';
import { toast } from '../../state/toasts';
import { fmtMinutes, useLocale, useT, type Translate } from '../../i18n';
import { color, font, material, radius, space } from '../../theme/tokens';
import { Folder, PaperButton, PaperSlip, RubberStamp, Studs, Typed } from '../../components/paper';
import { INK_ORDER, INKS, RANK_PERKS, closingNote, earnedBy, hasPerk, inkUnlocked, missingStars, offerDetective, perkFor, replayTally, trophyOrder, type InkId } from './perks';
import { chooseInk, useInk } from './ink';
import { FitText, useWidestWord } from '../../components/FitText';
import { columnsFor } from '../a11y/words';
import { a11yState } from '../a11y/state';

/** the green of a CLOSED stamp on paper (paper.tsx RubberStamp `green`) */
const STAMP_GREEN = '#4F6B52';

const dateOf = (ms: number, locale: string) => new Date(ms).toLocaleDateString(locale === 'tr' ? 'tr-TR' : locale === 'de' ? 'de-DE' : 'en-GB');

// ───────────────────────────────────────────────────────────── service record

/** the service record's printed labels: a lower text-size ceiling than body text (see fontScale.ts) */
export const FORM_LABEL_MAX_SCALE = 1.15;

export function ServiceTotals({ career, paper }: { career: Career; paper?: boolean }) {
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
  // W27-A: on the personnel sheet the record is a typed form: six ruled boxes, a printed label and the figure in ink
  if (paper) return <PaperTotals cells={cells} />;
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

/** the form's horizontal padding (8 + 8) and its one rule */
const FORM_CELL_INSET = 17;

function PaperTotals({ cells }: { cells: [string, string][] }) {
  // W33-QA: a printed form label grows less than body text. W40-A: at 1.35x on a 360 pt phone a German label still did
  // not fit a third of the sheet and broke inside the word ("GESTÄNDNISS/E", "BELOBIGUNG/EN"); the form now takes two
  // columns (three rows) whenever the widest label word would not fit a third of it
  const [width, setWidth] = useState(0);
  const { widest, probe } = useWidestWord(cells.map(([l]) => l), s.formLabel, FORM_LABEL_MAX_SCALE);
  const cols = columnsFor(width, widest, [3, 2], FORM_CELL_INSET);
  return (
    <View style={s.formGrid} testID="career-totals" onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {cells.map(([label, v], i) => (
        <View key={label} style={[s.formCell, { width: `${100 / cols}%` }, i % cols > 0 && s.formCellRule, i >= cols && s.formCellTop]}>
          <Text style={s.formLabel} numberOfLines={3} maxFontSizeMultiplier={FORM_LABEL_MAX_SCALE}>{label}</Text>
          <Text style={s.formValue}>{v}</Text>
        </View>
      ))}
      {probe}
    </View>
  );
}

// ───────────────────────────────────────────────────────────── commendations

/** One medal: brass when awarded, an empty ring while open, a wax seal while secret. */
export function Medal({ c, size = 52 }: { c: CommendationView; size?: number }) {
  if (c.earned) return <CommendationMedal id={c.id} group={c.group} caseId={(c as any).caseId} size={size} />;
  if (c.sealed) {
    return (
      <View style={[s.seal, { width: size * 0.78, height: size * 0.78, borderRadius: size }]}>
        <Text style={[s.sealMark, { fontSize: size * 0.34 }]}>?</Text>
      </View>
    );
  }
  const p = c.progress ? c.progress.n / Math.max(1, c.progress.of) : 0;
  // W27-A: not yet awarded = the empty slot in the felt, pressed where the medal will sit; progress fills it with brass
  return (
    <View style={[s.slot, { width: size * 0.78, height: size * 0.78, borderRadius: size }]}>
      {p > 0 ? <View style={[s.ringFill, { height: `${Math.round(p * 100)}%` }]} /> : null}
      <Icon name="lock" size={size * 0.26} tint="#4A4D4B" />
    </View>
  );
}

/** a medal tile's side padding, with a little air so a name never touches the next one */
const TILE_INSET = 4;

export function Commendations({ career }: { career: Career }) {
  const t = useT();
  const locale = useLocale();
  const list = trophyOrder(career.commendations);
  const [open, setOpen] = useState<string | null>(list.find((c) => c.earned)?.id ?? null);
  const sel = list.find((c) => c.id === open);
  // W40-A: four medals a row on a 375 pt phone; when a name's longest word would break inside itself ("Unterschri/eben",
  // "Aktensch…") the box takes three (or two) a row, and a name takes the lines it needs instead of being cut
  const [gridW, setGridW] = useState(0);
  const { widest, probe } = useWidestWord(list.map((c) => c.name), s.tileName);
  const cols = columnsFor(gridW, widest, [4, 3, 2], TILE_INSET);
  return (
    <Section title={t('career.medals')} right={<Hint>{t('career.medals.count', { n: career.totals.commendations, max: career.totals.commendationsTotal })}</Hint>}>
      {/* W27-A: a shadow box: a brass frame round dark felt, the medals pinned in it, the empty slots waiting */}
      <View style={s.box}>
        <View style={s.felt}>
          {sel ? (
            <View style={s.medalDetail} testID="career-medal-detail">
              <Medal c={sel} size={60} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={[s.detailName, !sel.earned && { color: color.inkDim }]}>{sel.name}</Text>
                <Text style={s.detailDesc}>{sel.desc}</Text>
                <Text style={s.medalMeta}>
                  {sel.earned && sel.at ? t('career.medal.earned', { date: dateOf(sel.at, locale) })
                    : sel.sealed ? t('career.medal.sealed')
                    : sel.progress ? t('career.medal.progress', { n: sel.progress.n, of: sel.progress.of })
                    : t('career.medal.locked')}
                </Text>
              </View>
            </View>
          ) : null}
          <View style={s.grid} onLayout={(e) => setGridW(e.nativeEvent.layout.width)}>
            {probe}
            {list.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => { tap(); playSound('folder'); setOpen(c.id); }}
                style={({ pressed }) => [s.tile, { width: `${100 / cols}%` }, open === c.id && s.tileOn, pressed && { opacity: 0.7 }]}
                accessibilityRole="button"
                accessibilityLabel={`${c.name}. ${c.earned ? '' : t('career.medal.locked')}`}
                {...a11yState({ selected: open === c.id })}
              >
                <Medal c={c} size={44} />
                <Text style={[s.tileName, !c.earned && { color: '#7E817D' }]}>{c.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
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

/** W37-D6: "Clues 13/27 · Lies 1/7" of the best run, and whether anything is still out there. */
export function tallyText(t: Translate, r: CaseRecordView): { line: string; more: boolean } | null {
  const k = replayTally(r);
  if (!k) return null;
  const parts = [
    ...(k.clues ? [t('career.tally.clues', { found: k.clues.found, total: k.clues.total })] : []),
    ...(k.lies ? [t('career.tally.lies', { found: k.lies.found, total: k.lies.total })] : []),
  ];
  return { line: parts.join(' · '), more: !k.complete };
}

/** What is left to earn on a closed case, how to earn it, and the way back in. */
export function ReplayPull({ record, compact, detectiveOnly, paper }: { record: CaseRecordView; compact?: boolean; detectiveOnly?: boolean; paper?: boolean }) {
  const t = useT();
  const [busy, setBusy] = useState<'plain' | 'detective' | null>(null);
  const missing = missingStars(record);
  const left = 3 - record.bestStars;
  // W37-D6: the replay goal beyond stars (clues found, lies put on record on the best run)
  const tally = tallyText(t, record);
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
  // W28-X: on the dossier the pull is typed on the file's index card: ink, not the desk's amber, and buttons on paper
  if (paper) {
    return (
      <View style={{ marginTop: space.md, gap: space.sm }} testID={`replay-${record.caseId}`}>
        {tally ? (
          <View testID={`tally-${record.caseId}`}>
            <Typed size={11.5}>
              {tally.line}{tally.more ? <Text style={s.tallyMore}>{'  '}{t('career.tally.more')}</Text> : null}
            </Typed>
          </View>
        ) : null}
        {left <= 0 ? <Typed size={11.5} style={{ color: STAMP_GREEN }}>{t('career.left.none')}</Typed> : (
          <>
            <Text style={s.pullHead}>
              {missing.length
                ? t(left === 1 ? 'career.left.one' : 'career.left.many', { n: left, stars: missing.map((k) => starName(t, k)).join(', ') })
                : t('career.left.unknown', { n: left })}
            </Text>
            {!compact ? missing.map((k) => (
              <View key={k} style={s.howRow}>
                <Icon name="star" size={12} tint={color.stamp} />
                <Text style={s.pullHow}>{how(k)}</Text>
              </View>
            )) : null}
          </>
        )}
        <View style={s.actions}>
          {record.openSessionId ? (detectiveOnly ? null : (
            <PaperButton label={t('career.resume')} onPress={() => router.push(`/desk/${record.openSessionId}`)} />
          )) : (
            <>
              {left > 0 && !detectiveOnly ? <PaperButton label={t('career.reopen')} filled busy={busy === 'plain'} onPress={() => reopen(false)} /> : null}
              {offerDetective(record) ? (
                <PaperButton label={t('career.reopenDetective')} busy={busy === 'detective'} onPress={() => reopen(true)} testID={`reopen-detective-${record.caseId}`} />
              ) : null}
            </>
          )}
        </View>
        {offerDetective(record) && !compact ? <Text style={s.pullHow}>{t('career.reopenDetective.sub')}</Text> : null}
      </View>
    );
  }
  return (
    <View style={{ marginTop: space.md, gap: space.sm }} testID={`replay-${record.caseId}`}>
      {tally ? (
        <View testID={`tally-${record.caseId}`}>
          <T v="small" style={{ color: color.text }}>
            {tally.line}{tally.more ? <Text style={{ color: color.amber }}>{'  '}{t('career.tally.more')}</Text> : null}
          </T>
        </View>
      ) : null}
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
      {/* W28-X: an empty drawer is a typed slip, not a grey sentence on the desk */}
      {career.cases.length === 0 ? (
        <PaperSlip tone="carbon" edge="torn" edgeAt="bottom" tilt={-0.6} testID="career-files-empty">
          <Typed size={12}>{t('career.files.empty')}</Typed>
        </PaperSlip>
      ) : null}
      {/* W28-X: every closed case is a grey-board file (as in the records office), its number on the tab and an index
          card inside: the cover clipped on, the closing note typed, the stars as brass studs and the CID stamp */}
      <View style={{ gap: space.lg }}>
        {career.cases.map((r) => (
          <Folder key={r.caseId} tone="slate" tab={caseNumbers?.[r.caseId] ?? t('dossier.closed')}
            tabRight={stamp ? <RubberStamp label={t('career.files.stamp')} tone="sage" size="sm" rotate={-5} /> : undefined}>
            <View style={s.fileCard}>
              <Pressable onPress={() => router.push(`/desk/${r.sessionId}/finale`)} accessibilityRole="button" accessibilityLabel={`${r.title}, ${t('career.verdictLink')}`} style={s.fileHead}>
                <View style={s.filePhoto}>
                  {coverArt(r.caseId) ? <ArtBox art={coverArt(r.caseId)} width={44} height={59} />
                    : <DrawnCover caseId={r.caseId} caseNumber={caseNumbers?.[r.caseId]} width={44} height={59} clearTop={0.02} clearBottom={0.02} />}
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={s.fileTitle} numberOfLines={2}>{r.title}</Text>
                  <Typed size={11} dim style={{ marginTop: 2 }}>{noteLine(t, r)}</Typed>
                  <Typed size={10} caps dim style={{ marginTop: 2 }}>{t('career.files.closedTimes', { n: r.closed })}</Typed>
                </View>
                <Studs count={r.bestStars} size={14} label={t('career.rank.stars', { n: r.bestStars })} />
              </Pressable>
              <View style={s.fileRule} />
              <ReplayPull record={r} paper />
            </View>
          </Folder>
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
      {/* W28-X: the ranks as a typed service roster pinned to the desk: the rank you hold ringed in red pencil, the
          ones above in faded type with a pencil lock; then the pens, as strokes of ink on the same sheet */}
      <PaperSlip tone="paper" fastener="pin" testID="rank-roster">
        {career.ranks.map((r, i) => {
          const perk = RANK_PERKS[i];
          const have = i <= rankIndex;
          return (
            <View key={i} style={[s.rankRow, i > 0 && s.rankRule]} testID={`rank-row-${i}`}>
              <Image source={rankInsignia(i)} style={[s.rankPic, !have && { opacity: 0.3 }]} accessibilityIgnoresInvertColors />
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' }}>
                  <View style={i === rankIndex ? s.rankRing : undefined}>
                    <Text style={[s.rankName, !have && { color: color.inkDim }]} numberOfLines={1}>{r.name}</Text>
                  </View>
                  <Typed size={10.5} dim>{t('career.rank.stars', { n: r.stars })}</Typed>
                </View>
                <Text style={[s.rankPerk, !have && { opacity: 0.75 }]}>{t(`career.perk.${perk}`)} — {t(`career.perk.${perk}.desc`)}</Text>
              </View>
              {have ? <Icon name="check" size={16} tint={i === rankIndex ? color.stamp : color.inkDim} /> : <Icon name="lock" size={14} tint={material.pencil} />}
            </View>
          );
        })}
        <View style={s.penHead}>
          <Typed size={10} caps red>{t('career.ink')}</Typed>
        </View>
        <View style={s.inks}>
          {INK_ORDER.map((id: InkId) => {
            const ok = inkUnlocked(rankIndex, id);
            const on = ink.id === id;
            return (
              <Pressable
                key={id}
                disabled={!ok}
                onPress={() => { tap(); chooseInk(id); }}
                style={({ pressed }) => [s.ink, on && s.inkOn, pressed && { transform: [{ translateY: 1 }] }]}
                accessibilityRole="button"
                {...a11yState({ selected: on, disabled: !ok })}
                accessibilityLabel={ok ? t(`career.ink.${id}`) : t('career.ink.locked', { rank: career.ranks[INKS[id].rank]?.name ?? '' })}
                testID={`ink-${id}`}
              >
                {/* a stroke of the pen on the sheet; a locked pen is a dashed pencil outline */}
                <View style={[s.inkStroke, ok ? { backgroundColor: PAPER_INK[id] } : s.inkLocked]} />
                <Text style={[s.inkLabel, !ok && { color: color.inkDim }]} numberOfLines={2}>{ok ? t(`career.ink.${id}`) : career.ranks[INKS[id].rank]?.name ?? ''}</Text>
              </Pressable>
            );
          })}
        </View>
      </PaperSlip>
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

/** W27-A: the pen inks as they look on paper (the INKS colours are tuned for the dark desk). */
const PAPER_INK: Record<InkId, string> = { graphite: '#2E2D2A', blueblack: '#233863', oxblood: '#7A2A2F', gold: '#86672A' };

/** W27-A: the name in the rank's pen, on paper (the personnel sheet). */
export function PaperInkName({ name, rankIndex, style }: { name: string; rankIndex: number; style?: object }) {
  const ink = useInk(rankIndex);
  // W40-A: one long word (DE "Kommissaranwärter", a rank standing in for the name) shrinks to the line instead of
  // breaking inside itself at large text; a name of several words wraps between them
  if (!/\s/.test(name.trim())) {
    return (
      <View style={[s.paperNameBox, style]}>
        <FitText style={[s.paperNameText, { color: PAPER_INK[ink.id] }]} align="left" minScale={0.55}>{name}</FitText>
      </View>
    );
  }
  return <Text style={[s.paperName, style, { color: PAPER_INK[ink.id] }]} numberOfLines={3}>{name}</Text>;
}

/** once a session: the signature writes itself the first time HQ shows it, and simply sits there after that */
let signedThisSession = false;

/**
 * W27-A: HQ's name as a signature: a name card on the desk, a typed "on duty tonight" over a rule, the name written
 * on it in Newsreader italic at a slant with the rank's pen. The first time a session shows it, the ink runs on from
 * left to right (600 ms). From Senior Detective up the card sits in the brass plate (the rank perk). Reduce motion: no
 * stroke, it is just there.
 */
export function Signature({ text, label, rankIndex, maxWidth }: { text: string; label: string; rankIndex: number; maxWidth?: number }) {
  const ink = useInk(rankIndex);
  const reduce = useReduceMotion();
  const [w, setW] = useState(0);
  const k = useSharedValue(signedThisSession || reduce ? 1 : 0);
  useEffect(() => {
    if (!w || signedThisSession || reduce) return;
    signedThisSession = true;
    k.value = withDelay(350, withTiming(1, { duration: 650, easing: Easing.inOut(Easing.quad) }));
  }, [w, reduce, k]);
  const reveal = useAnimatedStyle(() => ({ width: w ? Math.max(1, w * k.value) : undefined }));
  const plate = hasPerk(rankIndex, 'plate');
  // measured at 30 pt; a long rank (TR "Komiser Yardımcısı") is set smaller to fit the card instead of being cut off
  const [nat, setNat] = useState(0);
  // W40-A: the name's side padding (SIG_PAD) does not scale with the font: left in the sum it made the card a few points
  // too narrow for a shrunk name ("Komiser Yardımc…" at large text)
  const avail = (maxWidth ?? 400) - 28;
  const ink0 = Math.max(1, nat - SIG_PAD);
  const size = nat > avail ? Math.max(18, Math.floor((30 * (avail - SIG_PAD)) / ink0)) : 30;
  useEffect(() => { if (nat) setW(Math.min(Math.ceil((ink0 * size) / 30) + SIG_PAD + 2, avail)); }, [nat, ink0, size, avail]);
  return (
    <View style={[plate && s.sigPlate, { alignSelf: 'flex-start', maxWidth, transform: [{ rotate: '-1.5deg' }] }]} testID={plate ? 'hq-nameplate' : 'hq-signature'}>
      <View style={s.sigCard}>
        <Text style={s.sigLabel} numberOfLines={1}>{label}</Text>
        <View style={{ height: size + 10, justifyContent: 'flex-end' }}>
          {/* measured once at full width (invisible), then shown through a clip that runs from left to right */}
          <View style={s.sigMeasure} pointerEvents="none">
            <Text onLayout={(e) => setNat(e.nativeEvent.layout.width)} style={[s.sigName, { fontSize: 30, lineHeight: 36 }]}>{text}</Text>
          </View>
          <Animated.View style={[{ overflow: 'hidden' }, reveal]}>
            <Text style={[s.sigName, { fontSize: size, lineHeight: size + 6, color: PAPER_INK[ink.id], width: w || undefined }]} numberOfLines={1}>{text}</Text>
          </Animated.View>
        </View>
        <View style={s.sigRule} />
      </View>
    </View>
  );
}

/** sigName's paddingLeft + paddingRight */
const SIG_PAD = 10;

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
  // W30-G: a first case can earn five to seven at once, each pressed in over half a second, all before "What really
  // happened". The first two are pinned with the full ceremony; the rest wait behind an "and N more" chip that opens
  // them in place as a compact list (names and lines, a quick stagger), so nothing is hidden and nothing drags.
  const [all, setAll] = useState(false);
  if (!list.length) return null;
  const STEP = 520;
  const SHOWN = list.length > 3 ? 2 : list.length;
  const rest = list.length - SHOWN;
  return (
    <Appear delay={delay} style={s.verdictBox}>
      <View testID="verdict-medals">
        <Eyebrow tint={color.amber}>{t('career.verdict.eyebrow')}</Eyebrow>
        <T v="small" style={{ marginTop: 2, marginBottom: space.sm }}>{list.length === 1 ? t('career.verdict.one') : t('career.verdict.many', { n: list.length })}</T>
        {list.slice(0, SHOWN).map((c, i) => <MedalPin key={c.id} c={c} delay={delay + 200 + i * STEP} first={i === 0} />)}
        {rest > 0 && !all ? (
          <Appear delay={delay + 200 + SHOWN * STEP}>
            <Pressable
              onPress={() => { tap(); setAll(true); }}
              accessibilityRole="button" {...a11yState({ expanded: false })}
              accessibilityLabel={`${rest === 1 ? t('w30.verdict.more1') : t('w30.verdict.more', { n: rest })}: ${list.slice(SHOWN).map((c) => c.name).join(', ')}`}
              style={({ pressed }) => [s.moreChip, pressed && { opacity: 0.8 }]} testID="verdict-medals-more"
            >
              <View style={s.moreMedals}>
                {list.slice(SHOWN, SHOWN + 4).map((c, i) => (
                  <View key={c.id} style={{ marginLeft: i ? -14 : 0 }}><CommendationMedal id={c.id} group={c.group} caseId={(c as any).caseId} size={30} /></View>
                ))}
              </View>
              <Text style={s.moreText}>{rest === 1 ? t('w30.verdict.more1') : t('w30.verdict.more', { n: rest })}</Text>
              <Icon name="chevron" size={14} tint={color.amber} />
            </Pressable>
          </Appear>
        ) : null}
        {all ? list.slice(SHOWN).map((c, i) => (
          <Appear key={c.id} delay={i * 90}>
            <View style={s.pinSmall} accessible accessibilityLabel={`${c.name}. ${c.desc}`}>
              <CommendationMedal id={c.id} group={c.group} caseId={(c as any).caseId} size={36} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={s.pinNameSmall}>{c.name}</Text>
                <Text style={s.pinDesc}>{c.desc}</Text>
              </View>
            </View>
          </Appear>
        )) : null}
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
      <Animated.View style={st}><CommendationMedal id={c.id} group={c.group} caseId={(c as any).caseId} size={54} /></Animated.View>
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
  // W37-D6: the tally's "still out there" in red pencil
  tallyMore: { fontFamily: font.serifItalic, fontSize: 13, color: color.stamp },
  ledger: {
    flexDirection: 'row', flexWrap: 'wrap', rowGap: space.lg, borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: color.border, paddingVertical: space.lg,
  },
  cell: { width: '33.33%', paddingRight: space.xs },
  cellLabel: { marginTop: 4, fontSize: 10, lineHeight: 14, letterSpacing: 0.9 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: space.md, marginHorizontal: -4 },
  tile: { width: '25%', alignItems: 'center', paddingVertical: space.sm, paddingHorizontal: 1, borderRadius: radius.md, minHeight: 96 },
  tileOn: { backgroundColor: 'rgba(184,154,98,0.12)' },
  tileName: { fontFamily: font.sans, fontSize: 10.5, lineHeight: 13.5, color: '#D9D3C4', textAlign: 'center', marginTop: 4 },
  medalDetail: {
    flexDirection: 'row', gap: space.md, alignItems: 'center', backgroundColor: '#EEEAE0', borderRadius: 2, padding: space.md, margin: 2, marginBottom: space.xs,
    transform: [{ rotate: '-0.6deg' }],
  },
  medalMeta: { marginTop: 6, fontFamily: font.mono, fontSize: 11, color: color.stamp },
  ring: { alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderStyle: 'dashed', borderColor: color.border, overflow: 'hidden', marginVertical: 5 },
  ringFill: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(184,154,98,0.18)' },
  seal: { alignItems: 'center', justifyContent: 'center', backgroundColor: color.burgundyDeep, borderWidth: 1.5, borderColor: color.burgundy, marginVertical: 5 },
  sealMark: { fontFamily: font.serifBold, color: color.burgundyBright },
  fileHead: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  thumb: { borderRadius: 2, borderWidth: StyleSheet.hairlineWidth, borderColor: color.paperEdge },
  howRow: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.xs },
  rankRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm + 2 },
  rankRule: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(30,29,27,0.35)' },
  rankPic: { width: 34, height: 34, borderRadius: 4 },
  rankName: { fontFamily: font.serifBold, fontSize: 16, lineHeight: 20, color: color.ink },
  /** red pencil ring round the rank held */
  rankRing: { borderWidth: 1.5, borderColor: material.redPencil, borderRadius: 14, paddingHorizontal: 7, marginLeft: -7, transform: [{ rotate: '-1.5deg' }] },
  rankPerk: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.inkDim, marginTop: 2 },
  penHead: { marginTop: space.md, paddingTop: space.md, borderTopWidth: 1, borderTopColor: 'rgba(140,47,51,0.4)' },
  inks: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm, marginTop: space.sm },
  ink: {
    width: '47%', flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: space.sm, borderWidth: 1, borderColor: 'rgba(30,29,27,0.3)',
    borderRadius: 2, paddingHorizontal: space.sm, minHeight: 44,
  },
  inkOn: { borderColor: material.typed, borderWidth: 1.5, backgroundColor: 'rgba(255,255,255,0.35)' },
  inkStroke: { width: 22, height: 5, borderRadius: 3, transform: [{ rotate: '-8deg' }] },
  inkLocked: { borderWidth: 1, borderStyle: 'dashed', borderColor: material.pencil, height: 7 },
  inkLabel: { flex: 1, fontFamily: font.sans, fontSize: 12.5, lineHeight: 16, color: color.ink },
  fileCard: {
    backgroundColor: material.index, borderRadius: 2, padding: space.md,
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 3, shadowOffset: { width: 0, height: 1 }, elevation: 1,
  },
  filePhoto: {
    padding: 2, backgroundColor: '#F4F1EA', transform: [{ rotate: '-2deg' }],
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 3, shadowOffset: { width: 1, height: 2 }, elevation: 2,
  },
  fileTitle: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 21, color: color.ink },
  fileRule: { height: 1, backgroundColor: 'rgba(140,47,51,0.35)', marginTop: space.md },
  pullHead: { fontFamily: font.sansBold, fontSize: 14, lineHeight: 19, color: color.stamp },
  pullHow: { flex: 1, fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.inkDim },
  laurel: { padding: 3, borderWidth: 2, borderColor: color.amber, backgroundColor: 'rgba(184,154,98,0.12)' },
  plate: {
    alignSelf: 'flex-start', paddingHorizontal: space.md, paddingVertical: 2, borderRadius: 3, borderWidth: 1,
    borderColor: 'rgba(201,170,107,0.75)', backgroundColor: 'rgba(120,96,52,0.42)',
  },
  sigPlate: { padding: 4, borderRadius: 3, backgroundColor: 'rgba(176,141,87,0.85)', borderWidth: 1, borderColor: '#6A5230' },
  sigCard: {
    backgroundColor: '#EEEAE0', paddingHorizontal: space.md, paddingTop: 7, paddingBottom: 8, borderRadius: 2,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4,
  },
  sigLabel: { fontFamily: font.mono, fontSize: 9.5, letterSpacing: 1.2, color: color.stamp, textTransform: 'uppercase' },
  sigName: { fontFamily: font.serifItalic, transform: [{ rotate: '-3deg' }], paddingRight: 8, paddingLeft: 2 },
  sigMeasure: { position: 'absolute', opacity: 0, left: 0, bottom: 0, width: 1200, flexDirection: 'row', alignItems: 'flex-end' },
  sigRule: { height: 1, backgroundColor: 'rgba(30,29,27,0.45)', marginTop: -4 },
  paperName: { fontFamily: font.serifItalic, fontSize: 28, lineHeight: 33, transform: [{ rotate: '-1.5deg' }] },
  paperNameBox: { transform: [{ rotate: '-1.5deg' }], alignItems: 'flex-start' },
  paperNameText: { fontFamily: font.serifItalic, fontSize: 28, lineHeight: 33 },
  formGrid: { flexDirection: 'row', flexWrap: 'wrap', borderWidth: 1, borderColor: 'rgba(30,29,27,0.5)' },
  formCell: { width: '33.33%', paddingHorizontal: 8, paddingVertical: 6, minHeight: 64 },
  formCellRule: { borderLeftWidth: 1, borderLeftColor: 'rgba(30,29,27,0.5)' },
  formCellTop: { borderTopWidth: 1, borderTopColor: 'rgba(30,29,27,0.5)' },
  formLabel: { fontFamily: font.sansMedium, fontSize: 8.5, lineHeight: 11, letterSpacing: 0.2, color: color.stamp, textTransform: 'uppercase' },
  formValue: { fontFamily: font.mono, fontSize: 22, lineHeight: 28, color: '#2B2722', marginTop: 2 },
  box: {
    marginTop: space.md, padding: 5, borderRadius: 3, backgroundColor: material.brass, borderWidth: 1, borderColor: material.brassLo, borderTopColor: material.brassHi,
    shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 5,
  },
  felt: { backgroundColor: material.felt, borderRadius: 2, padding: space.sm, borderWidth: 2, borderColor: '#0A0B0B', borderTopColor: '#050606' },
  slot: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#0F1011', borderWidth: 1, borderColor: '#0A0A0A', borderBottomColor: '#2C2F2E', overflow: 'hidden', marginVertical: 5 },
  detailName: { fontFamily: font.serifBold, fontSize: 17, lineHeight: 21, color: color.ink },
  detailDesc: { fontFamily: font.sans, fontSize: 12.5, lineHeight: 17, color: color.inkDim, marginTop: 2 },
  verdictBox: { marginTop: space.lg, paddingTop: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderColor: color.border },
  pin: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: 6 },
  pinName: { fontFamily: font.sansBold, fontSize: 15, color: color.text },
  pinDesc: { fontFamily: font.sans, fontSize: 12, lineHeight: 16, color: color.textDim, marginTop: 1 },
  pinSmall: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: 4, paddingLeft: 9 },
  pinNameSmall: { fontFamily: font.sansMedium, fontSize: 14, color: color.text },
  moreChip: {
    flexDirection: 'row', alignItems: 'center', gap: space.sm, alignSelf: 'flex-start', minHeight: 44, marginTop: space.xs,
    paddingLeft: 6, paddingRight: space.md, borderRadius: 22, borderWidth: 1, borderColor: 'rgba(184,154,98,0.45)', backgroundColor: 'rgba(184,154,98,0.08)',
  },
  moreMedals: { flexDirection: 'row', alignItems: 'center' },
  moreText: { fontFamily: font.sansMedium, fontSize: 13.5, color: color.amber },
  perkLine: { fontFamily: font.sans, fontSize: 13, color: color.amber, marginTop: 6 },
});
