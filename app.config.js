// Dynamic Expo config on top of app.json (wave 10, code review H5). It only adds a guard: a release build must say
// where its API and sign-in live. Without EXPO_PUBLIC_API_URL a release used to fall back to localhost:8787 and every
// player would hit "cannot reach headquarters". Development (expo start, development EAS profile) is unaffected.
// Release = an EAS build whose profile is not "development", or INDICIA_RELEASE=1 for a local `expo export`.
//
// W29-R: the production profile (the one that goes to the stores) must also carry the RevenueCat public SDK key for
// its platform and the share URL. Without the key the app falls back to the test store (src/purchases/index.native.ts)
// and nobody can buy Plus; without the share URL shared cards point at a placeholder. The values live in the EAS
// "production" environment (docs/RELEASE_CHECKLIST.md), never in the repo.
module.exports = ({ config }) => {
  const profile = process.env.EAS_BUILD_PROFILE;
  const release = process.env.INDICIA_RELEASE === '1' || (!!profile && profile !== 'development');
  if (release) {
    const required = ['EXPO_PUBLIC_API_URL', 'EXPO_PUBLIC_SUPABASE_URL', 'EXPO_PUBLIC_SUPABASE_ANON_KEY'];
    if (profile === 'production') {
      const platform = process.env.EAS_BUILD_PLATFORM;
      if (platform !== 'android') required.push('EXPO_PUBLIC_REVENUECAT_IOS_KEY');
      if (platform !== 'ios') required.push('EXPO_PUBLIC_REVENUECAT_ANDROID_KEY');
      required.push('EXPO_PUBLIC_SHARE_URL');
    }
    const missing = required.filter((k) => !process.env[k]);
    if (missing.length) {
      throw new Error(`[indicia] release build without ${missing.join(', ')} — set them in the EAS profile (docs/RELEASE_CHECKLIST.md).`);
    }
    if (/localhost|127\.0\.0\.1/.test(process.env.EXPO_PUBLIC_API_URL)) {
      throw new Error('[indicia] release build pointed at a local EXPO_PUBLIC_API_URL.');
    }
    if (profile === 'production') {
      for (const k of ['EXPO_PUBLIC_REVENUECAT_IOS_KEY', 'EXPO_PUBLIC_REVENUECAT_ANDROID_KEY']) {
        // RevenueCat test-store keys start with test_, secret keys with sk_; a store build needs the public appl_/goog_ key
        if (/^(test_|sk_)/.test(process.env[k] ?? '')) throw new Error(`[indicia] production build with a RevenueCat test or secret key in ${k}.`);
      }
    }
  }
  return config;
};
