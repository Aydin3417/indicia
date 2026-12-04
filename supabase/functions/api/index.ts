// Supabase Edge Function (Deno) — the only place that holds the service role and the AI key.
// `npm run sync:functions` copies server/ + shared/ into ./_shared before `supabase functions deploy api`
// (docs/GO_LIVE.md). JWT checking by the platform is off for this function (supabase/config.toml): it verifies the
// Supabase access token itself (server/http/auth.ts, JWKS) and the RevenueCat webhook carries no JWT.
// NOTE: not yet deployed against a live project.
import { createApp } from '../_shared/server/http/app.ts';
import { supabaseUserDeleter } from '../_shared/server/http/auth.ts';
import { appleRevokerFromEnv } from '../_shared/server/http/apple.ts';
import { GameService } from '../_shared/server/service.ts';
import { SupabaseStore } from '../_shared/server/store/supabaseStore.ts';
import { gatewayFromEnv } from '../_shared/server/ai/gateway.ts';
import { billingFromEnv } from '../_shared/server/billing.ts';
import { analyticsFromEnv } from '../_shared/server/analytics.ts';

const env = Deno.env.toObject();
const store = new SupabaseStore(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const service = new GameService(store, gatewayFromEnv(env), {
  billing: billingFromEnv(env, false),
  analytics: analyticsFromEnv(env, false),
  deleteAuthUser: supabaseUserDeleter(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY),
  // W32-S: APPLE_TEAM_ID / APPLE_KEY_ID / APPLE_PRIVATE_KEY / APPLE_CLIENT_ID (docs/GO_LIVE.md §2.5); unset = no revoke
  revokeApple: appleRevokerFromEnv(env) ?? undefined,
});
const app = createApp(service, {
  allowDevAuth: false,
  supabaseUrl: env.SUPABASE_URL,
  supabaseAnonKey: env.SUPABASE_ANON_KEY,
  // legacy HS256 projects only; new projects sign with asymmetric keys published at /auth/v1/.well-known/jwks.json
  jwtSecret: env.SUPABASE_JWT_SECRET || undefined,
  // the public issuer when the function reaches Auth through an internal URL (local `supabase start`: '*' or
  // http://127.0.0.1:54321/auth/v1)
  issuer: env.INDICIA_JWT_ISSUER || undefined,
}, '/api');

Deno.serve(app.fetch);
