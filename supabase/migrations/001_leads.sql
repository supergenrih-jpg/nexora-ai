-- NEXORA AI — consultation requests
-- Run in the Supabase SQL editor (or with the Supabase CLI) before enabling lead storage.

create table if not exists public.leads (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  name          text not null check (char_length(name) between 2 and 100),
  email         text not null check (char_length(email) <= 200),
  company       text not null check (char_length(company) between 1 and 150),
  business_type text not null,
  service       text not null,
  message       text not null check (char_length(message) between 20 and 3000),
  consent       boolean not null check (consent = true),
  consent_at    timestamptz not null default now(),
  source        text not null default 'website',
  status        text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed'))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Row Level Security on, with NO public policies:
-- the anon key cannot read or write this table. The website inserts through the
-- server-only service role key, which bypasses RLS.
alter table public.leads enable row level security;
