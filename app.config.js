// Dynamic Expo config on top of app.json (wave 10, code review H5). It only adds a guard: a release build must say
// where its API and sign-in live. Without EXPO_PUBLIC_API_URL a release used to fall back to localhost:8787 and every
// player would hit "cannot reach headquarters". Development (expo start, development EAS profile) is unaffected.
// Release = an EAS build whose profile is not "development", or INDICIA_RELEASE=1 for a local `expo export`.
module.exports = ({ config }) => {
  const profile = process.env.EAS_BUILD_PROFILE;
  const release = process.env.INDICIA_RELEASE === '1' || (!!profile && profile !== 'development');
  if (release) {
    const required = ['EXPO_PUBLIC_API_URL', 'EXPO_PUBLIC_SUPABASE_URL', 'EXPO_PUBLIC_SUPABASE_ANON_KEY'];
    const missing = required.filter((k) => !process.env[k]);
    if (missing.length) {
      throw new Error(`[indicia] release build without ${missing.join(', ')} — set them in the EAS profile (docs/GO_LIVE.md).`);
    }
    if (/localhost|127\.0\.0\.1/.test(process.env.EXPO_PUBLIC_API_URL)) {
      throw new Error('[indicia] release build pointed at a local EXPO_PUBLIC_API_URL.');
    }
  }
  return config;
};
