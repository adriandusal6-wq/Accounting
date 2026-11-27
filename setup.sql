-- TEMTOPIA database setup (run once in Supabase: SQL Editor > New query > paste > Run)

create table if not exists public.records (
  id         text primary key,
  form       text not null,
  v          jsonb not null default '{}'::jsonb,
  t          jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create index if not exists records_form_idx on public.records (form);

alter table public.records enable row level security;

-- Allow the signed-in role to use the table (newer Supabase projects do not do this automatically).
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.records to authenticated;

-- Only signed-in users can read and write. (Anonymous visitors get nothing.)
drop policy if exists "signed-in users manage records" on public.records;
create policy "signed-in users manage records"
  on public.records for all to authenticated
  using (true) with check (true);
