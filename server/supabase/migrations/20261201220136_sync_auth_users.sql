begin;

-- Preserve the numeric ID used by the application while linking each row to Auth.
alter table public.users
  add column auth_user_id uuid unique references auth.users(id) on delete cascade;

create function public.sync_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.users (auth_user_id, name)
  values (
    new.id,
    coalesce(
      nullif(btrim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(btrim(new.raw_user_meta_data ->> 'name'), ''),
      nullif(split_part(new.email, '@', 1), ''),
      'Usuário'
    )
  )
  on conflict (auth_user_id) do update
    set name = excluded.name;

  return new;
end;
$$;

-- This trigger function must not be callable as a public API function.
revoke all on function public.sync_auth_user() from public, anon, authenticated;

create trigger sync_auth_user_after_insert_or_update
after insert or update of email, raw_user_meta_data on auth.users
for each row execute function public.sync_auth_user();

-- Populate the table with accounts that already exist.
insert into public.users (auth_user_id, name)
select
  id,
  coalesce(
    nullif(btrim(raw_user_meta_data ->> 'full_name'), ''),
    nullif(btrim(raw_user_meta_data ->> 'name'), ''),
    nullif(split_part(email, '@', 1), ''),
    'Usuário'
  )
from auth.users
on conflict (auth_user_id) do update
  set name = excluded.name;

commit;
