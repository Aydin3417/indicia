-- Wave 11 (stream D): the daily cold case.
-- * daily_plays: one row per player per Istanbul calendar day. The primary key is what keeps a replay of the same day
--   from counting twice; streaks are derived from these rows by the server (server/cold/judge.ts), never stored.
-- * Saves are compare-and-swap on `rev` through PostgREST (insert … ignore duplicates / update … where rev = n), the
--   same contract as session_state.rev; see SupabaseStore.saveDailyPlay.
-- * The cold cases themselves (and their answers) are server code (server/cold/), not rows: nothing to seed.
-- * Only the service role (Edge Function) touches the table: RLS on, no client policies.
-- * delete_player() also erases the player's daily plays (H6).

create table if not exists public.daily_plays (
  user_id    uuid not null references auth.users(id) on delete cascade,
  day        date not null,
  number     int  not null check (number >= 1),
  case_id    text not null,
  picks      jsonb not null default '[]',
  solved     boolean not null default false,
  failed     boolean not null default false,
  proof      text,
  started_at timestamptz not null default now(),
  ended_at   timestamptz,
  rev        int not null default 1,
  primary key (user_id, day),
  check (not (solved and failed))
);
create index if not exists daily_plays_day_idx on public.daily_plays(day);
alter table public.daily_plays enable row level security;
-- Deliberately NO client policies: plays are read and written through the API only.

-- account deletion: as in 0004, plus the daily plays
create or replace function public.delete_player(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from public.session_players where user_id = p_user;
  delete from public.game_sessions where owner_id = p_user;
  delete from public.case_results where user_id = p_user;
  delete from public.usage_quotas where user_id = p_user;
  delete from public.ai_usage_logs where user_id = p_user;
  delete from public.daily_plays where user_id = p_user;
  delete from public.rate_limits where key like '%:' || p_user::text;
  delete from public.user_profiles where user_id = p_user;
end $$;
revoke all on function public.delete_player(uuid) from public, anon, authenticated;

-- operator reporting: plays and solves per cold-case day (RLS keeps clients out of the table underneath)
create or replace view public.daily_cold_case_stats with (security_invoker = true) as
  select day, number, case_id,
         count(*)                                         as plays,
         count(*) filter (where solved)                   as solved,
         count(*) filter (where failed)                   as failed,
         round(avg(jsonb_array_length(picks)) filter (where solved), 2) as avg_picks_when_solved
  from public.daily_plays
  group by day, number, case_id;
