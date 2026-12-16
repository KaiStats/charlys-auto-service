# Redesign Audit — Charly's Auto Service

Date: 2026-03-11
Branch: `redesign/motorsport-editorial`
Production baseline: https://charlys-auto-services.vercel.app

## 1) Existing stack (inspected)
- Framework: Next.js 16.1.6 (App Router), React 19, TypeScript.
- Styling: single global stylesheet (`app/globals.css`) + inline styles in `app/page.tsx`.
- Backend/API: `POST /api/intake` (`app/api/intake/route.ts`) using `@anthropic-ai/sdk` with `claude-sonnet-4-6` and `book_job` tool.
- Booking persistence: in-memory demo store (`lib/bookings.ts`).
- Assistant UI: custom chat component (`app/components/MayaChat.tsx`).
- No Figma MCP, Higgsfield/Seedance, Playwright MCP, or 3D asset pipeline detected in repo.

## 2) Existing pages/components
- Single page: `app/page.tsx` (hero, services, badges, why, reviews, contact, footer, Maya launcher).
- Components: `app/components/MayaChat.tsx`.
- API: `app/api/intake/route.ts`.
- Assets added previously: SVG service diagrams in `public/images/`.

## 3) Functional/business elements to preserve
- Business: Charly's Auto Service / Charly's Auto Services.
- Phone: (702) 647-1920 (`tel:+17026471920`).
- Address: 1498 N Nellis Blvd #100, Las Vegas, NV 89110.
- Hours: Mon–Fri 9:00 AM–6:00 PM, Sat 9:00 AM–3:00 PM, Sun Closed.
- Services: diagnostics/repairs/maintenance as listed on site.
- Maya intake + booking flow (`/api/intake`, `book_job`, in-memory booking).
- Directions link, call links, contact/booking section.

## 4) Visual critique (baseline)
- Typography: generic system sans; no editorial hierarchy; headlines lack character.
- Composition: conventional stacked sections; centered/standard blocks; predictable rhythm.
- Visual hierarchy: CTA and trust elements compete; hero is informational but not cinematic.
- Color: dark navy + amber is serviceable but generic “local shop template” feel.
- Imagery: mostly icons/diagrams; no authentic/cinematic automotive photography.
- Spacing: acceptable but not premium/editorial; sections feel templated.
- Repetitive components: repeated card/badge patterns.
- Generic AI/template patterns: emoji icons, standard hero/service-cards/benefits/contact structure.
- Motion: almost none; no storytelling or scroll-driven craft.
- Mobile usability: functional, but not intentionally composed as a premium mobile experience.
- Conversion: phone/booking present, but no premium appointment flow or strong narrative.

## 5) Risks/constraints
- No verified shop photography or cinematic video assets provided; must use illustrative automotive imagery (clearly not actual shop) or owned SVGs.
- No licensed 3D vehicle GLB in repo; WebGL 3D vehicle anatomy would require sourcing/license. Fallback: interactive 2D/SVG vehicle anatomy (accessible, no WebGL requirement) labeled as illustrative.
- No Higgsfield/Seedance access in environment; cannot truthfully claim generated cinematic videos.
- No Playwright MCP/browser visual QA tool available in this environment; will run build/lint checks and manual DOM/responsive review via code.
- Yelp rating (3.0, 2 reviews) is published but can be stale; will avoid presenting as live/prominent “trust badge” and will not fabricate reviews.

## 6) Redesign plan (this pass)
- New design system: Carbon #101112, Titanium #252729, Porcelain #F2F0EA, Racing Red #D72C35, Silver #A5A7AA; Barlow Condensed/Manrope/IBM Plex Mono; angular CTAs; editorial grid.
- Cinematic hero with real automotive imagery (illustrative licensed-source photo), masked/reveal motion, immediate interactivity, reduced-motion support.
- Interactive “Vehicle Anatomy” service explorer (SVG/2D, accessible buttons) mapping to real services.
- Editorial services/diagnostics story sections, process timeline, authentic trust/contact.
- Premium Maya UI restyle (same API) + appointment request form (server-safe, clear “request” not confirmed).
- SEO/structured data preserved and corrected (no fake ratings). Performance-conscious images/fonts.
