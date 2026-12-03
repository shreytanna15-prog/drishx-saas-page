---
version: alpha
name: DrishX Brand
description: Modern SaaS product marketing for white-label DrishX. Exact amber/ink tokens. Contemporary product site for lens companies, not shop storefront, not AI-SaaS slop.
colors:
  primary: "#F0A132"
  primary-hover: "#E8941F"
  primary-foreground: "#0B0F14"
  secondary: "#F5F5F5"
  secondary-foreground: "#0B0F14"
  surface: "#FFFFFF"
  surface-elevated: "#FFFFFF"
  on-surface: "#0B0F14"
  on-surface-muted: "#6B7280"
  on-surface-label: "#4B5563"
  border: "#F0A132"
  link: "#C27803"
  success: "#059669"
  error: "#DC2626"
  ring: "#F0A132"
  glow: "#F0A132"
  dark-surface: "#0B0F14"
  dark-surface-elevated: "#0F1620"
  dark-on-surface: "#EAF0FA"
  dark-on-surface-muted: "#AAB2C0"
  dark-on-surface-label: "#B9C0CC"
  dark-secondary: "#1A2332"
  dark-link: "#F0A132"
typography:
  headline-display:
    fontFamily: Cormorant Garamond
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Cormorant Garamond
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0.06em
  mono:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: 8px
  md: 10px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  section: 96px
  gutter: 24px
  margin: 32px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.secondary-foreground}"
    rounded: "{rounded.lg}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
  card:
    backgroundColor: "{colors.surface-elevated}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
---

# Design System (SaaS / White-label)

## Overview

**Brand spelling:** always **DrishX**.

This site sells **DrishX as white-label software** to lens companies and wholesalers. It is not the shop-facing ordering landing.

Marketing UI shares amber `#F0A132` + ink/surfaces with the live product apps.

### Audience split (locked)

| Site | Buyer | Primary CTA |
|------|--------|-------------|
| `drishx-landing-page` | Optical shops | Get the app / contact desk |
| `drishx-saas-page` (this repo) | Lens brands / manufacturers | Book a demo |

### Aesthetic direction (locked)

Modern 2020s **product SaaS** site: sharp, calm, confident tech-brand energy (Linear / Vercel / Stripe-era craft applied to optical wholesale software).

It is **not**:
- a shop download storefront or App Store promo page
- a 2015 WordPress brochure
- heritage optical atelier pastiche
- generic purple AI-SaaS slurry with fake logo walls and metric strips

**Feel:** bold type hierarchy, intentional negative space, soft amber atmosphere, product UI frames. Primary story is white-label: their brand on the DrishX engine.

**Scope:** public marketing only (demo request, light legal links). Login may link out. No signup/KYC flows on this page.

## Colors

Exact tokens. Do not reinterpret into Material blue-grays or brown ambers.

| Token | Value | Rule |
|-------|--------|------|
| Primary | `#F0A132` | Only strong accent / CTAs |
| Primary hover | `#E8941F` | |
| Primary foreground | `#0B0F14` | Always text on amber, never white on amber |
| Dark surface | `#0B0F14` | |
| Dark elevated | `#0F1620` | |
| Dark ink | `#EAF0FA` | |
| Dark muted | `#AAB2C0` | |
| Borders | amber at ~22-45% opacity | Not cold gray chrome |
| Glow | soft amber radial only | No purple/neon bloom |

## Typography

- **Display / hero:** Cormorant Garamond, large, tight tracking
- **UI / body:** Geist
- **Mono (rare):** Geist Mono for section captions
- Never Inter / Roboto / system UI as the brand face
- Do not use the em dash character in copy

## Layout

Desktop-first. Section shell: `px-6 py-24 lg:px-12` + inner `max-w-7xl`.

**Hero:** one composition: brand, one headline, short support, CTA group, one product stage. No cards, stats, or QR in the first viewport.

**Section captions:** mono labels like `[ PRODUCT ]`, `[ YOUR BRAND ]`, `[ ROLLOUT ]` are allowed.

Cards only where they support interaction (demo form / contact channels).

## Components

- **Primary CTA:** `#F0A132` fill, `#0B0F14` text, hover `#E8941F`, label **Book a demo**
- **Secondary:** quiet outline
- **Nav:** logo, Product, White label, Rollout, FAQ, Book a demo
- **Footer:** asymmetric logo + copyright left; email + Privacy + Terms right
- **Icons:** simple line; amber or ink. No emoji decoration

## Do's and Don'ts

**Do**
- Sell the software platform to brands
- Keep exact `#F0A132` / `#0B0F14` / `#EAF0FA` tokens
- Put **DrishX** as a hero-level brand signal
- Show white-label / product UI stages

**Don't**
- Lead with shop App Store download as the hero job
- Use pills, pulse dots, shield reassurance, fake logos, metric spam
- Use white text on amber
- Use em dashes in UI copy
