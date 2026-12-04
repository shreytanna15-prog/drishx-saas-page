# DrishX SaaS Page Workspace Instructions

## Project Context
White-label **SaaS marketing site** for DrishX.
- Audience: lens manufacturers, regional wholesalers, multi-plant groups.
- Not the shop-facing landing (`drishx-landing-page`).
- Stack: Next.js App Router, React 19, Tailwind CSS v4, Turborepo (`apps/web`, `packages/ui`).
- Dev port: **3020** (`apps/web` → `next dev -p 3020`).

## Brand (shared only)
- Logo, amber `#F0A132` / `#E8941F`, surfaces `#0B0F14` / `#0F1620`, ink `#EAF0FA` / `#AAB2C0`
- Amber buttons: dark ink text (`#0B0F14`), never white on amber
- Primary CTA: **Book a demo**
- Follow [DESIGN.md](./DESIGN.md)

## Design mandate
Product-led SaaS (Linear/Vercel-era). **Do not clone** the shop landing layout, hero metaphor, or section rhythm. Distinct composition; shared tokens only.

## Anti AI-slop
No pills, pulse dots, shield/trust strips, fake logo walls, metric spam. No em dash in UI copy.

## Skills
`.agents/skills/`: frontend-design, web-design-guidelines, vercel-react-best-practices, vercel-composition-patterns
