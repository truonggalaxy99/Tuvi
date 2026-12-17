-- =========================================================
-- Fix v5c: infinite recursion in chat_room_members RLS
-- Chạy 1 lần trên SQL Editor
-- =========================================================

-- Helper: kiểm tra membership bỏ qua RLS (tránh đệ quy)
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

-- members: chỉ được đọc hàng của chính mình (không subquery lại bảng này)
drop policy if exists chat_room_members_select on public.chat_room_members;
create policy chat_room_members_select
  on public.chat_room_members for select
  to authenticated
  using (user_id = auth.uid());

-- rooms: dùng hàm security definer
drop policy if exists chat_rooms_select on public.chat_rooms;
create policy chat_rooms_select
  on public.chat_rooms for select
  to anon, authenticated
  using (
    kind = 'public'
    or created_by = auth.uid()
    or public.is_chat_room_member(id)
  );

-- messages select/insert: dùng hàm, không subquery members trực tiếp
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

-- members delete policy cũng từng subquery members — sửa luôn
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
