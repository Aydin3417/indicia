-- Wave 10 (platform & robustness, docs/review/code.md C2 C4 H1 H2 H6 M2 L7).
-- * cases / case_versions are filled by the server itself (Store.putEdition on the first session of an edition) and by
--   `npm run seed:cases` at deploy, so the game_sessions.case_id foreign key always has a row to point at (C2).
-- * case_versions is keyed by (case_id, content_hash): a session is pinned to its case's logic hash and an older
--   edition stays loadable after a content change (H1).
-- * session_state.rev + save_session(): one transaction per save, compare-and-swap on rev (C4).
-- * consume_question(): the daily question quota taken atomically (M2); rate_hit(): shared fixed-window limiter (M2).
-- * game_sessions.summary: light rows for the lists, no state (H2); session_players.seen_seq: "new" marks without
--   writing the state on GET (C4).
-- * delete_player(): account deletion (H6).
-- * the v1 tables nothing reads or writes are dropped (L7).

-- ───────────────────────────────────────── unused v1 tables (no code path touches them)
drop table if exists public.interrogation_messages;
drop table if exists public.investigation_notes;
drop table if exists public.final_accusations;
drop table if exists public.user_achievements;
drop table if exists public.achievements;
drop table if exists public.subscriptions;
drop table if exists public.generated_case_queue;
drop trigger if exists case_versions_validated on public.case_versions;
drop function if exists public.require_validation_before_lock();
drop table if exists public.case_validation_results;

-- ───────────────────────────────────────── cases + editions
alter table public.cases
  alter column title drop not null,
  alter column case_number drop not null,
  alter column category drop not null,
  alter column difficulty drop not null,
  add column if not exists updated_at timestamptz not null default now();
alter table public.cases drop constraint if exists cases_difficulty_check;

alter table public.case_versions drop constraint if exists case_versions_pkey;
alter table public.case_versions drop constraint if exists case_versions_case_id_content_hash_key;
alter table public.case_versions add primary key (case_id, content_hash);
create index if not exists case_versions_case_version_idx on public.case_versions(case_id, version);

-- ───────────────────────────────────────── sessions
alter table public.session_state add column if not exists rev int not null default 0;
alter table public.game_sessions add column if not exists summary jsonb not null default '{}';
alter table public.session_players add column if not exists seen_seq int not null default 0;
create index if not exists session_players_user_updated_idx on public.session_players(user_id, joined_at desc);

-- Save a whole session in one transaction. p_expected_rev = 0 creates it; otherwise the update only happens when the
-- stored rev still equals p_expected_rev. Returns the new rev, -1 on a rev conflict, -2 when the room code is taken.
create or replace function public.save_session(
  p_id uuid, p_expected_rev int, p_owner uuid, p_case_id text, p_case_version int, p_case_hash text,
  p_status text, p_mode text, p_room_code text, p_last_seen bigint, p_finished_at timestamptz,
  p_state jsonb, p_version int, p_summary jsonb, p_result jsonb
) returns int
language plpgsql security definer set search_path = public as $$
declare
  v_rev int;
  v_constraint text;
begin
  if p_expected_rev = 0 then
    insert into public.game_sessions(id, owner_id, case_id, case_version, case_hash, status, mode, room_code, last_seen, finished_at, summary, updated_at)
      values (p_id, p_owner, p_case_id, p_case_version, p_case_hash, p_status, p_mode, p_room_code, p_last_seen, p_finished_at, p_summary, now());
    insert into public.session_state(session_id, state, version, rev, updated_at) values (p_id, p_state, p_version, 1, now());
    v_rev := 1;
  else
    update public.session_state
       set state = p_state, version = p_version, rev = rev + 1, updated_at = now()
     where session_id = p_id and rev = p_expected_rev
     returning rev into v_rev;
    if v_rev is null then
      return -1;
    end if;
    update public.game_sessions
       set owner_id = p_owner, status = p_status, mode = p_mode, room_code = p_room_code, last_seen = p_last_seen,
           finished_at = p_finished_at, summary = p_summary, updated_at = now()
     where id = p_id;
  end if;
  if p_result is not null then
    insert into public.case_results(session_id, user_id, case_id, score, rating, culprit_correct, result)
      values (p_id, p_owner, p_case_id, greatest(0, least(100, coalesce((p_result->>'score')::int, 0))),
              coalesce(p_result->>'rating', ''), coalesce((p_result->>'culpritCorrect')::boolean, false), p_result)
      on conflict (session_id) do update
        set user_id = excluded.user_id, score = excluded.score, rating = excluded.rating,
            culprit_correct = excluded.culprit_correct, result = excluded.result;
  end if;
  return v_rev;
