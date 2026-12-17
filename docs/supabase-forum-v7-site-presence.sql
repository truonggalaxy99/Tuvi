-- =========================================================
-- v7: đếm lượt truy cập + đang online
-- Chạy sau v6
-- =========================================================

create table if not exists public.site_stats (
  id int primary key default 1 check (id = 1),
  total_visits bigint not null default 0,
  updated_at timestamptz not null default now()
);

insert into public.site_stats (id, total_visits)
values (1, 0)
on conflict (id) do nothing;

create table if not exists public.site_presence (
  visitor_id uuid primary key,
  last_seen timestamptz not null default now()
);

create index if not exists site_presence_last_seen_idx
  on public.site_presence (last_seen desc);

alter table public.site_stats enable row level security;
alter table public.site_presence enable row level security;

drop policy if exists "site_stats_select_anon" on public.site_stats;
create policy "site_stats_select_anon"
  on public.site_stats for select
  to anon, authenticated
  using (true);

-- Presence chỉ qua RPC (không mở insert/update/select trực tiếp)

create or replace function public.bump_site_visit()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v bigint;
begin
  update public.site_stats
  set total_visits = total_visits + 1,
      updated_at = now()
  where id = 1
  returning total_visits into v;

  if v is null then
    insert into public.site_stats (id, total_visits)
    values (1, 1)
    on conflict (id) do update
      set total_visits = public.site_stats.total_visits + 1,
          updated_at = now()
    returning total_visits into v;
  end if;

  return coalesce(v, 1);
end;
$$;

create or replace function public.touch_site_presence(p_visitor_id uuid)
returns integer
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_visitor_id is null then
    raise exception 'visitor_id required';
  end if;

  insert into public.site_presence (visitor_id, last_seen)
  values (p_visitor_id, now())
  on conflict (visitor_id) do update
    set last_seen = now();

  -- dọn session chết (> 10 phút)
  delete from public.site_presence
  where last_seen < now() - interval '10 minutes';

  return (
    select count(*)::integer
    from public.site_presence
    where last_seen >= now() - interval '90 seconds'
  );
end;
$$;

create or replace function public.get_site_presence_snapshot()
returns table (total_visits bigint, online_count integer)
language plpgsql
security definer
set search_path = public
as $$
begin
  return query
  select
    coalesce((select s.total_visits from public.site_stats s where s.id = 1), 0)::bigint,
    (
      select count(*)::integer
      from public.site_presence p
      where p.last_seen >= now() - interval '90 seconds'
    );
end;
$$;

revoke all on function public.bump_site_visit() from public;
revoke all on function public.touch_site_presence(uuid) from public;
revoke all on function public.get_site_presence_snapshot() from public;

grant execute on function public.bump_site_visit() to anon, authenticated;
grant execute on function public.touch_site_presence(uuid) to anon, authenticated;
grant execute on function public.get_site_presence_snapshot() to anon, authenticated;
