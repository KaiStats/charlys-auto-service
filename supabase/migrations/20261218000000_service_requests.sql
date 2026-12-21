-- Website service requests for Charly's Auto Service.
-- Written only by the Next.js API route with the service-role key; RLS is on with
-- no policies, so the public anon key can neither read nor write this table.
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'closed')),
  customer_name text not null check (char_length(customer_name) between 1 and 100),
  phone text not null check (char_length(phone) between 1 and 40),
  service_type text not null,
  urgency text not null,
  address text not null,
  slot text not null,
  notes text check (char_length(notes) <= 500)
);

alter table public.service_requests enable row level security;

create index if not exists service_requests_created_at_idx on public.service_requests (created_at desc);
