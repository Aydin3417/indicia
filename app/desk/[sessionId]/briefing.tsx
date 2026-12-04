// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../src/components/Crash';
import { router, useLocalSearchParams } from 'expo-router';
import { CaseBriefing } from '../../../src/components/Briefing';
import { useDesk } from '../../../src/state/desk';
import { usePrefs } from '../../../src/state/prefs';

/**
 * The case briefing. Shown once at the start; reachable from the Map tab.
 * Wave 10 (U1): the screen itself is the staged one-screen briefing in src/components/Briefing.tsx.
 */
export default function Briefing() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const view = useDesk((s) => s.view)!;
  const markBriefed = usePrefs((s) => s.markBriefed);
  const first = !usePrefs.getState().briefed.includes(sessionId!);

  const begin = () => {
    markBriefed(sessionId!);
    if (router.canGoBack()) router.back();
    else router.replace(`/desk/${sessionId}`);
  };

  return <CaseBriefing view={view} first={first} onBegin={begin} />;
}
