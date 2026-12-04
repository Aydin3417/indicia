// W29-T: first, so every Text and TextInput gets the font-scale ceiling (src/features/a11y/fontScale.ts)
import '../src/features/a11y/fontScale';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { color } from '../src/theme/tokens';
import { usePrefs } from '../src/state/prefs';
import { useI18n } from '../src/i18n';
import { Toasts } from '../src/components/Toasts';
import { hydrateAssistLevel } from '../src/state/assist';
import { ReminderTaps } from '../src/notify/reminder';
import { Crash } from '../src/components/Crash';
import { FlightHost } from '../src/feel/flight';
import { KeepFileChoiceHost } from '../src/features/account/KeepFile';

/** W19-R: a render error shows a recover screen, never a white page (expo-router picks this export up). */
export const ErrorBoundary = Crash;

// Wave 10 (U1): no white first frame. Web: public/index.html paints the document charcoal before any JS; native:
// app.json's splash and root background are #111315, and this view keeps that colour until fonts and prefs load.

// Wave 7: Latin + Turkish subsets of the @expo-google-fonts files (scripts/subset-fonts.py, `npm run fonts`), same
// family names. 648 → 326 KB gzipped on the web first screen; characters outside the subset fall back to system fonts.
/* eslint-disable @typescript-eslint/no-require-imports */
const FONTS = {
  Newsreader_400Regular_Italic: require('../assets/fonts/Newsreader_400Regular_Italic.ttf'),
  Newsreader_500Medium: require('../assets/fonts/Newsreader_500Medium.ttf'),
  Newsreader_600SemiBold: require('../assets/fonts/Newsreader_600SemiBold.ttf'),
  IBMPlexSans_400Regular: require('../assets/fonts/IBMPlexSans_400Regular.ttf'),
  IBMPlexSans_500Medium: require('../assets/fonts/IBMPlexSans_500Medium.ttf'),
  IBMPlexSans_600SemiBold: require('../assets/fonts/IBMPlexSans_600SemiBold.ttf'),
  IBMPlexMono_400Regular: require('../assets/fonts/IBMPlexMono_400Regular.ttf'),
  IBMPlexMono_500Medium: require('../assets/fonts/IBMPlexMono_500Medium.ttf'),
};
/* eslint-enable @typescript-eslint/no-require-imports */

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function Root() {
  const [fontsLoaded, fontError] = useFonts(FONTS);
  const ready = usePrefs((s) => s.ready);
  const hydrate = usePrefs((s) => s.hydrate);
  const hydrateI18n = useI18n((s) => s.hydrate);
  const [langReady, setLangReady] = useState(false);

  useEffect(() => { hydrate(); hydrateAssistLevel().catch(() => undefined); }, [hydrate]);
  useEffect(() => { hydrateI18n().finally(() => setLangReady(true)); }, [hydrateI18n]);
  const loaded = (fontsLoaded || !!fontError) && ready && langReady;
  useEffect(() => { if (loaded) SplashScreen.hideAsync().catch(() => undefined); }, [loaded]);

  if (!loaded) return <View style={{ flex: 1, backgroundColor: color.bg }} />;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: color.bg }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: color.bg }, animation: 'fade' }} />
        {/* W28-S: objects that travel between places (case cover, suspect portrait, evidence) fly above every screen */}
        <FlightHost />
        <Toasts />
        {/* W32-S: the "two files" choice when a sign-in finds a sealed file (renders nothing until then) */}
        <KeepFileChoiceHost />
        {/* wave 13: a tapped "next cold case" reminder opens /daily (renders nothing; a no-op on the web) */}
        <ReminderTaps />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
