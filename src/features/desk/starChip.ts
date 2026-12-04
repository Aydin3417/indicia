// What the Clock star chip in the desk strip says (W15-U, PLAYTEST_V7 friction 1). React-free: starChip.test.ts.
// Two short lines instead of the cryptic "★ G2 13:00": a small caption for *when* ("2. GÜN" / "DAY 2" / "TODAY"),
// and the time itself under it ("★ 13:00").
import type { ClockView } from '../../../shared/api';
import { fmtMinutesCompact } from '../../i18n/duration';

type Translate = (key: string, vars?: Record<string, string | number>) => string;
type Star = NonNullable<ClockView['clockStar']>;

export function starChipParts(t: Translate, star: Star, day: number): { caption?: string; main: string } {
  const glyph = star.state === 'lost' ? '☆' : '★';
  if (star.state === 'won') return { main: `${glyph} ✓` };
  if (star.state === 'lost') return { main: `${glyph} —` };
  // co-op counts the star in work time, not on the wall clock. W31 (RC1-05): compact ("★ 2 h 30"), or the time left
  // beside the clock had 7 px and showed "4"
  if (star.work !== undefined) return { caption: t('w15.star.work'), main: `${glyph} ${fmtMinutesCompact(t, star.work)}` };
  const caption = star.by.day === day ? t('w15.star.today') : t('w15.star.day', { d: star.by.day });
  return { caption, main: `${glyph} ${star.by.label}` };
}
