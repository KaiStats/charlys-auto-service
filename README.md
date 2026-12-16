# Charly's Auto Services — Website + Maya Intake

A Next.js site for **Charly's Auto Services (Las Vegas, NV)**, reverse-engineered/remade from the Phoenix Auto Shop structure and Charly's Yelp listing data, with **Maya** (AI front-desk intake/chat booking) built in.

## What's included

- **Marketing site** (`app/page.tsx`): hero, services (mapped from Yelp listing), trust/why-us, reviews, contact, mobile call/directions bar, local-business JSON-LD.
- **Maya chat widget** (`app/components/MayaChat.tsx`): floating chat UI, posts to `/api/intake`.
- **Maya intake API** (`app/api/intake/route.ts`): Claude `claude-sonnet-4-6` + tool use (`book_job`). Collects service type, urgency, name, phone, address, then offers 2 slots and books on confirmation. Returns `{ reply }` or `{ reply, booking }`.
- **Booking store** (`lib/bookings.ts`): in-memory demo store (replace with Supabase/Postgres + RLS for production).

## Setup

```bash
cd /Users/kc/billtap/charlys-auto-services
cp .env.local.example .env.local
# add your real ANTHROPIC_API_KEY
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy (Vercel)

1. Push this folder to a Git repo (or import directly).
2. In Vercel, set env var `ANTHROPIC_API_KEY` (server-side only, never `NEXT_PUBLIC_`).
3. Deploy.

## TODO before going live (real data)

- [ ] Replace phone number (`(702) 555-0123` / `+17025550123`) in `app/page.tsx` and `app/components/MayaChat.tsx`.
- [ ] Replace email (`service@charlysautoservices.com`).
- [ ] Add exact street address + ZIP; embed real Google Map iframe.
- [ ] Confirm business days (hours shown as 9:00 AM–6:00 PM).
- [ ] Add real shop photos (replace placeholder).
- [ ] Confirm canonical business name (Charly's Auto Services vs Charlys Auto Repair Service).
- [ ] Add real review link/quotes; update JSON-LD `url`.
- [ ] Replace in-memory bookings with Supabase Postgres + RLS.
- [ ] Add Sentry on API/client error paths.
- [ ] Add rate limiting on `/api/intake` (Upstash/Vercel KV) before public traffic.

## Maya spec (implemented)

- Model: `claude-sonnet-4-6`
- Tool: `book_job` (customer_name, phone, service_type, urgency, address, slot, notes?)
- Flow: greet -> collect 5 fields one at a time -> offer 2 slots within 9:00 AM–6:00 PM -> book on confirmation -> return booking.
- Safety: server-side key only, message payload validation, no PII logged (only booking id/type/slot/time).

## Supabase (production bookings)
1. Create a Supabase project and run `supabase/bookings.sql` in the SQL editor.
2. Set server-side env vars in Vercel (never `NEXT_PUBLIC_`):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ANTHROPIC_API_KEY`
3. Redeploy. `/api/intake` and `/api/request` will save bookings to `public.bookings` (RLS enabled; no anon/authenticated policies).