exception when unique_violation then
  get stacked diagnostics v_constraint = constraint_name;
  if v_constraint = 'game_sessions_room_code_key' then
    return -2;
  end if;
  return -1;
end $$;
revoke all on function public.save_session(uuid, int, uuid, text, int, text, text, text, text, bigint, timestamptz, jsonb, int, jsonb, jsonb) from public, anon, authenticated;

-- ───────────────────────────────────────── quota + rate limits
create or replace function public.consume_question(p_user uuid, p_day date, p_limit int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v int;
begin
  insert into public.usage_quotas(user_id, day, questions) values (p_user, p_day, 0) on conflict do nothing;
  update public.usage_quotas set questions = questions + 1
   where user_id = p_user and day = p_day and questions < p_limit
   returning questions into v;
  if v is null then
    select questions into v from public.usage_quotas where user_id = p_user and day = p_day;
    return jsonb_build_object('allowed', false, 'count', coalesce(v, 0));
  end if;
  return jsonb_build_object('allowed', true, 'count', v);
end $$;
revoke all on function public.consume_question(uuid, date, int) from public, anon, authenticated;

create or replace function public.adjust_questions(p_user uuid, p_day date, p_by int) returns int
language sql security definer set search_path = public as $$
  insert into public.usage_quotas(user_id, day, questions) values (p_user, p_day, greatest(0, p_by))
  on conflict (user_id, day) do update set questions = greatest(0, usage_quotas.questions + p_by)
  returning questions;
$$;
revoke all on function public.adjust_questions(uuid, date, int) from public, anon, authenticated;

create table if not exists public.rate_limits (
  key          text primary key,
  window_start timestamptz not null,
  hits         int not null
);
alter table public.rate_limits enable row level security;

create or replace function public.rate_hit(p_key text, p_limit int, p_window_ms int) returns boolean
language plpgsql security definer set search_path = public as $$
declare
  v int;
  w interval := make_interval(secs => p_window_ms / 1000.0);
begin
  insert into public.rate_limits(key, window_start, hits) values (p_key, now(), 1)
  on conflict (key) do update set
    hits = case when rate_limits.window_start <= now() - w then 1 else rate_limits.hits + 1 end,
    window_start = case when rate_limits.window_start <= now() - w then now() else rate_limits.window_start end
  returning hits into v;
  if random() < 0.01 then
    delete from public.rate_limits where window_start < now() - interval '1 day';
  end if;
  return v <= p_limit;
end $$;
revoke all on function public.rate_hit(text, int, int) from public, anon, authenticated;

-- ───────────────────────────────────────── account deletion
-- Sessions shared with others are handed over by the API before this runs; what is left is the player's own.
create or replace function public.delete_player(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from public.session_players where user_id = p_user;
  delete from public.game_sessions where owner_id = p_user;
  delete from public.case_results where user_id = p_user;
  delete from public.usage_quotas where user_id = p_user;
  delete from public.ai_usage_logs where user_id = p_user;
  delete from public.rate_limits where key like '%:' || p_user::text;
  delete from public.user_profiles where user_id = p_user;
end $$;
revoke all on function public.delete_player(uuid) from public, anon, authenticated;
