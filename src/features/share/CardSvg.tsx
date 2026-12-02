// Wave 19, stream S: draws a card's ops (layout.ts) with react-native-svg. The on-screen preview on every platform,
// and on iOS / Android the source of the shared PNG (Svg#toDataURL, no capture library needed).
import { forwardRef } from 'react';
import type { ImageSourcePropType } from 'react-native';
import Svg, { Circle, Defs, G, Image as SvgImage, Line, LinearGradient, Path, Rect, Stop, SvgXml, Text as SvgText } from 'react-native-svg';
import { CARD_SIZE, starPath, type CardFormat, type Op } from './layout';
import { FAMILY } from './families';
const ANCHOR = { left: 'start', center: 'middle', right: 'end' } as const;

export const CardSvg = forwardRef<Svg, { ops: Op[]; format: CardFormat; width: number; cover?: ImageSourcePropType; coverXml?: string; label: string }>(
  function CardSvg({ ops, format, width, cover, coverXml, label }, ref) {
    const { w, h } = CARD_SIZE[format];
    const grads = ops.filter((o): o is Extract<Op, { k: 'vgrad' }> => o.k === 'vgrad');
    return (
      <Svg ref={ref} width={width} height={(width * h) / w} viewBox={`0 0 ${w} ${h}`} accessibilityLabel={label} accessible>
        <Defs>
          {grads.map((g) => (
            <LinearGradient key={g.id} id={`g-${g.id}`} x1="0" y1="0" x2="0" y2="1">
              {g.stops.map((s, i) => <Stop key={i} offset={s.o} stopColor={s.c} stopOpacity={s.a} />)}
            </LinearGradient>
          ))}
        </Defs>
        {ops.map((o, i) => {
          switch (o.k) {
            case 'rect': {
              const el = <Rect key={i} x={o.x} y={o.y} width={o.w} height={o.h} rx={o.rx} fill={o.fill ?? 'none'} stroke={o.stroke} strokeWidth={o.sw} opacity={o.opacity} />;
              return o.rot ? <G key={i} transform={`rotate(${o.rot} ${o.x + o.w / 2} ${o.y + o.h / 2})`}>{el}</G> : el;
            }
            case 'vgrad':
              return <Rect key={i} x={o.x} y={o.y} width={o.w} height={o.h} fill={`url(#g-${o.id})`} />;
            case 'cover':
              // W20-A: a drawn cover is nested as SVG (an <image> of an SVG data URI does not draw on native)
              if (coverXml) return <G key={i} opacity={o.opacity}><SvgXml xml={coverXml} x={o.x} y={o.y} width={o.w} height={o.h} /></G>;
              return cover ? <SvgImage key={i} href={cover} x={o.x} y={o.y} width={o.w} height={o.h} preserveAspectRatio="xMidYMid slice" opacity={o.opacity} /> : null;
            case 'text': {
              const el = (
                <SvgText key={i} x={o.x} y={o.y} fontFamily={FAMILY[o.font]} fontSize={o.size} fill={o.fill} textAnchor={ANCHOR[o.align ?? 'left']} letterSpacing={o.ls} opacity={o.opacity}>
                  {o.text}
                </SvgText>
              );
              return o.rot ? <G key={i} transform={`rotate(${o.rot} ${o.x} ${o.y})`}>{el}</G> : el;
            }
            case 'star':
              return <Path key={i} d={starPath(o.cx, o.cy, o.r)} fill={o.fill ?? 'none'} stroke={o.stroke} strokeWidth={o.sw} strokeLinejoin="round" />;
            case 'circle':
              return <Circle key={i} cx={o.cx} cy={o.cy} r={o.r} fill={o.fill} />;
            case 'line':
              return <Line key={i} x1={o.x1} y1={o.y1} x2={o.x2} y2={o.y2} stroke={o.stroke} strokeWidth={o.sw} opacity={o.opacity} strokeLinecap="round" />;
            default:
              return null;
          }
        })}
      </Svg>
    );
  },
);
