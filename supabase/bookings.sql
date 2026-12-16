-- Charly's Auto Service: bookings table + RLS
-- Run in Supabase SQL editor (or psql) as a privileged user.

create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'confirmed' check (status in ('pending','confirmed','cancelled')),
  customer_name text not null,
  phone text not null,
  service_type text not null check (service_type in (
    'diagnostics','engine_repair','transmission','brakes_steering_suspension',
    'ac_heating','electrical_lights','oil_change_maintenance','pre_purchase_inspection','other'
  )),
  urgency text not null,
  address text not null,
  slot text not null,
  notes text,
  source text not null default 'maya'
);

alter table public.bookings enable row level security;

-- No public policies: anon/authenticated clients cannot read/write.
-- Server-side code uses SUPABASE_SERVICE_ROLE_KEY (bypasses RLS) and must never be exposed to browser.
revoke all on table public.bookings from anon, authenticated;

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_phone_idx on public.bookings (phone);
