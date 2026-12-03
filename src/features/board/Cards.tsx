// W22: the things pinned to the board. Paper, photographs, manila tags and index cards, in ink — the same paper and
// ink as the notebook and the stamps (theme tokens), over the cork. Painted portraits and item pictures when the case
// has them; the ink bust / generic drawing otherwise (src/art).
import { memo, useEffect, type ReactNode } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import type { InvestigationView } from '../../../shared/api';
import { FaceCrop, PortraitPrint, ArtBox, useArtReady } from '../../art/components';
import { itemArt, itemMotif, sceneArt } from '../../art';
import { DrawnItem, PlanThumb } from '../../art/fallback';
import { useReduceMotion } from '../../feel/juice';
import type { Translate } from '../../i18n';
import { color, font } from '../../theme/tokens';
import { G, type Board, type BoardCard, type TimelineSlot } from './model';

/** W23: capitals in the board's language ("ŞÜPHELİ", not "ŞÜPHELI"; "DELİL", not "DELIL"). */
export const upper = (s: string, t: Translate) => s.toLocaleUpperCase(t('board.locale'));

const paper = '#E9E3D3';
const paperShade = '#D6CDB7';
const manila = '#CDB47F';
const indexCard = '#EFEBE0';
const rule = '#9DB3C7';
const margin = '#C9827A';
const pencil = '#6B675E';

/** A card "pins in": drops from a little above, a touch large, and settles. Reduce motion: a short fade. */
export function PinIn({ children, delay, animate }: { children: ReactNode; delay: number; animate: boolean }) {
  const reduce = useReduceMotion();
  const p = useSharedValue(animate ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    p.value = withDelay(delay, reduce
      ? withTiming(1, { duration: 180 })
      : withSpring(1, { damping: 11, stiffness: 170, mass: 0.8 }));
  }, [animate, delay, reduce, p]);
  const st = useAnimatedStyle(() => {
    if (!animate) return {};
    if (reduce) return { opacity: p.value };
    return {
      opacity: Math.min(1, p.value * 2),
      transform: [{ translateY: (1 - p.value) * -22 }, { scale: 1 + (1 - p.value) * 0.22 }],
    };
  });
  if (!animate) return <>{children}</>;
  return <Animated.View style={[StyleSheet.absoluteFill, st]}>{children}</Animated.View>;
}

/** A soft paper shadow under a card (drawn before it, so it never darkens the paper). */
export function CardShadow() {
  return <View style={s.shadow} pointerEvents="none" />;
}

function Stamp({ label, tint, rotate = -8, style, t }: { label: string; tint: string; rotate?: number; style?: object; t: Translate }) {
  return (
    <View style={[s.stamp, { borderColor: tint, transform: [{ rotate: `${rotate}deg` }] }, style]} pointerEvents="none">
      <Text style={[s.stampText, { color: tint }]} numberOfLines={1}>{upper(label, t)}</Text>
    </View>
  );
}

export const CardView = memo(function CardView({ card, view, t, victimLabel }: { card: BoardCard; view: InvestigationView; t: Translate; victimLabel: string }) {
  switch (card.kind) {
    case 'victim':
    case 'suspect': return <PortraitPin card={card} label={card.kind === 'victim' ? victimLabel : t('board.suspect')} t={t} />;
    case 'person': return <PersonPin card={card} t={t} />;
    case 'place': return <PlacePin card={card} view={view} t={t} />;
    case 'evidence': return <EvidencePin card={card} />;
    case 'fact': return <FactPin card={card} t={t} />;
    case 'deduction': return <DeductionPin card={card} t={t} />;
    case 'contradiction': return <ContradictionPin card={card} t={t} />;
  }
});

function PortraitPin({ card, label, t }: { card: BoardCard; label: string; t: Translate }) {
  const a = card.art!;
  const victim = card.kind === 'victim';
  return (
    <View style={[s.fill, s.photo]}>
      <View style={s.photoInner}>
        <PortraitPrint id={a.id} stage={a.stage} width={card.w - 16} height={card.h - 66} initials={a.initials} tone={a.tone} anchorY={0.4} />
        {victim ? <View style={s.victimBand} pointerEvents="none" /> : null}
      </View>
      <Text style={s.photoName} numberOfLines={1}>{card.title}</Text>
      <Text style={[s.photoRole, victim && { color: color.stamp }]} numberOfLines={1}>{upper(label, t)}{card.meta ? ` · ${card.meta}` : ''}</Text>
    </View>
  );
}

