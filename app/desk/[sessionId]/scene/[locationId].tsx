// W29-T: a render error here shows the NOT ON FILE card for this screen only (the rest of the app stays up)
export { Crash as ErrorBoundary } from '../../../../src/components/Crash';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useDesk } from '../../../../src/state/desk';
import { usePrefs } from '../../../../src/state/prefs';
import { Feature } from '../../../../src/features/desk/mount';
import { useSceneAct, useFeatureT } from '../../../../src/features/desk/FeatureProps';
import { color } from '../../../../src/theme/tokens';
import { useDeepLink } from '../../../../src/features/desk/deepLink';

/** Full-screen scene → src/features/scene SceneScreen({ view, locationId, act, onExit, t, idleAssist, haptics }). */
export default function SceneMode() {
  const { sessionId, locationId } = useLocalSearchParams<{ sessionId: string; locationId: string }>();
  const view = useDesk((s) => s.view)!;
  const t = useFeatureT();
  const act = useSceneAct();
  const idleAssist = usePrefs((s) => s.idleAssist);
  const haptics = usePrefs((s) => s.haptics);
  // W24: `?zone=<zoneId>` (the board's "Open the close-up") opens that spot's close-up, if it was already examined
  const openZone = useDeepLink('zone');
  const onExit = () => (router.canGoBack() ? router.back() : router.replace(`/desk/${sessionId}`));
  return (
    <View style={{ flex: 1, backgroundColor: color.bg }}>
      <Feature feature="scene" exportName="SceneScreen" onBack={onExit} props={{ view, locationId: locationId!, act, onExit, t, idleAssist, haptics, openZone }} />
    </View>
  );
}
