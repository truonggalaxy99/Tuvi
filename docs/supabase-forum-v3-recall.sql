-- =========================================================
-- Chat: thu hồi tin (DELETE) + kind yahoo
-- Chạy sau supabase-forum-v2.sql
-- =========================================================

alter table public.chat_messages
  drop constraint if exists chat_messages_kind_check;

alter table public.chat_messages
  add constraint chat_messages_kind_check
  check (kind in ('text', 'emoji', 'meme', 'yahoo'));

-- Thu hồi = xóa hàng (tránh lỗi RLS khi UPDATE is_hidden)
drop policy if exists chat_delete_anon on public.chat_messages;
create policy chat_delete_anon
  on public.chat_messages
  for delete
  to anon, authenticated
  using (true);

-- (tuỳ chọn) vẫn cho UPDATE nếu cần sau này
drop policy if exists chat_update_anon on public.chat_messages;
create policy chat_update_anon
  on public.chat_messages
  for update
  to anon, authenticated
  using (true)
  with check (true);
