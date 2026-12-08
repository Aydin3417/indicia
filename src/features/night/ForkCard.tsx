import { useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { InkStamp } from '../../feel/juice';
import { haptic } from '../../feel';
import { Slip, M, hand, typed } from '../desk/materials';
import type { InvestigationView, NightForkView } from '../../../shared/api';
import { Eyebrow, Paper, PaperText, Stamp, tap } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { fmtMinutes, useT, type Translate } from '../../i18n';
import { toast } from '../../state/toasts';
import { color, font, radius, space } from '../../theme/tokens';
import { useAction } from '../desk/useAction';
import type { ArtImage } from '../../art';
import { NightPlate } from './NightPlate';

/** "08:00" + 240 min → "12:00" (the morning a fork's lab job starts at). */
function clockAfter(start: string | undefined, minutes: number): string | undefined {
  const m = /^(\d{1,2}):(\d{2})$/.exec(start ?? '');
  if (!m) return undefined;
  const total = Number(m[1]) * 60 + Number(m[2]) + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

/** W41: an optional `yields` line on an option ("Ilse's sauna log", "the postmaster's word"), if the server sends one. */
function yieldsOf(o: NightForkView['options'][number]): string | undefined {
  const y = (o as { yields?: unknown }).yields;
  return typeof y === 'string' && y.trim() ? y : undefined;
}

function costLine(t: Translate, o: NightForkView['options'][number], dayStart: string | undefined): string[] {
  const out: string[] = [];
  out.push(o.minutes > 0 ? t('night.fork.minutes', { time: fmtMinutes(t, o.minutes) }) : t('night.fork.free'));
  if (o.lab) out.push(t('night.fork.lab', { name: o.lab.name, at: clockAfter(dayStart, o.lab.minutes) ?? fmtMinutes(t, o.lab.minutes) }));
  return out;
}

/**
 * W41 (P1#6, P2#7): what an option's morning minutes do to the Clock star. The star's `by` is counted in elapsed case
 * minutes ((day − 1) × minutesPerDay + minute); the night has already counted yesterday in full, so the morning starts
 * at `clock.elapsed` and the option adds its minutes. Solo only (co-op counts the star in work time).
 */
export type StarAfter = { left: number; risk: boolean; lost: boolean; byLabel: string; byDay: number };
export const STAR_RISK_MIN = 180;
export function starAfter(clock: Pick<InvestigationView['clock'], 'clockStar' | 'elapsed' | 'minutesPerDay'>, minutes: number): StarAfter | null {
  const star = clock.clockStar;
  if (!star || star.state !== 'open' || star.work !== undefined || !clock.minutesPerDay) return null;
  const latest = (star.by.day - 1) * clock.minutesPerDay + star.by.minute;
  const left = latest - (clock.elapsed + minutes);
  return { left: Math.max(0, left), risk: left < STAR_RISK_MIN, lost: left < 0, byLabel: star.by.label, byDay: star.by.day };
}

function starLine(t: Translate, st: StarAfter, morningDay: number): string {
  const when = st.byDay === morningDay ? st.byLabel : t('w41.fork.starDay', { d: st.byDay, time: st.byLabel });
  if (st.lost) return t('w41.fork.starLost', { when });
  return t(st.risk ? 'w41.fork.starRisk' : 'w41.fork.starLeft', { when, left: fmtMinutes(t, st.left) });
}

/**
 * The overnight decision (CONTRACT_V2 §13): the night's question, both options with what they cost (morning minutes
 * or a lab slot) and what they bring, side by side on a typed sheet. While pending it answers through
 * POST …/v2/night-choice; once settled (history) it shows which way it went. The night's illustration sits on top.
 */
export function ForkCard({ fork, view, art, altText }: { fork: NightForkView; view: InvestigationView; art?: ArtImage; altText?: string }) {
  const t = useT();
  const { run, pending } = useAction();
  const lead = view.mode !== 'coop' || !!view.room?.isHost;
  const open = fork.pending && !fork.chosen;
  // the morning the fork's minutes come out of: the day after the report that offered it (the clock may already read it)
  const morningDay = view.clock.minute === 0 ? view.clock.day : view.clock.day + 1;

  // the option chosen while this card is on screen gets its AUTHORISED stamp landing; a settled one shows it inked
  const justChose = useRef<string | null>(null);
  const choose = async (optionId: string) => {
    tap();
    haptic('land');
    justChose.current = optionId;
    const r = await run(`fork:${optionId}`, 'night-choice', { optionId });
    if (r?.event?.message) toast({ title: t('night.fork.toastTitle'), text: r.event.message, tone: 'neutral' });
  };

  // the star line is shown only while the choice is open, and only when the options differ in what they do to it
  const stars = open ? fork.options.map((o) => starAfter(view.clock, o.minutes)) : [];
  const differ = stars.some((x, i) => x && stars.some((y, j) => j !== i && y && (y.left !== x.left || y.risk !== x.risk)));
  const starOf = (o: NightForkView['options'][number]) => (differ ? stars[fork.options.indexOf(o)] : null);
  return (
    <View testID="night-fork">
      {art ? <NightPlate art={art} alt={altText} maxHeight={200} style={{ marginBottom: space.md }} /> : null}
      <Paper>
        <View style={s.head}>
          <Eyebrow tint={color.inkDim}>{t('night.fork.eyebrow')}</Eyebrow>
          {open ? <Icon name="moon" size={18} tint={color.inkDim} /> : <Stamp label={t('night.fork.decided')} rotate={-3} />}
        </View>
        <PaperText style={s.title}>{fork.title}</PaperText>
        <PaperText style={{ marginTop: space.sm }}>{fork.text}</PaperText>
        <PaperText style={s.prompt}>{fork.prompt}</PaperText>

        {/* W27-B: the two ways the night can go arrive as telegram slips from the night desk */}
        <View style={s.options}>
          {fork.options.map((o, i) => {
            const chosen = fork.chosen === o.id;
            const faded = !open && !chosen;
            const busy = pending === `fork:${o.id}`;
            // wave 10 (ui.md B3): the whole option is the target, a big card, not only its small button
            const pickable = open && lead && !pending;
            return (
              <Pressable
                key={o.id}
                onPress={pickable ? () => choose(o.id) : undefined}
                disabled={!pickable}
                accessibilityRole={open && lead ? 'button' : undefined}
                accessibilityLabel={`${o.label}. ${costLine(t, o, view.clock.dayStart).join('. ')}`}
                style={({ pressed }) => [faded && s.optionFaded, pressed && { transform: [{ scale: 0.99 }, { rotate: '0deg' }] }]}
                testID={`fork-option-${o.id}`}
              >
                <Slip tone="telegram" tilt={i % 2 ? 0.7 : -0.6} edge="perf" inner={[s.telegram, chosen && s.telegramChosen]}>
                  <View style={s.tgHead}>
                    <Text style={s.tgHeadText}>{t('w27b.tg.head')}</Text>
                    <Text style={s.tgHeadText}>{t('w27b.tg.from')} · {view.case.caseNumber}</Text>
                  </View>
                  <View style={s.tgRule} />
                  <Text style={s.tgLabel}>{o.label.toLocaleUpperCase(view.locale === 'tr' ? 'tr-TR' : view.locale === 'de' ? 'de-DE' : 'en-GB')} <Text style={s.tgStop}>{t('w27b.tg.stop').toLocaleUpperCase(view.locale === 'tr' ? 'tr-TR' : view.locale === 'de' ? 'de-DE' : 'en-GB')}</Text></Text>
                  {costLine(t, o, view.clock.dayStart).map((line) => (
                    <Text key={line} style={s.cost}>{line}</Text>
                  ))}
                  {starOf(o) ? (
                    <Text style={[s.cost, s.star, starOf(o)!.risk && s.starRisk]} testID={`fork-star-${o.id}`}>
                      {o.minutes > 0 ? `${t('w41.fork.starts', { at: clockAfter(view.clock.dayStart, o.minutes) ?? '' })} · ` : ''}{starLine(t, starOf(o)!, morningDay)}
                    </Text>
                  ) : null}
                  <Text style={s.tgBody}>{o.text}</Text>
                  {/* W41: what the road yields, when the case data says so (an optional field; older servers omit it) */}
                  {yieldsOf(o) ? <Text style={s.yields}>{t('w41.fork.yields', { what: yieldsOf(o)! })}</Text> : null}
                  {open && o.id === fork.defaultOption ? <Text style={s.default}>{t('night.fork.default')}</Text> : null}
                  {!open && !chosen ? <Text style={[s.default, { color: color.inkDim }]}>{t('night.fork.notChosen')}</Text> : null}
                  {open && lead ? (
                    // drawn like a button, but the whole slip is the press target (a button inside a button is
                    // invalid HTML on the web)
                    <View style={[s.chooseBtn, !!pending && !busy && { opacity: 0.4 }]} accessibilityElementsHidden importantForAccessibility="no">
                      <Text style={s.chooseText}>{busy ? '…' : t('night.fork.choose')}</Text>
                    </View>
                  ) : null}
                  {chosen ? (
                    <View style={s.stampAt} pointerEvents="none">
                      {justChose.current === o.id
                        ? <InkStamp label={t('w27b.tg.authorised')} size={17} rotate={-8} testID="fork-authorised" />
                        : <Stamp label={t('w27b.tg.authorised')} rotate={-8} />}
                    </View>
                  ) : null}
                </Slip>
              </Pressable>
            );
          })}
        </View>
        {open && !lead ? <PaperText dim style={{ marginTop: space.md }}>{t('night.fork.leadOnly')}</PaperText> : null}
      </Paper>
    </View>
  );
}

/** A slim reminder on the desk while a fork waits (the report screen holds the full card). */
export function ForkWaiting({ fork, onOpen }: { fork: NightForkView; onOpen: () => void }) {
  const t = useT();
  return (
    <Pressable onPress={() => { tap(); onOpen(); }} accessibilityRole="button" style={s.waiting} testID="night-fork-waiting">
      <Icon name="moon" size={18} tint={color.amber} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Eyebrow tint={color.amber}>{t('night.fork.waiting')}</Eyebrow>
        <PaperText style={{ color: color.text, marginTop: 2 }}>{fork.prompt}</PaperText>
      </View>
      <Eyebrow tint={color.text}>{t('night.fork.open')}</Eyebrow>
    </Pressable>
  );
}

const s = StyleSheet.create({
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontFamily: font.serif, fontSize: 21, lineHeight: 26, marginTop: space.md },
  prompt: { fontFamily: font.serif, fontSize: 17, lineHeight: 23, marginTop: space.md, color: color.stamp },
  options: { marginTop: space.lg, gap: space.lg },
  telegram: { padding: space.md, paddingTop: space.md + 2 },
  telegramChosen: { borderWidth: 1.5, borderColor: 'rgba(140,47,51,0.55)' },
  tgHead: { flexDirection: 'row', justifyContent: 'space-between', gap: space.sm },
  tgHeadText: { ...typed, fontSize: 9.5, letterSpacing: 1.6, color: '#6A5E45', textTransform: 'uppercase' },
  tgRule: { height: 3, borderTopWidth: 1, borderBottomWidth: 1, borderColor: 'rgba(30,29,27,0.55)', marginTop: 4, marginBottom: space.sm },
  tgLabel: { ...typed, fontFamily: font.monoMedium, fontSize: 14, lineHeight: 20, letterSpacing: 0.4 },
  tgStop: { fontFamily: font.mono, fontSize: 12, color: '#6A5E45' },
  tgBody: { ...typed, fontSize: 12.5, lineHeight: 19, color: '#3E3A33', marginTop: space.sm },
  chooseBtn: { marginTop: space.md, alignSelf: 'flex-start', borderWidth: 1.5, borderColor: 'rgba(30,29,27,0.8)', borderRadius: 2, paddingHorizontal: space.lg, minHeight: 44, justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.25)' },
  chooseText: { fontFamily: font.monoMedium, fontSize: 13, letterSpacing: 1, color: color.ink, textTransform: 'uppercase' },
  stampAt: { position: 'absolute', right: 14, bottom: 14 },
  optionFaded: { opacity: 0.5 },
  cost: { ...typed, fontSize: 12, lineHeight: 18, marginTop: 3, color: color.stamp },
  star: { color: '#5A4A2A' },
  starRisk: { color: M.pencilRed, fontFamily: font.monoMedium },
  yields: { ...hand, fontSize: 14.5, lineHeight: 19, marginTop: space.sm, color: M.inkBlue },
  default: { ...hand, fontSize: 14, lineHeight: 19, marginTop: space.sm, color: M.pencilRed },
  waiting: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg, padding: space.md,
    borderRadius: radius.md, borderWidth: 1, borderColor: color.amber, backgroundColor: color.surface,
  },
});
