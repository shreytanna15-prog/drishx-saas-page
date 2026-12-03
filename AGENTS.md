# DrishX SaaS Page Workspace Instructions

## Project Context
This is the **white-label SaaS marketing site** for **DrishX**.
- Audience: lens manufacturers, regional wholesalers, and multi-plant groups who want to brand and run the platform.
- Not the shop-facing ordering landing (`drishx-landing-page`).
- Stack: Next.js (App Router), React 19, Tailwind CSS v4, shadcn/ui.
- Monorepo: Turborepo workspace (`apps/web` is the Next.js app, `packages/ui` holds shared UI).

## Design System & Brand Identity
Follow [DESIGN.md](./DESIGN.md) strictly:
- **Brand name:** Always **DrishX** (never OptixFi or invented names).
- **Primary Color:** Amber `#F0A132` (hover: `#E8941F`).
- **Surfaces (Dark Mode Primary):** Background `#0B0F14`, elevated `#0F1620`, text `#EAF0FA`, muted `#AAB2C0`.
- **Primary Button Rule:** Text on amber is ALWAYS dark ink (`#0B0F14`), NEVER white text on amber.
- **Typography:** Cormorant Garamond (display/hero), Geist (sans/body).
- **Primary CTA:** Book a demo (not Get the app).

## Anti AI-slop (hard rules)
Do **not** add decorative chrome that reads as generic AI landing pages:
- No eyebrow / status **pills** above headlines with pulsing dots.
- No **shield / check / lock** reassurance rows under CTAs.
- No unnecessary badges, chip clusters, fake trust bars, or fake logo walls.
- Prefer clean hierarchy: brand, headline, short support, CTAs.
- Do **not** use the em dash character in UI copy. Use commas, periods, or plain hyphens.

## Section captions
Mono section labels like `[ PRODUCT ]` and `[ ROLLOUT ]` are allowed and should stay consistent across bands.

## Installed Skills
Repo-local skills live in `.agents/skills/`:
- `frontend-design`
- `web-design-guidelines`
- `vercel-react-best-practices`
- `vercel-composition-patterns`
