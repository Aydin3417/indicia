// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { frozenWhenAway } from '../../../../src/components/Freeze';
import { useDesk } from '../../../../src/state/desk';
import { useT } from '../../../../src/i18n';
import { BoardScreen } from '../../../../src/features/board';

/** Board tab (W22) → src/features/board BoardScreen({ view, t }): the investigation as a corkboard. */
function BoardTab() {
  const view = useDesk((s) => s.view)!;
  const t = useT();
  return <BoardScreen view={view} t={t} />;
}

// W29-T: a tab that is not in front does not re-render on every view change (src/components/Freeze.tsx)
export default frozenWhenAway(BoardTab);
