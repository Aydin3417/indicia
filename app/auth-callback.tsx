// W32-S: where the Google sign-in browser returns (indicia://auth-callback?code=…). expo-web-browser's auth session
// reads that URL itself (src/features/account/device.native.ts); on Android the same deep link also reaches the router,
// so this route just steps back to where the player was. Nothing is read from the URL here.
import { useEffect } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { color } from '../src/theme/tokens';

WebBrowser.maybeCompleteAuthSession();

export default function AuthCallback() {
  useEffect(() => {
    const id = setTimeout(() => {
      if (router.canGoBack()) router.back();
      else router.replace('/hq');
    }, 0);
    return () => clearTimeout(id);
  }, []);
  return <View style={{ flex: 1, backgroundColor: color.bg }} />;
}
