-- Synthetic fixtures only; run against ephemeral Postgres, NEVER the institutional database.
begin;
insert into auth.users(id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002'),('00000000-0000-4000-8000-000000000003');
insert into public.ti8_classes(academic_year,code,title) values (2027,'8A','Test A'),(2027,'8B','Test B'),(2028,'8A','Test A next year');
insert into public.ti8_students(auth_user_id,student_code,account_status,linked_at) values ('00000000-0000-4000-8000-000000000001','TEST_A','active',now()),('00000000-0000-4000-8000-000000000002','TEST_B','active',now());
insert into public.ti8_class_memberships(class_id,student_id) select c.id,s.id from public.ti8_classes c cross join public.ti8_students s where (c.code='8A' and s.student_code='TEST_A') or (c.code='8B' and s.student_code='TEST_B');
insert into public.ti8_staff(user_id,role) values ('00000000-0000-4000-8000-000000000003','teacher');
insert into public.ti8_staff_classes select '00000000-0000-4000-8000-000000000003',id from public.ti8_classes where code='8A' and academic_year=2027;
do $$
declare a uuid:='00000000-0000-4000-8000-000000000001'; b uuid:='00000000-0000-4000-8000-000000000002'; t uuid:='00000000-0000-4000-8000-000000000003'; v jsonb; q jsonb; rejected boolean;
begin
 if has_function_privilege('authenticated','public.ti8_academic_gateway(uuid,text,jsonb)','EXECUTE') or has_function_privilege('anon','public.ti8_academic_gateway(uuid,text,jsonb)','EXECUTE') then raise exception 'Untrusted RPC access';end if;
 if has_table_privilege('authenticated','public.ti8_verified_mastery','INSERT') then raise exception 'Untrusted write';end if;
 q:='{"year":2027,"module":1,"stage":"theory","index":1,"passed":true,"source":"web","request_id":"00000000-0000-4000-8000-000000000010"}';
 rejected:=false;begin perform public.ti8_academic_gateway(a,'attempt',q);exception when others then rejected:=SQLERRM='Prerequisite incomplete';end;if not rejected then raise exception 'Skipped lesson accepted';end if;
 q:=q||'{"stage":"workshop","index":0}';rejected:=false;begin perform public.ti8_academic_gateway(a,'attempt',q);exception when others then rejected:=SQLERRM='Theory incomplete';end;if not rejected then raise exception 'Workshop bypass';end if;
 q:=q||'{"stage":"theory","index":0,"passed":false}';v:=public.ti8_academic_gateway(a,'attempt',q);if (v->>'passed')::boolean then raise exception 'Wrong answer passed';end if;
 v:=public.ti8_academic_gateway(a,'progress','{"year":2027}');if jsonb_array_length(v->'progress')<>0 then raise exception 'Wrong attempt changed mastery';end if;
 q:=q||'{"passed":true,"request_id":"00000000-0000-4000-8000-000000000011"}';v:=public.ti8_academic_gateway(a,'attempt',q);if not (v->>'passed')::boolean then raise exception 'Valid attempt failed';end if;
 v:=public.ti8_academic_gateway(a,'attempt',q);if not (v->>'replayed')::boolean then raise exception 'Duplicate not replayed';end if;
 v:=public.ti8_academic_gateway(a,'entry','{"year":2027,"source":"web","request_id":"00000000-0000-4000-8000-000000000012"}');if v->>'last_entry' is null then raise exception 'Missing entry timestamp';end if;
 v:=public.ti8_academic_gateway(b,'progress','{"year":2027}');if jsonb_array_length(v->'progress')<>0 then raise exception 'Cross student leak';end if;
 v:=public.ti8_academic_gateway(a,'progress','{"year":2028}');if jsonb_array_length(v->'progress')<>0 then raise exception 'Cross year leak';end if;
 v:=public.ti8_academic_gateway(t,'dashboard','{"year":2027}');if jsonb_array_length(v->'rows')<>1 or v->'rows'->0->>'student_code'<>'TEST_A' then raise exception 'Teacher scope incorrect';end if;
 rejected:=false;begin perform public.ti8_academic_gateway(a,'dashboard','{"year":2027}');exception when others then rejected:=SQLERRM='Forbidden';end;if not rejected then raise exception 'Student dashboard access';end if;
 update public.ti8_students set account_status='disabled' where auth_user_id=a;
 rejected:=false;begin perform public.ti8_academic_gateway(a,'progress','{"year":2027}');exception when others then rejected:=SQLERRM='Forbidden';end;if not rejected then raise exception 'Disabled account accepted';end if;
 raise notice 'PASS: gateway ACL, prerequisite, wrong answer, idempotency, entry, student/year isolation, teacher scope, disabled account';
end $$;
set local role service_role;
do $begin
 perform public.ti8_academic_gateway('00000000-0000-4000-8000-000000000002','progress','{"year":2027}');
 perform public.ti8_academic_gateway('00000000-0000-4000-8000-000000000002','attempt','{"year":2027,"module":1,"stage":"theory","index":0,"passed":true,"source":"local","request_id":"00000000-0000-4000-8000-000000000020"}');
 raise notice 'PASS actual service-role SQL privileges';
end $;
reset role;
rollback;