// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { frozenWhenAway } from '../../../../src/components/Freeze';
import { useDesk } from '../../../../src/state/desk';
import { Feature } from '../../../../src/features/desk/mount';
import { useFeatureAct, useFeatureT } from '../../../../src/features/desk/FeatureProps';
import { useDeepLink } from '../../../../src/features/desk/deepLink';

/** Notebook tab → src/features/notebook Notebook({ view, act, t }). */
function NotebookTab() {
  const view = useDesk((s) => s.view)!;
  const t = useFeatureT();
  const act = useFeatureAct({ haptics: false, toastFinds: true });
  // W23: `?open=<evidenceId>` (the board's "Open it in the notebook") opens that item's reader. The param is consumed
  // at once, so coming back to the tab later shows the notebook as the player left it; `n` re-opens the same item.
  const openDoc = useDeepLink('open');
  return <Feature feature="notebook" exportName="Notebook" props={{ view, act, t, mode: 'browse' as const, openDoc }} />;
}

// W29-T: a tab that is not in front does not re-render on every view change (src/components/Freeze.tsx)
export default frozenWhenAway(NotebookTab);
