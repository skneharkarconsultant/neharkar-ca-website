create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 120),
  phone text not null check (char_length(phone) <= 20),
  service text not null default '' check (char_length(service) <= 120),
  message text not null check (char_length(message) between 10 and 2000)
);

alter table public.enquiries enable row level security;
-- Do not add anon/authenticated insert or select policies. The server-side
-- SUPABASE_SERVICE_KEY is used only in the API route and must never be exposed
-- in NEXT_PUBLIC_* variables or client-side code.
