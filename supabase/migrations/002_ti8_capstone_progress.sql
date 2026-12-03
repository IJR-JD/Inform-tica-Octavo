-- Apply ONLY to institutional TI-8 cbrekmtcjxsmwgeqzhlb AFTER 001 and after schema inspection.
-- Formative client-validated progress, not grades. No anonymous access.
begin;
create table public.ti8_capstone_sessions (
 id uuid primary key, user_id uuid not null references auth.users(id) on delete cascade,
 source text not null check(source in ('web','local')), entered_at timestamptz not null default now()
);
create index ti8_capstone_sessions_user_time_idx on public.ti8_capstone_sessions(user_id,entered_at desc);
create table public.ti8_capstone_progress (
 user_id uuid not null references auth.users(id) on delete cascade,
 stage_id text not null check(stage_id in ('identity','products','debug','charts','inventory','sales','finance','dashboard')),
 source text not null check(source in ('web','local')), completed_at timestamptz not null default now(),
 primary key(user_id,stage_id)
);
alter table public.ti8_capstone_sessions enable row level security;
alter table public.ti8_capstone_progress enable row level security;
revoke all on public.ti8_capstone_sessions,public.ti8_capstone_progress from public,anon,authenticated;
grant select on public.ti8_capstone_sessions,public.ti8_capstone_progress to authenticated;
grant insert(id,user_id,source) on public.ti8_capstone_sessions to authenticated;
grant insert(user_id,stage_id,source) on public.ti8_capstone_progress to authenticated;
create policy capstone_sessions_own_read on public.ti8_capstone_sessions for select to authenticated using (user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false' and exists(select 1 from public.ti8_students s where s.auth_user_id=(select auth.uid()) and s.account_status='active'));
create policy capstone_sessions_own_insert on public.ti8_capstone_sessions for insert to authenticated with check (user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false' and exists(select 1 from public.ti8_students s where s.auth_user_id=(select auth.uid()) and s.account_status='active'));
create policy capstone_progress_own_read on public.ti8_capstone_progress for select to authenticated using (user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false' and exists(select 1 from public.ti8_students s where s.auth_user_id=(select auth.uid()) and s.account_status='active'));
create policy capstone_progress_own_insert on public.ti8_capstone_progress for insert to authenticated with check (user_id=(select auth.uid()) and coalesce((select auth.jwt()->>'is_anonymous'),'false')='false' and exists(select 1 from public.ti8_students s where s.auth_user_id=(select auth.uid()) and s.account_status='active'));
commit;