function PersonPin({ card, t }: { card: BoardCard; t: Translate }) {
  const a = card.art!;
  return (
    <View style={[s.fill, s.slip, { padding: 10 }]}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', marginTop: 8 }}>
        <FaceCrop id={a.id} size={48} initials={a.initials} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={s.handName} numberOfLines={2}>{card.title}</Text>
          <Text style={s.src} numberOfLines={1}>{upper(t('board.witness'), t)}</Text>
        </View>
      </View>
      {card.meta ? <Text style={[s.small, { marginTop: 6 }]} numberOfLines={2}>{card.meta}</Text> : null}
    </View>
  );
}

function PlatePicture({ view, id, w, h }: { view: InvestigationView; id: string; w: number; h: number }) {
  const ready = useArtReady();
  const scene = view.scenes.find((sc) => sc.locationId === id);
  const art = sceneArt(scene?.art);
  if (art) return ready ? <Image source={art.base.src} style={{ width: w, height: h }} resizeMode="cover" /> : <View style={{ width: w, height: h }} />;
  if (scene) return <PlanThumb scene={scene} width={w} height={h} />;
  return <View style={{ width: w, height: h, backgroundColor: '#2E2A24' }} />;
}

function PlacePin({ card, view, t }: { card: BoardCard; view: InvestigationView; t: Translate }) {
  return (
    <View style={[s.fill, s.photo]}>
      <View style={[s.photoInner, { height: 84 }]}>
        <PlatePicture view={view} id={card.ref} w={card.w - 16} h={84} />
      </View>
      <Text style={s.photoName} numberOfLines={1}>{card.title}</Text>
      <Text style={s.photoRole} numberOfLines={1}>{upper(t('board.place'), t)}</Text>
    </View>
  );
}

function EvidencePin({ card }: { card: BoardCard }) {
  const pic = itemArt(card.art?.id, card.art?.kind);
  return (
    <View style={[s.fill, s.tag]}>
      <View style={s.tagHole} />
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        {pic ? (
          <ArtBox art={pic.art} width={50} height={50} style={s.thumb} />
        ) : card.art?.id && itemMotif(card.art.id) ? (
          <DrawnItem id={card.art.id} width={50} height={50} style={s.thumb} />
        ) : (
          <View style={[s.thumb, { width: 50, height: 50, backgroundColor: '#B79E6A' }]} />
        )}
        <View style={{ flex: 1, minWidth: 0 }}>
          {card.tag ? <Text style={s.code} numberOfLines={1}>{card.tag}</Text> : null}
          <Text style={s.tagName} numberOfLines={3}>{card.title}</Text>
        </View>
      </View>
      {card.meta ? <Text style={[s.src, { marginTop: 6 }]} numberOfLines={1}>{card.meta}</Text> : null}
    </View>
  );
}

function FactPin({ card, t }: { card: BoardCard; t: Translate }) {
  return (
    <View style={[s.fill, s.slip]}>
      <View style={s.slipHead}>
        <Text style={s.src} numberOfLines={1}>{upper(t(`board.src.${card.source ?? 'start'}`), t)}{card.meta ? ` · ${card.meta}` : ''}</Text>
        {card.tag ? <Text style={s.time}>{card.tag}</Text> : null}
      </View>
      <Text style={s.factText} numberOfLines={4}>{card.title}</Text>
    </View>
  );
}

