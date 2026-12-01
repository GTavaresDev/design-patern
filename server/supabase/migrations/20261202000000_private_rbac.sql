begin;

do $$
begin
  if exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename in ('users', 'services')
      and policyname not in ('Users are readable', 'Services are readable')
  ) then
    raise exception 'Unexpected existing policy: inspect remote policies before this migration';
  end if;
end;
$$;

create schema if not exists app_private;
revoke all on schema app_private from public, anon, authenticated;
grant usage on schema app_private to authenticated;

create table app_private.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role_name text not null check (role_name in ('admin', 'member'))
);

create table app_private.role_permissions (
  role_name text not null check (role_name in ('admin', 'member')),
  permission text not null,
  primary key (role_name, permission)
);

insert into app_private.role_permissions (role_name, permission) values
  ('admin', 'users:read'),
  ('admin', 'services:read'),
  ('member', 'services:read');

alter table app_private.user_roles enable row level security;
alter table app_private.role_permissions enable row level security;
revoke all on app_private.user_roles, app_private.role_permissions from public, anon, authenticated;

create function app_private.has_permission(required_permission text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from app_private.user_roles ur
    join app_private.role_permissions rp on rp.role_name = ur.role_name
    where ur.user_id = (select auth.uid())
      and rp.permission = required_permission
  );
$$;

revoke all on function app_private.has_permission(text) from public, anon;
grant execute on function app_private.has_permission(text) to authenticated;

create function public.current_user_has_permission(required_permission text)
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select app_private.has_permission(required_permission);
$$;

revoke all on function public.current_user_has_permission(text) from public, anon;
grant execute on function public.current_user_has_permission(text) to authenticated;

alter table public.users enable row level security;
alter table public.services enable row level security;
revoke all on public.users, public.services from anon;
grant select on public.users, public.services to authenticated;

drop policy if exists "Users are readable" on public.users;
drop policy if exists "Services are readable" on public.services;

create policy "users require users read" on public.users
for select to authenticated
using ((select app_private.has_permission('users:read')));

create policy "services require services read" on public.services
for select to authenticated
using ((select app_private.has_permission('services:read')));

commit;
