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

function costLine(t: Translate, o: NightForkView['options'][number], dayStart: string | undefined): string[] {
  const out: string[] = [];
  out.push(o.minutes > 0 ? t('night.fork.minutes', { time: fmtMinutes(t, o.minutes) }) : t('night.fork.free'));
  if (o.lab) out.push(t('night.fork.lab', { name: o.lab.name, at: clockAfter(dayStart, o.lab.minutes) ?? fmtMinutes(t, o.lab.minutes) }));
  return out;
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

  // the option chosen while this card is on screen gets its AUTHORISED stamp landing; a settled one shows it inked
  const justChose = useRef<string | null>(null);
  const choose = async (optionId: string) => {
    tap();
    haptic('land');
    justChose.current = optionId;
    const r = await run(`fork:${optionId}`, 'night-choice', { optionId });
    if (r?.event?.message) toast({ title: t('night.fork.toastTitle'), text: r.event.message, tone: 'neutral' });
  };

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
                  <Text style={s.tgBody}>{o.text}</Text>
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
  default: { ...hand, fontSize: 14, lineHeight: 19, marginTop: space.sm, color: M.pencilRed },
  waiting: {
    flexDirection: 'row', alignItems: 'center', gap: space.md, marginTop: space.lg, padding: space.md,
    borderRadius: radius.md, borderWidth: 1, borderColor: color.amber, backgroundColor: color.surface,
  },
});
