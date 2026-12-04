// W31-D: "What really happened" as a reconstruction. The night is laid out as typed slips pinned down a red thread,
// one beat per tap: when (typed stamp), where (the place's plate), who (faces), what (two or three typed lines) and the
// clues that proved it — ticked if this session found them, marked in red pencil if it missed them. The culprit's
// motive lands last, on a manila slip with the stamp. Skippable ("Show it all"); reduce motion: no slide, no tilt.
import { useEffect, useMemo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import type { DebriefBeat, InvestigationView } from '../../../shared/api';
import { FaceCrop, useArtReady } from '../../art/components';
import { sceneArt } from '../../art';
import { useReduceMotion } from '../../feel/juice';
import { RubberStamp } from '../../components/paper';
import { Icon } from '../../components/Icon';
import { playSound } from '../../sound';
import { color, font, material, space } from '../../theme/tokens';
import { feel, fmt } from '../deduction/kit';
import type { Translate } from '../deduction/types';
import { Grain, M } from './material';

/** the red string the slips hang on (on the dark desk) */
const THREAD = '#8E2F2F';
/** pencil-green tick on paper (the room sheet's "present" green) */
const TICK = '#35553A';

export function clueTally(beats: DebriefBeat[]) {
  const all = beats.flatMap((b) => b.clues);
  return { found: all.filter((c) => c.found).length, total: all.length };
}

/**
 * The beats revealed so far (`shown`), the newest last. `quiet`: shown in one go (skip, or a return visit), no sounds.
 */
export function Reconstruction({ view, beats, shown, quiet, t }: {
  view: InvestigationView; beats: DebriefBeat[]; shown: number; quiet: boolean; t: Translate;
}) {
  return (
    <View style={s.wrap} testID="recon">
      {/* the thread runs the length of what is revealed */}
      <View style={s.thread} pointerEvents="none" />
      {beats.slice(0, shown).map((b, i) => (
        <BeatSlip key={i} view={view} beat={b} index={i} total={beats.length} quiet={quiet} t={t} />
      ))}
    </View>
  );
}

function BeatSlip({ view, beat, index, total, quiet, t }: {
  view: InvestigationView; beat: DebriefBeat; index: number; total: number; quiet: boolean; t: Translate;
}) {
  const reduce = useReduceMotion();
  const p = useSharedValue(quiet ? 1 : 0);
  // a small, fixed tilt per slip, so the column reads as paper pinned by hand
  const tilt = useMemo(() => (beat.motive ? -0.6 : [0.5, -0.4, 0.3, -0.5, 0.4][index % 5]), [beat.motive, index]);
  useEffect(() => {
    if (quiet) return;
    p.value = withTiming(1, { duration: reduce ? 160 : 380, easing: Easing.out(Easing.cubic) });
    if (!beat.motive) { playSound('carriage', 0.6); feel('light'); }
  }, [quiet, reduce, p, beat.motive]);
  const st = useAnimatedStyle(() => (reduce
    ? { opacity: p.value }
    : { opacity: p.value, transform: [{ translateY: (1 - p.value) * 18 }, { rotate: `${tilt + (1 - p.value) * 1.6}deg` }] }));

  const ready = useArtReady();
  const scene = beat.place ? view.scenes.find((sc) => sc.locationId === beat.place!.id) : undefined;
  const plate = sceneArt(scene?.art);
  const faceOf = (id: string) => view.suspects.find((x) => x.id === id);
  const label = `${beat.time}. ${beat.place ? `${beat.place.name}. ` : ''}${beat.text} ${beat.clues.map((c) => `${c.label}: ${c.found ? t('finale.recon.found') : t('finale.recon.missed')}`).join('. ')}`;

  return (
    <Animated.View style={[s.row, st]} testID={`recon-beat-${index}`} accessible accessibilityLabel={label}>
      <View style={s.pinCol}>
        <View style={[s.pin, beat.motive && s.pinMotive]} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={s.stampRow}>
          <Text style={[s.time, beat.motive && { color: color.amber }]}>{beat.time}</Text>
          <Text style={s.count}>{fmt(t('finale.recon.count'), { n: index + 1, total })}</Text>
        </View>
        <View style={[s.slip, beat.motive && s.slipMotive]}>
          <Grain seed={index * 5 + 2} />
          {plate && !beat.motive ? (
            <View style={s.plate}>
              {ready ? <Image source={plate.base.src} style={StyleSheet.absoluteFill} resizeMode="cover" accessibilityIgnoresInvertColors /> : null}
              <View style={s.plateTag}><Text style={s.plateTagText} numberOfLines={1}>{beat.place!.name}</Text></View>
            </View>
          ) : beat.place && !beat.motive ? (
            <Text style={s.placeLine} numberOfLines={1}>{beat.place.name}</Text>
          ) : null}
          {beat.motive ? (
            <View style={s.motiveHead}>
              {beat.who[0] ? <FaceCrop id={beat.who[0].id} size={58} initials={faceOf(beat.who[0].id)?.initials} tone={faceOf(beat.who[0].id)?.portraitTone} /> : null}
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={s.motiveName}>{beat.who[0]?.name}</Text>
              </View>
              <RubberStamp
                label={t('finale.recon.motive')} tone="red" rotate={-8} animate={!quiet} delay={reduce ? 0 : 420}
                onLanded={() => feel('land')}
              />
            </View>
          ) : beat.who.length ? (
            <View style={s.faces}>
              {beat.who.slice(0, 3).map((w) => (
                <View key={w.id} style={s.face}>
                  <FaceCrop id={w.id} size={30} initials={faceOf(w.id)?.initials} tone={faceOf(w.id)?.portraitTone} />
                  <Text style={s.faceName} numberOfLines={1}>{w.name}</Text>
                </View>
              ))}
            </View>
          ) : null}
          <Text style={[s.text, beat.motive && s.textMotive]}>{beat.text}</Text>
          {beat.clues.length ? (
            <View style={s.clues}>
              {beat.clues.map((c, j) => <ClueLine key={j} found={c.found} label={c.label} delay={quiet ? 0 : (reduce ? 0 : 300) + j * 160} quiet={quiet} t={t} />)}
            </View>
          ) : null}
        </View>
      </View>
    </Animated.View>
  );
}

/** found: a ticked box in pencil green; missed: a red-pencil stroke in the margin and the label in red pencil */
function ClueLine({ found, label, delay, quiet, t }: { found: boolean; label: string; delay: number; quiet: boolean; t: Translate }) {
  const p = useSharedValue(quiet ? 1 : 0);
  useEffect(() => {
    if (quiet) return;
    p.value = withDelay(delay, withTiming(1, { duration: 220 }));
    if (!found) return;
    const id = setTimeout(() => playSound('tick', 0.5), delay + 60);
    return () => clearTimeout(id);
  }, [quiet, delay, found, p]);
  const mark = useAnimatedStyle(() => ({ opacity: p.value, transform: [{ scale: 0.6 + p.value * 0.4 }] }));
  return (
    <View style={s.clue}>
      <Animated.View style={[found ? s.box : s.miss, mark]}>
        {found ? <Icon name="check" size={12} tint={TICK} weight={2.4} /> : <View style={s.missStroke} />}
      </Animated.View>
      <Text style={[s.clueText, !found && { color: material.redPencil }]}>
        {label}
        {found ? null : <Text style={s.missedTag}>{`  ${t('finale.recon.missed')}`}</Text>}
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { marginTop: space.lg, paddingBottom: space.sm },
  thread: { position: 'absolute', left: 10, top: 10, bottom: 18, width: 1.5, backgroundColor: THREAD, opacity: 0.8 },
  row: { flexDirection: 'row', marginBottom: space.lg },
  pinCol: { width: 22, alignItems: 'flex-start', paddingTop: 3 },
  pin: { width: 13, height: 13, borderRadius: 7, marginLeft: 4, backgroundColor: '#A13A33', borderWidth: 1.5, borderColor: '#E6B8A6' },
  pinMotive: { backgroundColor: color.amber, borderColor: '#F4DFAE' },
  stampRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: space.sm, marginBottom: 6 },
  // on the dark desk: red is burgundyBright (STYLE_KIT)
  time: { fontFamily: font.monoMedium, fontSize: 12, letterSpacing: 1.2, color: color.burgundyBright, flexShrink: 1 },
  count: { fontFamily: font.mono, fontSize: 10.5, letterSpacing: 0.8, color: color.textFaint },
  slip: {
    backgroundColor: color.paper, borderRadius: 2, padding: space.md, paddingTop: space.md, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 6, shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  slipMotive: { backgroundColor: M.manila, borderWidth: StyleSheet.hairlineWidth, borderColor: M.manilaEdge },
  plate: { height: 96, marginHorizontal: -space.md, marginTop: -space.md, marginBottom: space.sm, backgroundColor: '#2E2A24', overflow: 'hidden' },
  plateTag: { position: 'absolute', left: space.sm, bottom: space.sm, maxWidth: '86%', backgroundColor: color.paper, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 1, transform: [{ rotate: '-1deg' }] },
  plateTagText: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 0.4, color: material.typed },
  placeLine: { fontFamily: font.monoMedium, fontSize: 10.5, letterSpacing: 0.6, color: color.stamp, marginBottom: 6 },
  faces: { flexDirection: 'row', flexWrap: 'wrap', gap: space.md, marginBottom: 8 },
  face: { flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: '100%' },
  faceName: { fontFamily: font.serifItalic, fontSize: 14, color: color.ink, flexShrink: 1 },
  motiveHead: { flexDirection: 'row', alignItems: 'center', gap: space.md, marginBottom: space.sm },
  motiveName: { fontFamily: font.serif, fontSize: 19, lineHeight: 24, color: color.ink },
  text: { fontFamily: font.mono, fontSize: 13, lineHeight: 20, color: material.typed },
  textMotive: { fontFamily: font.serif, fontSize: 16.5, lineHeight: 24, color: color.ink },
  clues: { marginTop: space.sm, paddingTop: space.sm, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(30,29,27,0.25)', gap: 6 },
  clue: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
  box: { width: 15, height: 15, marginTop: 2, borderWidth: 1.2, borderColor: TICK, borderRadius: 2, alignItems: 'center', justifyContent: 'center' },
  miss: { width: 15, height: 18, justifyContent: 'center' },
  missStroke: { height: 2, width: 14, backgroundColor: material.redPencil, borderRadius: 1, transform: [{ rotate: '-14deg' }] },
  clueText: { flex: 1, fontFamily: font.sans, fontSize: 13.5, lineHeight: 19, color: color.ink },
  missedTag: { fontFamily: font.serifItalic, fontSize: 13, color: material.redPencil },
});
