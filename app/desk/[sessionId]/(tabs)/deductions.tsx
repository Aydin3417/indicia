// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { frozenWhenAway } from '../../../../src/components/Freeze';
import { useDesk } from '../../../../src/state/desk';
import { Feature } from '../../../../src/features/desk/mount';
import { useFeatureAct, useFeatureT } from '../../../../src/features/desk/FeatureProps';
import { View } from 'react-native';
import { DraftPanel } from '../../../../src/features/coop';
import { useDeepLink } from '../../../../src/features/desk/deepLink';

/** Deductions tab → src/features/deduction DeductionBook({ view, act, t }). */
function DeductionsTab() {
  const view = useDesk((s) => s.view)!;
  const t = useFeatureT();
  const act = useFeatureAct({ haptics: false, toastFinds: true });
  // W24: `?open=<deductionId>` (the board's "Open this question") scrolls the book to that question and marks it
  const focus = useDeepLink('open');
  const book = <Feature feature="deduction" exportName="DeductionBook" props={{ view, act, t, focus }} />;
  // co-op (wave 5): the team's pencilled-in drafts and suggestions sit above the book, folded by default
  if (!view.team) return book;
  return (
    <View style={{ flex: 1 }}>
      <DraftPanel view={view} />
      <View style={{ flex: 1 }}>{book}</View>
    </View>
  );
}

// W29-T: a tab that is not in front does not re-render on every view change (src/components/Freeze.tsx)
export default frozenWhenAway(DeductionsTab);
