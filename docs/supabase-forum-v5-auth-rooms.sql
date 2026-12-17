-- =========================================================
-- Forum v5: đăng nhập (email OTP) + nhóm chat riêng (mã mời)
-- Chạy SAU v2 → v3 → v4
-- Supabase Dashboard → Authentication → Providers → Email: BẬT
-- (OTP / magic link đều dùng được; app dùng mã OTP 6 số)
-- =========================================================

-- Hồ sơ user
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null default '' check (char_length(nickname) <= 24),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists profiles_select on public.profiles;
create policy profiles_select
  on public.profiles for select
  to anon, authenticated
  using (true);

drop policy if exists profiles_upsert_own on public.profiles;
create policy profiles_insert_own
  on public.profiles for insert
  to authenticated
  with check (id = auth.uid());

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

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
    raise warning 'handle_new_user failed: %', sqlerrm;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Phòng chat
create table if not exists public.chat_rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 40),
  kind text not null default 'private' check (kind in ('public', 'private')),
  invite_code text unique,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists chat_rooms_kind_idx on public.chat_rooms (kind);
create index if not exists chat_rooms_invite_code_idx
  on public.chat_rooms (invite_code);

-- Phòng chung cố định (id cố định để app biết)
insert into public.chat_rooms (id, name, kind, invite_code, created_by)
values (
  '00000000-0000-4000-8000-000000000001',
  'Phòng chung',
  'public',
  null,
  null
)
on conflict (id) do nothing;

create table if not exists public.chat_room_members (
  room_id uuid not null references public.chat_rooms (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create index if not exists chat_room_members_user_idx
  on public.chat_room_members (user_id);

alter table public.chat_rooms enable row level security;
alter table public.chat_room_members enable row level security;

create or replace function public.is_chat_room_member(p_room_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.chat_room_members m
    where m.room_id = p_room_id
      and m.user_id = auth.uid()
  );
$$;

revoke all on function public.is_chat_room_member(uuid) from public;
grant execute on function public.is_chat_room_member(uuid) to anon, authenticated;

drop policy if exists chat_rooms_select on public.chat_rooms;
create policy chat_rooms_select
  on public.chat_rooms for select
  to anon, authenticated
  using (
    kind = 'public'
    or created_by = auth.uid()
    or public.is_chat_room_member(id)
  );

drop policy if exists chat_rooms_insert on public.chat_rooms;
create policy chat_rooms_insert
  on public.chat_rooms for insert
  to authenticated
  with check (
    kind = 'private'
    and created_by = auth.uid()
    and invite_code is not null
  );

drop policy if exists chat_rooms_update_owner on public.chat_rooms;
create policy chat_rooms_update_owner
  on public.chat_rooms for update
  to authenticated
  using (created_by = auth.uid())
  with check (created_by = auth.uid());

drop policy if exists chat_room_members_select on public.chat_room_members;
create policy chat_room_members_select
  on public.chat_room_members for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists chat_room_members_insert on public.chat_room_members;
create policy chat_room_members_insert
  on public.chat_room_members for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists chat_room_members_delete on public.chat_room_members;
create policy chat_room_members_delete
  on public.chat_room_members for delete
  to authenticated
  using (
    user_id = auth.uid()
    or exists (
      select 1 from public.chat_rooms r
      where r.id = chat_room_members.room_id
        and r.created_by = auth.uid()
    )
  );

-- (members delete không đọc lại chat_room_members → hết recursion)

-- Gắn room_id vào tin nhắn
alter table public.chat_messages
  add column if not exists room_id uuid references public.chat_rooms (id) on delete cascade;

alter table public.chat_messages
  add column if not exists user_id uuid references auth.users (id) on delete set null;

update public.chat_messages
set room_id = '00000000-0000-4000-8000-000000000001'
where room_id is null;

alter table public.chat_messages
  alter column room_id set default '00000000-0000-4000-8000-000000000001';

create index if not exists chat_messages_room_created_idx
  on public.chat_messages (room_id, created_at desc);

-- RLS tin nhắn theo phòng
drop policy if exists chat_select_visible on public.chat_messages;
create policy chat_select_visible
  on public.chat_messages for select
  to anon, authenticated
  using (
    is_hidden = false
    and (
      room_id is null
      or exists (
        select 1 from public.chat_rooms r
        where r.id = chat_messages.room_id and r.kind = 'public'
      )
      or public.is_chat_room_member(room_id)
    )
  );

drop policy if exists chat_insert_anon on public.chat_messages;
create policy chat_insert_anon
  on public.chat_messages for insert
  to anon, authenticated
  with check (
    is_hidden = false
    and char_length(trim(nickname)) between 1 and 24
    and char_length(trim(body)) between 1 and 500
    and (
      room_id is null
      or exists (
        select 1 from public.chat_rooms r
        where r.id = room_id and r.kind = 'public'
      )
      or (
        auth.uid() is not null
        and public.is_chat_room_member(room_id)
      )
    )
  );

-- RPC: vào nhóm bằng mã
create or replace function public.join_chat_room(p_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  rid uuid;
begin
  if auth.uid() is null then
    raise exception 'Cần đăng nhập';
  end if;

  select id into rid
  from public.chat_rooms
  where kind = 'private'
    and invite_code is not null
    and upper(invite_code) = upper(trim(p_code))
  limit 1;

  if rid is null then
    raise exception 'Mã nhóm không đúng';
  end if;

  insert into public.chat_room_members (room_id, user_id, role)
  values (rid, auth.uid(), 'member')
  on conflict (room_id, user_id) do nothing;

  return rid;
end;
$$;

revoke all on function public.join_chat_room(text) from public;
grant execute on function public.join_chat_room(text) to authenticated;

-- RPC: tạo nhóm riêng
create or replace function public.create_private_chat_room(p_name text)
returns table (id uuid, name text, invite_code text)
language plpgsql
security definer
set search_path = public
as $$
declare
  rid uuid;
  code text;
  tries int := 0;
begin
  if auth.uid() is null then
    raise exception 'Cần đăng nhập';
  end if;

  if char_length(trim(coalesce(p_name, ''))) < 1 then
    raise exception 'Cần tên nhóm';
  end if;

  loop
    code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));
    begin
      insert into public.chat_rooms (name, kind, invite_code, created_by)
      values (trim(p_name), 'private', code, auth.uid())
      returning chat_rooms.id into rid;
      exit;
    exception when unique_violation then
      tries := tries + 1;
      if tries > 8 then
        raise exception 'Không tạo được mã mời';
      end if;
    end;
  end loop;

  insert into public.chat_room_members (room_id, user_id, role)
  values (rid, auth.uid(), 'owner');

  return query
    select r.id, r.name, r.invite_code
    from public.chat_rooms r
    where r.id = rid;
end;
$$;

revoke all on function public.create_private_chat_room(text) from public;
grant execute on function public.create_private_chat_room(text) to authenticated;
