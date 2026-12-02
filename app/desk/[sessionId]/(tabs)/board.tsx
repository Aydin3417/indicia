import { useDesk } from '../../../../src/state/desk';
import { useT } from '../../../../src/i18n';
import { BoardScreen } from '../../../../src/features/board';

/** Board tab (W22) → src/features/board BoardScreen({ view, t }): the investigation as a corkboard. */
export default function BoardTab() {
  const view = useDesk((s) => s.view)!;
  const t = useT();
  return <BoardScreen view={view} t={t} />;
}
