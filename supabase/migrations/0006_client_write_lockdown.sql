-- W29-M: defence in depth for entitlements and quotas. Every write goes through the `api` Edge Function with the
-- service role (the app never talks to PostgREST: src/api/auth.ts uses Auth only). Row level security already denies
-- writes that have no policy, but RLS does not apply to TRUNCATE, and a future permissive policy must not open
-- plus_until, quotas or rate limits to a player's own token. So the client roles lose every write privilege here;
-- the one column grant they had (renaming yourself) is given back.

revoke insert, update, delete, truncate, references, trigger on all tables in schema public from anon, authenticated;
grant update (display_name, onboarded) on public.user_profiles to authenticated;

-- tables created later start the same way
alter default privileges in schema public revoke insert, update, delete, truncate, references, trigger on tables from anon, authenticated;
