// W27-E: one medal per commendation instead of one shared picture for all 27 (POLISH_AUDIT package E item 4).
// Drawn in code (src/art/procedural/medal.ts): the family sets the ribbon, shape and metal, the commendation its
// emblem, and a case's secret is a wax seal in that case's accent. Drop-in for `<Image source={MEDAL_ART} />`:
//
//   <CommendationMedal id={c.id} group={c.group} caseId={c.caseId} size={44} />                        earned
//   <CommendationMedal id={c.id} group={c.group} size={44} state={c.sealed ? 'sealed' : 'locked'} />  not yet
import { memo, useMemo } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import type { CommendationGroup } from '../../shared/api';
import { DrawnArt } from './fallback';
import { medalSvg, type MedalState } from './procedural/medal';

export { medalGroup, type MedalState } from './procedural/medal';

export const CommendationMedal = memo(function CommendationMedal({ id, group, caseId, state = 'earned', size = 52, style, label }: {
  id: string; group?: CommendationGroup; caseId?: string; state?: MedalState; size?: number; style?: StyleProp<ViewStyle>;
  /** read out when set (otherwise decorative: the row's own text names the commendation) */
  label?: string;
}) {
  const xml = useMemo(() => medalSvg(id, { group, caseId, state }), [id, group, caseId, state]);
  return <DrawnArt xml={xml} width={size} height={size} style={style} label={label} />;
});