function DeductionPin({ card, t }: { card: BoardCard; t: Translate }) {
  const done = card.status === 'confirmed';
  return (
    <View style={[s.fill, s.index, !done && { backgroundColor: '#D9D4C6' }]}>
      {/* index card ruling: a red margin line and pale blue rules */}
      <View style={s.indexTop} />
      {[0, 1, 2, 3, 4].map((i) => <View key={i} style={[s.indexRule, { top: 40 + i * 19 }]} />)}
      <View style={s.indexMargin} />
      {done ? (
        <>
          <Text style={s.indexTitle} numberOfLines={1}>{upper(card.body ?? '', t)}</Text>
          <Text style={s.indexText} numberOfLines={4}>{card.title}</Text>
          <Stamp t={t} label={t('board.stamp.proven')} tint={color.stamp} rotate={-9} style={{ position: 'absolute', right: 8, bottom: 8 }} />
        </>
      ) : (
        <>
          <Text style={[s.indexTitle, { color: pencil }]} numberOfLines={1}>{upper(t('board.stamp.open'), t)}</Text>
          <Text style={[s.indexText, { color: pencil, fontFamily: font.serifItalic }]} numberOfLines={2}>{card.title}</Text>
          <Text style={s.query}>?</Text>
        </>
      )}
    </View>
  );
}

function ContradictionPin({ card, t }: { card: BoardCard; t: Translate }) {
  const broken = card.status === 'broken';
  return (
    <View style={[s.fill, s.slip, { backgroundColor: '#E2DACA' }]}>
      <Text style={[s.src, { marginTop: 12 }]} numberOfLines={1}>“ ”</Text>
      <Text style={s.lie} numberOfLines={4}>{card.title}</Text>
      <Stamp t={t} label={t(broken ? 'board.stamp.broken' : 'board.stamp.caught')} tint={broken ? color.stamp : '#7A5A2A'} rotate={-12} style={{ position: 'absolute', right: 6, bottom: 6 }} />
    </View>
  );
}

/** The timeline strip: a taut thread with time ticks, a slip per time. */
export const Timeline = memo(function Timeline({ board, t, dimmed }: { board: Board; t: Translate; dimmed: Set<string> | null }) {
  const rows = new Map<number, TimelineSlot[]>();
  for (const sl of board.timeline.slots) rows.set(sl.y, [...(rows.get(sl.y) ?? []), sl]);
  if (!board.timeline.slots.length) {
    return <Text style={[s.boardHand, { position: 'absolute', left: G.margin, top: board.timeline.y + 6, fontSize: 15 }]}>{t('board.timeline.empty')}</Text>;
  }
  return (
    <>
      {[...rows.entries()].map(([y, slots]) => (
        <View key={y} pointerEvents="none" style={{ position: 'absolute', left: G.margin - 12, top: y + 18, width: slots[slots.length - 1].x - G.margin + G.slotW, height: 2, backgroundColor: '#B4492E', opacity: 0.8 }} />
      ))}
      {board.timeline.slots.map((sl) => {
        const first = sl.facts[0];
        const dim = dimmed && !sl.facts.some((f) => !dimmed.has(f.card));
        return (
          <View key={sl.time} style={{ position: 'absolute', left: sl.x, top: sl.y, width: G.slotW - 10, height: G.slotH, opacity: dim ? 0.3 : 1 }}>
            <View style={s.tick} />
            <Text style={s.tickTime}>{sl.time}</Text>
            <View style={s.tlSlip}>
              <Text style={s.tlText} numberOfLines={4}>{first.text}</Text>
              {sl.facts.length > 1 ? <Text style={s.tlMore}>{t('board.more', { n: sl.facts.length - 1 })}</Text> : null}
            </View>
          </View>
        );
      })}
    </>
  );
});

