-- =========================================================
-- Forum v2: likes + chat realtime
-- Chạy tiếp sau docs/supabase-forum.sql
-- =========================================================

create table if not exists public.post_likes (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  fp_hash text not null default '',
  created_at timestamptz not null default now(),
  unique (post_id, fp_hash)
);

create index if not exists post_likes_post_id_idx
  on public.post_likes (post_id);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(trim(nickname)) between 1 and 24),
  body text not null check (char_length(trim(body)) between 1 and 500),
  kind text not null default 'text' check (kind in ('text', 'emoji', 'meme')),
  fp_hash text not null default '',
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_created_at_idx
  on public.chat_messages (created_at desc);

alter table public.post_likes enable row level security;
alter table public.chat_messages enable row level security;

drop policy if exists post_likes_select on public.post_likes;
create policy post_likes_select
  on public.post_likes
  for select
  to anon, authenticated
  using (true);

drop policy if exists post_likes_insert on public.post_likes;
create policy post_likes_insert
  on public.post_likes
  for insert
  to anon, authenticated
  with check (char_length(trim(fp_hash)) > 0);

drop policy if exists post_likes_delete on public.post_likes;
create policy post_likes_delete
  on public.post_likes
  for delete
  to anon, authenticated
  using (true);

drop policy if exists chat_select_visible on public.chat_messages;
create policy chat_select_visible
  on public.chat_messages
  for select
  to anon, authenticated
  using (is_hidden = false);

drop policy if exists chat_insert_anon on public.chat_messages;
create policy chat_insert_anon
  on public.chat_messages
  for insert
  to anon, authenticated
  with check (
    is_hidden = false
    and char_length(trim(nickname)) between 1 and 24
    and char_length(trim(body)) between 1 and 500
  );

-- Realtime: thêm bảng chat_messages vào publication
alter publication supabase_realtime add table public.chat_messages;
