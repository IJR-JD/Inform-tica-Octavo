-- Review against the live institutional schema before applying. Requires migration 001.
begin;
create table public.ti8_staff_classes (
  user_id uuid not null references public.ti8_staff(user_id) on delete cascade,
  class_id uuid not null references public.ti8_classes(id) on delete cascade,
  primary key(user_id,class_id)
);
create table public.ti8_verified_attempts (
 id uuid primary key default gen_random_uuid(),
 student_id uuid not null references public.ti8_students(id) on delete cascade,
 academic_year integer not null check(academic_year between 2026 and 2100),
 request_id uuid not null,
 module integer not null check(module between 1 and 12),
 stage text not null check(stage in ('theory','workshop')),
 item integer not null check(item>=0 and item<7),
 passed boolean not null,
 source text not null check(source in ('web','local')),
 attempted_at timestamptz not null default now(),
 unique(student_id,academic_year,request_id)
);
create index ti8_verified_attempts_lookup on public.ti8_verified_attempts(student_id,academic_year,module,stage,item,attempted_at desc);
create table public.ti8_verified_mastery (
 student_id uuid not null references public.ti8_students(id) on delete cascade,
 academic_year integer not null check(academic_year between 2026 and 2100),
 module integer not null check(module between 1 and 12),
 stage text not null check(stage in ('theory','workshop')),
 item integer not null check(item>=0 and item<7),
 completed_at timestamptz not null default now(),
 primary key(student_id,academic_year,module,stage,item)
);
create table public.ti8_academic_entries (
 student_id uuid not null references public.ti8_students(id) on delete cascade,
 academic_year integer not null check(academic_year between 2026 and 2100),
 request_id uuid not null,
 source text not null check(source in ('web','local')),
 entered_at timestamptz not null default now(),
 primary key(student_id,academic_year,request_id)
);
create index ti8_academic_entries_time on public.ti8_academic_entries(student_id,academic_year,entered_at desc);
alter table public.ti8_staff_classes enable row level security;
alter table public.ti8_verified_attempts enable row level security;
alter table public.ti8_verified_mastery enable row level security;
alter table public.ti8_academic_entries enable row level security;
revoke all on public.ti8_staff_classes,public.ti8_verified_attempts,public.ti8_verified_mastery,public.ti8_academic_entries from public,anon,authenticated;
grant select,insert,update on public.ti8_staff_classes,public.ti8_verified_attempts,public.ti8_verified_mastery,public.ti8_academic_entries to service_role;
grant select on public.ti8_staff,public.ti8_students,public.ti8_class_memberships,public.ti8_classes to service_role;
-- SELECT FOR UPDATE requires UPDATE privilege; this is server-only, not a client grant.
grant update on public.ti8_students to service_role;
-- Foundation tables were documented as read-only for students; explicitly remove default write grants.
revoke insert,update,delete,truncate,references,trigger on public.ti8_classes,public.ti8_staff,public.ti8_students,public.ti8_class_memberships,public.ti8_lessons,public.ti8_lesson_progress,public.ti8_evaluation_attempts from anon,authenticated;
-- Only the trusted edge service can call this function. Its p_user comes from Auth getUser, not the browser.
create function public.ti8_academic_gateway(p_user uuid,p_action text,p_data jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare
 s public.ti8_students%rowtype;
 staff_role text;
 y integer; m integer; i integer; n integer; st text; src text; rid uuid; ok boolean;
 found_attempt public.ti8_verified_attempts%rowtype;
 result jsonb;
begin
 if p_user is null then raise exception 'Unauthorized'; end if;
 y:=(p_data->>'year')::integer; if y is null or y not between 2026 and 2100 then raise exception 'Invalid year'; end if;
 select role into staff_role from public.ti8_staff where user_id=p_user;
 if p_action='dashboard' then
   if staff_role is null then raise exception 'Forbidden'; end if;
   select coalesce(jsonb_agg(to_jsonb(q) order by q.class_code,q.student_code),'[]'::jsonb) into result
   from (
     select c.code as class_code,c.academic_year,s2.student_code,s2.display_alias,
       (select count(*) from public.ti8_verified_mastery v where v.student_id=s2.id and v.academic_year=y and v.stage='theory') as theory,
       (select count(*) from public.ti8_verified_mastery v where v.student_id=s2.id and v.academic_year=y and v.stage='workshop') as workshop,
       (select count(*) from public.ti8_verified_attempts a where a.student_id=s2.id and a.academic_year=y) as attempts,
       (select max(e.entered_at) from public.ti8_academic_entries e where e.student_id=s2.id and e.academic_year=y) as last_entry,
       (select count(distinct (e.entered_at at time zone 'America/Bogota')::date) from public.ti8_academic_entries e where e.student_id=s2.id and e.academic_year=y) as entry_days
     from public.ti8_classes c join public.ti8_class_memberships cm on cm.class_id=c.id
     join public.ti8_students s2 on s2.id=cm.student_id
     where c.active and cm.status='enrolled' and s2.account_status='active'
     and c.code in ('8A','8B','8C') and c.academic_year=y
     and (staff_role in ('admin','coordinator') or exists(select 1 from public.ti8_staff_classes sc where sc.user_id=p_user and sc.class_id=c.id))
   ) q;
   return jsonb_build_object('rows',result);
 end if;
 if p_action='profile' and staff_role is not null then
   return jsonb_build_object('role',staff_role);
 end if;
 select * into s from public.ti8_students where auth_user_id=p_user and account_status='active' for update;
 if not found or not exists(select 1 from public.ti8_class_memberships cm join public.ti8_classes c on c.id=cm.class_id where cm.student_id=s.id and cm.status='enrolled' and c.active and c.academic_year=y and c.code in ('8A','8B','8C')) then raise exception 'Forbidden'; end if;
 if p_action='entry' then
   src:=p_data->>'source'; rid:=(p_data->>'request_id')::uuid;
   insert into public.ti8_academic_entries(student_id,academic_year,request_id,source) values(s.id,y,rid,src) on conflict do nothing;
 elsif p_action='attempt' then
   m:=(p_data->>'module')::integer; i:=(p_data->>'index')::integer; st:=p_data->>'stage'; src:=p_data->>'source'; rid:=(p_data->>'request_id')::uuid; ok:=(p_data->>'passed')::boolean;
   if m is null or m not between 1 and 12 or st is null or st not in ('theory','workshop') or i is null or src is null or rid is null or ok is null then raise exception 'Invalid attempt'; end if;
   n:=case when m=1 then 7 when m<=4 then 5 else 3 end;
   if i<0 or i>=(case when st='theory' then n else 3 end) then raise exception 'Invalid item'; end if;
   select * into found_attempt from public.ti8_verified_attempts where student_id=s.id and academic_year=y and request_id=rid;
   if found then
     if found_attempt.module<>m or found_attempt.stage<>st or found_attempt.item<>i then raise exception 'Request conflict'; end if;
     return jsonb_build_object('passed',found_attempt.passed,'replayed',true);
   end if;
   if m>1 and exists(select 1 from generate_series(1,m-1) as prev(module_no) where (select count(*) from public.ti8_verified_mastery v where v.student_id=s.id and v.academic_year=y and v.module=prev.module_no and v.stage='theory')<>(case when prev.module_no=1 then 7 when prev.module_no<=4 then 5 else 3 end) or (select count(*) from public.ti8_verified_mastery v where v.student_id=s.id and v.academic_year=y and v.module=prev.module_no and v.stage='workshop')<>3) then raise exception 'Previous module incomplete'; end if;
   if st='workshop' and (select count(*) from public.ti8_verified_mastery where student_id=s.id and academic_year=y and module=m and stage='theory')<>n then raise exception 'Theory incomplete'; end if;
   if (select count(*) from public.ti8_verified_mastery where student_id=s.id and academic_year=y and module=m and stage=st and item<i)<>i then raise exception 'Prerequisite incomplete'; end if;
   if (select count(*) from public.ti8_verified_attempts where student_id=s.id and academic_year=y and attempted_at>now()-interval '1 minute')>=30 then raise exception 'Too many attempts'; end if;
   insert into public.ti8_verified_attempts(student_id,academic_year,request_id,module,stage,item,passed,source) values(s.id,y,rid,m,st,i,ok,src);
   if ok then insert into public.ti8_verified_mastery(student_id,academic_year,module,stage,item) values(s.id,y,m,st,i) on conflict do nothing; end if;
   return jsonb_build_object('passed',ok,'replayed',false);
 elsif p_action not in ('profile','progress') then raise exception 'Unknown action';
 end if;
 select coalesce(jsonb_agg(jsonb_build_object('module',module,'stage',stage,'index',item,'completed_at',completed_at)),'[]'::jsonb) into result from public.ti8_verified_mastery where student_id=s.id and academic_year=y;
 return jsonb_build_object('role','student','alias',coalesce(s.display_alias,s.student_code),'progress',result,'last_entry',(select max(entered_at) from public.ti8_academic_entries where student_id=s.id and academic_year=y));
end $$;
revoke all on function public.ti8_academic_gateway(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.ti8_academic_gateway(uuid,text,jsonb) to service_role;
commit;