const s = StyleSheet.create({
  fill: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 },
  shadow: {
    position: 'absolute', left: 3, top: 5, right: -3, bottom: -6, backgroundColor: 'rgba(0,0,0,0.42)', borderRadius: 2,
  },
  photo: { backgroundColor: '#ECE6D8', padding: 8, paddingTop: 16, borderRadius: 1 },
  photoInner: { overflow: 'hidden', backgroundColor: '#2A2622', borderWidth: StyleSheet.hairlineWidth, borderColor: '#00000055' },
  victimBand: { position: 'absolute', left: -20, right: -20, top: 10, height: 10, backgroundColor: '#1E1D1B', opacity: 0.75, transform: [{ rotate: '-28deg' }] },
  photoName: { fontFamily: font.serifItalic, fontSize: 17, lineHeight: 21, color: color.ink, marginTop: 6 },
  photoRole: { fontFamily: font.mono, fontSize: 8.5, letterSpacing: 1, color: color.inkDim },
  slip: { backgroundColor: paper, padding: 9, paddingTop: 4, borderRadius: 1, borderBottomWidth: 2, borderBottomColor: paperShade },
  slipHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, gap: 6 },
  src: { fontFamily: font.mono, fontSize: 8, letterSpacing: 0.8, color: color.inkDim, flexShrink: 1 },
  time: { fontFamily: font.monoMedium, fontSize: 10, color: color.stamp },
  factText: { fontFamily: font.serif, fontSize: 12.5, lineHeight: 15.5, color: color.ink, marginTop: 3 },
  small: { fontFamily: font.sans, fontSize: 10.5, lineHeight: 13, color: color.inkDim },
  handName: { fontFamily: font.serifItalic, fontSize: 15, lineHeight: 18, color: color.ink },
  tag: { backgroundColor: manila, padding: 8, borderRadius: 3, borderTopLeftRadius: 14, borderTopRightRadius: 14 },
  tagHole: { position: 'absolute', top: 5, alignSelf: 'center', left: '50%', marginLeft: -4, width: 8, height: 8, borderRadius: 4, borderWidth: 1.5, borderColor: '#8D7442', backgroundColor: '#2B2119' },
  thumb: { borderWidth: 1, borderColor: '#8D744288', backgroundColor: '#B79E6A' },
  code: { fontFamily: font.monoMedium, fontSize: 9.5, letterSpacing: 1, color: '#5A3B12' },
  tagName: { fontFamily: font.serifBold, fontSize: 12.5, lineHeight: 15, color: color.ink, marginTop: 1 },
  index: { backgroundColor: indexCard, padding: 12, paddingLeft: 22, borderRadius: 1, overflow: 'hidden' },
  indexTop: { position: 'absolute', left: 0, right: 0, top: 33, height: 1.5, backgroundColor: margin, opacity: 0.8 },
  indexRule: { position: 'absolute', left: 0, right: 0, height: 1, backgroundColor: rule, opacity: 0.55 },
  indexMargin: { position: 'absolute', left: 14, top: 0, bottom: 0, width: 1, backgroundColor: margin, opacity: 0.5 },
  indexTitle: { fontFamily: font.mono, fontSize: 9, letterSpacing: 0.8, color: color.inkDim, marginTop: 4 },
  indexText: { fontFamily: font.serif, fontSize: 14, lineHeight: 19, color: color.ink, marginTop: 9, paddingRight: 4 },
  query: { position: 'absolute', right: 14, bottom: 2, fontFamily: font.serifItalic, fontSize: 40, color: '#8C877C' },
  lie: {
    fontFamily: font.serifItalic, fontSize: 12.5, lineHeight: 16, color: '#3C3A35', marginTop: 2,
    textDecorationLine: 'line-through', textDecorationColor: color.stamp, textDecorationStyle: 'solid',
  },
  stamp: { borderWidth: 2, paddingHorizontal: 6, paddingVertical: 1, borderRadius: 2, backgroundColor: 'rgba(233,227,211,0.35)' },
  stampText: { fontFamily: font.monoMedium, fontSize: 10, letterSpacing: 1.6 },
  boardHand: { fontFamily: font.serifItalic, color: '#E9DCC0', opacity: 0.85 },
  tick: { position: 'absolute', left: 10, top: 12, width: 2, height: 14, backgroundColor: '#B4492E' },
  tickTime: { position: 'absolute', left: 16, top: 0, fontFamily: font.monoMedium, fontSize: 12, color: '#F0D9A8' },
  tlSlip: { position: 'absolute', left: 0, right: 0, top: 30, bottom: 0, backgroundColor: paper, padding: 7, borderRadius: 1, borderBottomWidth: 2, borderBottomColor: paperShade },
  tlText: { fontFamily: font.serif, fontSize: 11.5, lineHeight: 14, color: color.ink },
  tlMore: { position: 'absolute', right: 6, bottom: 4, fontFamily: font.mono, fontSize: 8.5, color: color.stamp },
});

export const boardStyles = s;
