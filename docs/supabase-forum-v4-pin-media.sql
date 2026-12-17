-- =========================================================
-- Chat: ghim tin + gửi ảnh
-- Chạy sau v2/v3
-- =========================================================

alter table public.chat_messages
  add column if not exists pinned_at timestamptz;

create index if not exists chat_messages_pinned_at_idx
  on public.chat_messages (pinned_at desc nulls last);

alter table public.chat_messages
  drop constraint if exists chat_messages_kind_check;

alter table public.chat_messages
  add constraint chat_messages_kind_check
  check (kind in ('text', 'emoji', 'meme', 'yahoo', 'image'));

-- UPDATE đã có từ v3; đảm bảo còn policy
drop policy if exists chat_update_anon on public.chat_messages;
create policy chat_update_anon
  on public.chat_messages
  for update
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists chat_delete_anon on public.chat_messages;
create policy chat_delete_anon
  on public.chat_messages
  for delete
  to anon, authenticated
  using (true);
