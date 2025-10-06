-- === Multi-user, private-by-default schema & RLS ===

-- Optional profile table keyed to Supabase auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

-- Ensure runs has a per-row owner
alter table public.runs
  add column if not exists user_id uuid
  references auth.users(id) on delete cascade;

-- Backfill existing rows (set to your user UUID once you create a user)
-- update public.runs set user_id = '<YOUR-USER-UUID>' where user_id is null;

-- Make user_id required going forward
alter table public.runs
  alter column user_id set not null;

-- Helpful indexes
create index if not exists runs_user_date_idx on public.runs (user_id, run_date desc);
create index if not exists runs_user_created_idx on public.runs (user_id, created_at desc);

-- Weekly aggregates per user
drop view if exists public.runs_weekly;
create or replace view public.runs_weekly as
select
  user_id,
  date_trunc('week', run_date)::date as week_start,
  round(sum(distance_mi)::numeric, 2) as miles,
  sum(duration_sec) as duration_sec
from public.runs
group by 1,2
order by 2 desc;

-- RLS: enforce row ownership on runs
alter table public.runs enable row level security;

-- Remove any permissive anon-read policy you added earlier
drop policy if exists public_read_runs on public.runs;

-- Authenticated users can only see their own runs
create policy runs_owner_select on public.runs
for select to authenticated
using (auth.uid() = user_id);

-- Only insert/update/delete own rows
create policy runs_owner_insert on public.runs
for insert to authenticated
with check (auth.uid() = user_id);

create policy runs_owner_update on public.runs
for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy runs_owner_delete on public.runs
for delete to authenticated
using (auth.uid() = user_id);

-- Grant select on the view; RLS on base table still applies
grant select on public.runs_weekly to authenticated;