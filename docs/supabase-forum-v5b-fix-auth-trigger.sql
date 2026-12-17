-- =========================================================
-- Fix v5b: "Database error saving new user"
-- Nguyên nhân thường gặp: trigger profiles lỗi khi nickname > 24 ký tự
-- Chạy 1 lần trên SQL Editor
-- =========================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  nick text;
begin
  nick := coalesce(
    nullif(trim(new.raw_user_meta_data->>'nickname'), ''),
    nullif(trim(split_part(coalesce(new.email, ''), '@', 1)), ''),
    'ban'
  );
  nick := left(nick, 24);

  insert into public.profiles (id, nickname, updated_at)
  values (new.id, nick, now())
  on conflict (id) do update
    set nickname = excluded.nickname,
        updated_at = now();

  return new;
exception
  when others then
    -- Không được làm fail auth.users
    raise warning 'handle_new_user failed: %', sqlerrm;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Cho phép service/trigger ghi profiles
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all on table public.profiles to postgres, service_role;
grant select, insert, update on table public.profiles to authenticated;
grant select on table public.profiles to anon;
