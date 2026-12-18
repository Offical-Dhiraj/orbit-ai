create table if not exists public.projects (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 name text not null check (char_length(name) between 2 and 80),
 description text not null default '' check (char_length(description)<=500),
 status text not null check (status in ('Planned','In progress','Completed')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index if not exists projects_owner_created on public.projects(user_id,created_at desc);
alter table public.projects enable row level security;
revoke all on public.projects from anon;
grant select,insert,update,delete on public.projects to authenticated;
drop policy if exists own_projects on public.projects;
create policy own_projects on public.projects for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create table if not exists public.ai_quota (user_id uuid not null references auth.users(id) on delete cascade, day date not null, used integer not null check(used between 1 and 20),primary key(user_id,day));
alter table public.ai_quota enable row level security;
revoke all on public.ai_quota from anon,authenticated;
create or replace function public.consume_ai_quota() returns boolean language plpgsql security definer set search_path='' as $$
declare uid uuid := auth.uid(); accepted integer;
begin
 if uid is null then return false; end if;
 insert into public.ai_quota as q(user_id,day,used) values(uid,(now() at time zone 'UTC')::date,1)
 on conflict(user_id,day) do update set used=q.used+1 where q.used<20 returning used into accepted;
 return accepted is not null;
end; $$;
revoke all on function public.consume_ai_quota() from public,anon;
grant execute on function public.consume_ai_quota() to authenticated;
