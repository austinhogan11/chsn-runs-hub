-- enable for uuid gen
create extension if not exists pgcrypto;

-- main runs table
create table if not exists public.runs (
  id uuid primary key default gen_random_uuid(),
  run_date date not null,
  start_time time,
  duration_sec int check (duration_sec > 0),
  distance_mi numeric(6,2) check (distance_mi > 0),
  elevation_ft int,
  type text check (type in ('Easy','Workout','Long','Race','Other')),
  notes text,
  created_at timestamptz not null default now()
);

-- weekly aggregates view
create or replace view public.runs_weekly as
select
  date_trunc('week', run_date)::date as week_start,
  round(sum(distance_mi)::numeric, 2) as miles,
  sum(duration_sec) as duration_sec
from public.runs
group by 1
order by 1 desc;

-- RLS: public can read, not write
alter table public.runs enable row level security;

create policy public_read_runs
on public.runs for select
to anon
using (true);

grant select on public.runs, public.runs_weekly to anon;