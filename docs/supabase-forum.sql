-- =========================================================
-- Forum cộng đồng MVP — chạy trong Supabase SQL Editor
-- Sau đó tạo Storage bucket: chart-shares (public)
-- =========================================================

-- Topics gần chip xem nhanh
do $$ begin
  create type public.forum_topic as enum (
    'cuoi',
    'tai',
    'quan',
    'suc',
    'tang',
    'con',
    'di',
    'khac'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(trim(nickname)) between 1 and 24),
  title text not null check (char_length(trim(title)) between 3 and 120),
  body text not null check (char_length(trim(body)) between 1 and 8000),
  topic public.forum_topic not null default 'khac',
  image_paths text[] not null default '{}',
  fp_hash text not null default '',
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists posts_created_at_idx
  on public.posts (created_at desc);

create index if not exists posts_topic_created_at_idx
  on public.posts (topic, created_at desc);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  nickname text not null check (char_length(trim(nickname)) between 1 and 24),
  body text not null check (char_length(trim(body)) between 1 and 4000),
  fp_hash text not null default '',
  is_hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists comments_post_id_created_at_idx
  on public.comments (post_id, created_at asc);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts (id) on delete cascade,
  comment_id uuid references public.comments (id) on delete cascade,
  reason text not null check (char_length(trim(reason)) between 1 and 500),
  fp_hash text not null default '',
  created_at timestamptz not null default now(),
  check (
    (post_id is not null and comment_id is null)
    or
    (post_id is null and comment_id is not null)
  )
);

alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.reports enable row level security;

-- Anon: đọc bài/comment chưa ẩn
drop policy if exists posts_select_visible on public.posts;
create policy posts_select_visible
  on public.posts
  for select
  to anon, authenticated
  using (is_hidden = false);

drop policy if exists comments_select_visible on public.comments;
create policy comments_select_visible
  on public.comments
  for select
  to anon, authenticated
  using (is_hidden = false);

-- Anon: được INSERT, không UPDATE/DELETE
drop policy if exists posts_insert_anon on public.posts;
create policy posts_insert_anon
  on public.posts
  for insert
  to anon, authenticated
  with check (
    is_hidden = false
    and char_length(trim(nickname)) between 1 and 24
    and char_length(trim(title)) between 3 and 120
    and char_length(trim(body)) between 1 and 8000
    and coalesce(array_length(image_paths, 1), 0) <= 3
  );

drop policy if exists comments_insert_anon on public.comments;
create policy comments_insert_anon
  on public.comments
  for insert
  to anon, authenticated
  with check (
    is_hidden = false
    and char_length(trim(nickname)) between 1 and 24
    and char_length(trim(body)) between 1 and 4000
  );

drop policy if exists reports_insert_anon on public.reports;
create policy reports_insert_anon
  on public.reports
  for insert
  to anon, authenticated
  with check (char_length(trim(reason)) between 1 and 500);

-- Reports: không cho anon đọc (chỉ admin service role)
drop policy if exists reports_select_none on public.reports;
create policy reports_select_none
  on public.reports
  for select
  to anon, authenticated
  using (false);

-- =========================================================
-- Storage: tạo bucket thủ công tên "chart-shares" (Public)
-- rồi chạy các policy dưới (Schema: storage)
-- =========================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'chart-shares',
  'chart-shares',
  true,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists chart_shares_public_read on storage.objects;
create policy chart_shares_public_read
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'chart-shares');

drop policy if exists chart_shares_anon_insert on storage.objects;
create policy chart_shares_anon_insert
  on storage.objects
  for insert
  to anon, authenticated
  with check (
    bucket_id = 'chart-shares'
    and (storage.foldername(name))[1] = 'uploads'
  );

-- Không cho anon update/delete object
