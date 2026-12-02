import { useEffect, useRef, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useDesk } from '../../../../src/state/desk';
import { Feature } from '../../../../src/features/desk/mount';
import { useFeatureAct, useFeatureT } from '../../../../src/features/desk/FeatureProps';

/** Notebook tab → src/features/notebook Notebook({ view, act, t }). */
export default function NotebookTab() {
  const view = useDesk((s) => s.view)!;
  const t = useFeatureT();
  const act = useFeatureAct({ haptics: false, toastFinds: true });
  // W23: `?open=<evidenceId>` (the board's "Open it in the notebook") opens that item's reader. The param is consumed
  // at once, so coming back to the tab later shows the notebook as the player left it; `n` re-opens the same item.
  const { open } = useLocalSearchParams<{ open?: string }>();
  const [openDoc, setOpenDoc] = useState<{ id: string; n: number } | undefined>(undefined);
  const n = useRef(0);
  useEffect(() => {
    if (!open) return;
    n.current += 1;
    setOpenDoc({ id: String(open), n: n.current });
    router.setParams({ open: undefined });
  }, [open]);
  return <Feature feature="notebook" exportName="Notebook" props={{ view, act, t, mode: 'browse' as const, openDoc }} />;
}
