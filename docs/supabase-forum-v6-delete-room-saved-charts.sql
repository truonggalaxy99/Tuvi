-- =========================================================
-- v6: xóa nhóm riêng + lưu lá số theo tài khoản + siết thu hồi
-- Chạy sau v5 / v5b / v5c
-- =========================================================

-- Xóa nhóm (chỉ chủ phòng)
create or replace function public.delete_private_chat_room(p_room_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  owner_id uuid;
  room_kind text;
begin
  if auth.uid() is null then
    raise exception 'Cần đăng nhập';
  end if;

  select created_by, kind into owner_id, room_kind
  from public.chat_rooms
  where id = p_room_id;

  if room_kind is null then
    raise exception 'Không tìm thấy nhóm';
  end if;

  if room_kind <> 'private' then
    raise exception 'Không xóa được phòng chung';
  end if;

  if owner_id is distinct from auth.uid() then
    raise exception 'Chỉ chủ nhóm mới được xóa';
  end if;

  delete from public.chat_rooms where id = p_room_id;
  return true;
end;
$$;

revoke all on function public.delete_private_chat_room(uuid) from public;
grant execute on function public.delete_private_chat_room(uuid) to authenticated;

-- Cho chủ phòng xóa room (backup nếu không dùng RPC)
drop policy if exists chat_rooms_delete_owner on public.chat_rooms;
create policy chat_rooms_delete_owner
  on public.chat_rooms for delete
  to authenticated
  using (kind = 'private' and created_by = auth.uid());

-- Siết thu hồi: authenticated chỉ xóa tin của mình
drop policy if exists chat_delete_anon on public.chat_messages;
drop policy if exists chat_delete_own on public.chat_messages;
drop policy if exists chat_delete_legacy_anon on public.chat_messages;

create policy chat_delete_own
  on public.chat_messages for delete
  to authenticated
  using (user_id = auth.uid());

-- Anon chỉ xóa được tin cũ chưa gắn user_id (tương thích trước auth)
create policy chat_delete_legacy_anon
  on public.chat_messages for delete
  to anon
  using (user_id is null);

-- Lưu lá số theo tài khoản
create table if not exists public.saved_charts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 80),
  payload jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists saved_charts_user_updated_idx
  on public.saved_charts (user_id, updated_at desc);

alter table public.saved_charts enable row level security;

drop policy if exists saved_charts_select_own on public.saved_charts;
create policy saved_charts_select_own
  on public.saved_charts for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists saved_charts_insert_own on public.saved_charts;
create policy saved_charts_insert_own
  on public.saved_charts for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists saved_charts_update_own on public.saved_charts;
create policy saved_charts_update_own
  on public.saved_charts for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists saved_charts_delete_own on public.saved_charts;
create policy saved_charts_delete_own
  on public.saved_charts for delete
  to authenticated
  using (user_id = auth.uid());
