---
version: "DESIGN.md Pro"
name: Annura Web Design System
adaptedFrom: Perplexity Analysis (getdesign.md)
license: "getdesign.md License — https://getdesign.md/license"
# Layout, typography scale, spacing, radius, elevation, and component restraint adapted from getdesign.md's Perplexity Analysis, using Annura's Grain & Aura color palette and Instrument Serif + Instrument Sans typography.
description: "Annura's web design language — a calm, near-white editorial and mindful nutrition surface where deep matcha-ink replaces harsh black, faint border hairlines and tonal surfaces draw every boundary, a single matcha fill marks the committed action, warm terracotta and slate accents are rationed to semantic states, and Instrument Serif turns hero statements and section headings into editorial pages."

colors:
  primary: "hsl(var(--primary))" # Light #3E5D49 Deep Matcha | Dark #8EBB9F Sage
  on-primary: "hsl(var(--primary-foreground))" # Light #FFFFFF | Dark #121616
  primary-soft: "hsl(var(--primary-soft))" # Light #558066 | Dark #9ECEAF
  canvas: "hsl(var(--background))" # Light #FBFBF9 Oat Milk | Dark #121616 Night Aura
  surface: "hsl(var(--surface))" # Light #FFFFFF | Dark #1A2121
  surface-subtle: "hsl(var(--surface-hi))" # Light #F1F1EC | Dark #232B2B
  surface-tonal: "hsl(var(--surface-hi))" # Tonal fills for secondary controls
  toggle-track: "hsl(var(--surface-hi))"
  ink: "hsl(var(--text-main))" # Light #2C3333 | Dark #F0F4F4
  ink-muted: "hsl(var(--text-muted))" # Light #6B7280 | Dark #94A3A3
  ink-subtle: "hsl(var(--text-muted) / 0.75)"
  ink-deep: "#121616" # Dark base behind media panels
  hairline: "hsl(var(--border))" # Light #E5E7EB | Dark rgba(255,255,255,0.12)
  hairline-soft: "hsl(var(--border) / 0.6)"
  accent: "hsl(var(--primary))" # Matcha accent for badges & highlights
  accent-bright: "hsl(var(--sage))" # Fill-only Sage #7A9D8C | Dark #8EBB9F
  accent-tint: "hsl(var(--primary) / 0.1)"
  slate: "hsl(var(--slate))" # #4B6B8A | Dark #769CBE
  warning: "hsl(var(--warning))" # Fill-only Amber #E2B97B | Dark #ECC894
  warning-text: "hsl(var(--warning-text))" # Text-safe #7A5A22 | Dark #ECC894
  disabled: "hsl(var(--text-muted) / 0.45)"
  positive: "hsl(var(--success))" # #3E5D49 | Dark #8EBB9F
  negative: "hsl(var(--error))" # Warm Terracotta #9C4530 | Dark #E39478

typography:
  display-hero:
    fontFamily: Instrument Serif
    fontSize: 48px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 0
  heading-section:
    fontFamily: Instrument Serif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0
  heading-faq:
    fontFamily: Instrument Serif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 43.2px
    letterSpacing: 0
  heading-feature:
    fontFamily: Instrument Serif
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0
  headline-story:
    fontFamily: Instrument Serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 35px
    letterSpacing: 0
  story-body:
    fontFamily: Instrument Serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  prompt-title:
    fontFamily: Instrument Sans
    fontSize: 26px
    fontWeight: 400
    lineHeight: 39px
    letterSpacing: -0.13px
  price:
    fontFamily: Instrument Sans
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  button-lg:
    fontFamily: Instrument Sans
    fontSize: 18px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0
  body:
    fontFamily: Instrument Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0
  body-strong:
    fontFamily: Instrument Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0
  button-md:
    fontFamily: Instrument Sans
    fontSize: 16px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0
  ui:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0
  ui-strong:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0
  button-sm:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0
  body-sm:
    fontFamily: Instrument Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19.5px
    letterSpacing: 0
  caption:
    fontFamily: Instrument Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0
  caption-strong:
    fontFamily: Instrument Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0
  caption-bold:
    fontFamily: Instrument Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0
  micro:
    fontFamily: Instrument Sans
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16.5px
    letterSpacing: 0
  tabular:
    fontFamily: Instrument Sans
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  composer: 20px
  frame: 24px
  panel: 32px
  band: 48px
  full: 9999px

spacing:
  xxs: 2px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  section: 128px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.lg}"
    padding: 0 24px
    height: 56px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.lg}"
    padding: 0 24px
    height: 56px
  button-plan:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 37px
  button-auth:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 0 16px
    height: 40px
  button-auth-tonal:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.md}"
    padding: 0 16px
    height: 40px
  button-tonal-sm:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 32px
  button-outline-sm:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 32px
  button-disabled:
    backgroundColor: "{colors.disabled}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 32px
  button-header-pill:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.button-md}"
    rounded: "{rounded.full}"
    padding: 0 16px
    height: 40px
  button-plans-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.full}"
    padding: 0 8px
    height: 24px
  mode-toggle:
    backgroundColor: "{colors.toggle-track}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    padding: 2px
    height: 36px
  mode-toggle-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.full}"
    padding: 0 12px 0 8px
    height: 32px
  domain-tab:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 10px 20px
    height: 40px
  domain-tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 10px 20px
    height: 40px
  filter-pill:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  filter-pill-active:
    backgroundColor: "{colors.surface-tonal}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.full}"
    padding: 0 12px
    height: 32px
  topic-chip:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: 0 12px 0 8px
    height: 32px
  query-chip:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    padding: 16px 24px
    height: 56px
  badge-new:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
    typography: "{typography.micro}"
    rounded: "{rounded.full}"
    padding: 3px 6px
  badge-popular:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
  starter-card:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.lg}"
    padding: 16px
    height: 90px
  pricing-tier:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.lg}"
    padding: 24px
  pricing-tier-featured:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.price}"
    rounded: "{rounded.lg}"
    padding: 24px
  plan-band:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink}"
    typography: "{typography.heading-feature}"
    rounded: "{rounded.band}"
    padding: 128px 16px
  media-panel:
    backgroundColor: "{colors.ink-deep}"
    rounded: "{rounded.panel}"
    height: 553px
  demo-frame:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.frame}"
  faq-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.none}"
    padding: 20px 0
    height: 64px
  plugin-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-strong}"
    rounded: "{rounded.lg}"
    padding: 12px
  news-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.story-body}"
    rounded: "{rounded.lg}"
    width: 229px
  lead-story:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.headline-story}"
    rounded: "{rounded.none}"
    padding: 32px 0 0
  widget-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.lg}"
    padding: 16px
  input-email:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: 8px 16px
    height: 38px
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.ui}"
    rounded: "{rounded.md}"
    padding: 0 12px
    height: 40px
  top-bar:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-strong}"
    height: 64px
  legal-links:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.caption-strong}"
---

## Overview

Annura's web presence is built on **editorial restraint**. Instead of heavy drop shadows, neon gradients, or oversized rounded chrome, the page is carried by calm contrast: warm Oat Milk (`#FBFBF9`) or Night Aura (`#121616`) canvases, deep charcoal-teal ink (`{colors.ink}`), and faint `1px` hairlines (`{colors.hairline}`, `{colors.hairline-soft}`).

Color is rationed with discipline. The committed primary action uses Deep Matcha (`{colors.primary}`)—never harsh black or generic blue. Secondary actions use tonal surface fills (`{colors.surface-tonal}`) or `1px` hairline outlines (`{colors.hairline}`). Warm Amber (`{colors.warning-text}`) and Warm Terracotta (`{colors.negative}`) appear only for semantic status, alerts, and honest trade-offs.

Typography does the expressive work. **Instrument Sans** (`400`–`700`) runs the entire interface—navigation, buttons, cards, badges, FAQs, and tabular metrics. **Instrument Serif** (`400` normal and italic, never bold) takes over wherever the page wants to feel editorial: the hero headline, major section headings, and marketing statements. Sections alternate `{colors.canvas}` with subtle `{colors.surface-subtle}` bands and crisp `1px`-bordered `{colors.surface}` cards.

**Key Characteristics:**
- `{colors.ink}` (`#2C3333` light / `#F0F4F4` dark) replaces pure black/white for all text; muted text derives from `--text-muted`.
- Deep Matcha `{colors.primary}` is the only filled brand action color; secondary actions are tonal (`{colors.surface-tonal}`) or hairline outlines.
- Hairlines are faint `1px` borders (`{colors.hairline}`, `{colors.hairline-soft}`), never heavy dark borders.
- **Instrument Serif** for editorial headlines (`h1`, `h2` at `400` only); **Instrument Sans** for every control, `h3`–`h6`, and body paragraph.
- Pills (`{rounded.full}`) for badges, toggles, and chips; `{rounded.md}` (`8px`) or `{rounded.lg}` (`12px`–`16px`) for buttons and cards.
- Shadows are rare and soft; depth comes from `{colors.surface}` cards sitting on `{colors.canvas}`.

## Colors

### Brand & Accent
- **Deep Matcha** (`{colors.primary}` — `#3E5D49` light / `#8EBB9F` dark): primary fill on `"Pre-Register"`, `"Get Pro"`, primary CTAs, and active domain tabs.
- **On Matcha** (`{colors.on-primary}` — `#FFFFFF` light / `#121616` dark): labels and icons on primary fills.
- **Matcha Soft** (`{colors.primary-soft}` — `#558066` light / `#9ECEAF` dark): gradient partner for `.bg-gradient-matcha-cta`.
- **Matcha Sage (Fill-Only)** (`{colors.accent-bright}` — `#7A9D8C` light / `#8EBB9F` dark): aura glows and fill accents. *Never use for text (`2.99:1` fails WCAG AA).*
- **Slate Clarity** (`{colors.slate}` — `#4B6B8A` light / `#769CBE` dark): secondary outline button border/text and informational highlights.
- **Matcha Tint** (`{colors.accent-tint}` — `hsl(var(--primary) / 0.1)`): pill badge fills behind `"Pre-Registration & Open Testing Live"` and `"Start here"`.

### Surface
- **Canvas** (`{colors.canvas}` — `#FBFBF9` Oat Milk light / `#121616` Night Aura dark): page background, editorial sections, FAQ, and footer.
- **Surface** (`{colors.surface}` — `#FFFFFF` light / `#1A2121` dark): cards, pricing tiers, comparison tables, and modal/drawer panels.
- **Subtle Surface** (`{colors.surface-subtle}` — `#F1F1EC` light / `#232B2B` dark): starter cards, marquee bands, plan bands, and tonal fills.

### Text
- **Ink** (`{colors.ink}` — `#2C3333` light / `#F0F4F4` dark): headings, body text, and primary labels.
- **Ink Muted** (`{colors.ink-muted}` — `#6B7280` light / `#94A3A3` dark): descriptions, header links, meta labels, and inactive tabs.
- **Ink Subtle** (`{colors.ink-subtle}`): placeholders and footer legal notices.
- **Ink Deep** (`{colors.ink-deep}` — `#121616`): dark base behind media panels.

### Semantic
- **Hairline** (`{colors.hairline}` — `#E5E7EB` light / `rgba(255,255,255,0.12)` dark): card borders, dividers, input borders, and outline buttons.
- **Hairline Soft** (`{colors.hairline-soft}`): subtle section rules and table row dividers.
- **Positive Matcha** (`{colors.positive}` — `#3E5D49` / `#8EBB9F`): positive indicators and included features.
- **Warm Amber** (`{colors.warning}` fill `#E2B97B`, `{colors.warning-text}` text-safe `#7A5A22` light / `#ECC894` dark): caution notes and trials. *Never use `text-warning` in light mode (`1.77:1`).*
- **Warm Terracotta** (`{colors.negative}` — `#9C4530` light / `#E39478` dark): error states, destructive actions, and missing features.

### Brand Aura Tint
Featured cards and hero backgrounds may carry a faint radial sage glow (`hsl(var(--sage) / 0.12)`). It reads as an ambient tint, never a loud gradient.

## Typography

### Font Family
**Instrument Sans** (`var(--font-instrument-sans)`) is the interface face: a modern grotesque set at `400` and `500` (with `600`–`700` only for small labels, wordmarks, and UI headings). **Instrument Serif** (`var(--font-instrument-serif)`) is the editorial serif for hero headlines and section headings, strictly locked to `400` (`normal` and `italic`). Tabular numbers use `Instrument Sans` with `tabular-nums`.

### Hierarchy

| Token | Font | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|---|
| `{typography.display-hero}` | Instrument Serif | 48px (`3.5rem`–`5.25vw`) | 400 | 48px (`1.04`) | 0 | Hero headline |
| `{typography.heading-section}` | Instrument Serif | 36px (`2.5rem`–`3.75rem`) | 400 | 40px (`1.1`) | 0 | Section headings (`h2`) |
| `{typography.heading-faq}` | Instrument Serif | 36px | 400 | 43.2px | 0 | FAQ section title |
| `{typography.heading-feature}` | Instrument Serif | 30px | 400 | 36px | 0 | Plan band & feature headings |
| `{typography.headline-story}` | Instrument Serif | 28px | 400 | 35px | 0 | Editorial sub-headings |
| `{typography.story-body}` | Instrument Serif | 16px | 400 | 24px | 0 | Editorial pull quotes (when serif) |
| `{typography.prompt-title}` | Instrument Sans | 26px | 400 | 39px | -0.13px | Large statement prompts |
| `{typography.price}` | Instrument Sans | 30px | 500 | 36px | 0 | Plan prices & large numbers |
| `{typography.button-lg}` | Instrument Sans | 18px | 500 | 36px | 0 | 56px hero buttons |
| `{typography.body}` | Instrument Sans | 16px | 400 | 24px | 0 | Lead copy, paragraphs, body text |
| `{typography.body-strong}` | Instrument Sans | 16px | 500 | 24px | 0 | FAQ questions, header links, plan buttons |
| `{typography.button-md}` | Instrument Sans | 16px | 500 | 32px | 0 | Standard buttons, header pill |
| `{typography.ui}` | Instrument Sans | 14px | 400 | 20px | 0 | Nav items, inputs, topic chips |
| `{typography.ui-strong}` | Instrument Sans | 14px | 500 | 20px | 0 | Card titles, tabs, pills |
| `{typography.button-sm}` | Instrument Sans | 14px | 500 | 28px | 0 | 32px compact buttons |
| `{typography.body-sm}` | Instrument Sans | 13px | 400 | 19.5px | 0 | Secondary descriptions |
| `{typography.caption}` | Instrument Sans | 12px | 400 | 16px | 0 | Card descriptions, plan perks |
| `{typography.caption-strong}` | Instrument Sans | 12px | 500 | 16px | 0 | Meta labels, legal links |
| `{typography.caption-bold}` | Instrument Sans | 12px | 700 | 16px | 0 | Highlighted perks |
| `{typography.micro}` | Instrument Sans | 11px | 500 | 16.5px | 0 | `"NEW"` / status badges |
| `{typography.tabular}` | Instrument Sans | 12px | 400 | 16px | 0 | `tabular-nums` counters & codes |

### Principles
Two voices from the same superfamily, split by job:
1. **Instrument Serif is NEVER bold (`400` only).** Enforce `font-weight: 400 !important; font-synthesis-weight: none;` on `h1, h2, .font-heading` and `.prose :is(h1, h2)` so browsers never synthesize faux bold.
2. **Never use negative tracking on Instrument Serif.** Keep `letter-spacing: 0` (`tracking-normal`) on `Instrument Serif`; use `-0.025em` (`tracking-tight`) only on `Instrument Sans` (`h3`, wordmarks, `#philosophy` statements).
3. **Keep `Instrument Serif` upright (`normal`) in `h1` and `h2` headlines** (avoid mixing italic words inside regular headlines); keep UI labels, `h3`–`h6`, badges, and table headers in `Instrument Sans`.
4. **Keep body copy at `16px` (`text-base` / `text-base md:text-lg`)** so `Instrument Serif` headlines maintain a `3:1`+ scale contrast.

## Layout

### Spacing System
An 8px rhythm with 2px and 4px steps for tight controls: `{spacing.xxs}` 2px inside toggles, `{spacing.xs}` 4px tight gaps, `{spacing.sm}` 8px between list items, `{spacing.md}` 12px card padding, `{spacing.lg}` 16px widget padding, `{spacing.xl}` 24px pricing/bento padding, `{spacing.xxl}` 32px between sections/stories, and `{spacing.section}` 128px between major bands.

### Grid & Container
Long-form editorial pages (About, Pricing, Legal, Comparisons) use `max-w-4xl` (`896px`). Marketing grids (Hero, Bento, Get App) use `max-w-7xl` (`1280px`). Hero top padding stays compact (`pt-32 pb-20 md:pt-40 md:pb-28`) so the headline, CTAs, and phone mockup sit above the fold.

### Whitespace Philosophy
Generous empty canvas around a single focal statement. Separate stories and FAQ items with `1px` hairlines and `32px` gaps rather than heavy boxes; major sections breathe at `96px`–`128px` vertical padding.

### Responsive Strategy

| Name | Width | Behavior |
|---|---|---|
| `2xl` | 1536px | Widest container |
| `xl` | 1280px | Desktop default (`max-w-7xl`) |
| `lg` | 1024px | Two-column hero & bento grid expand |
| `md` | 768px | Pill nav links appear; two-up rows stack below |
| `sm` | 640px | Single column; mobile nav drawer active |

* **Touch Targets:** Small buttons and chips are `32px` tall; standard header controls are `36px`–`40px`; hero CTAs are `56px` tall.
* **Smooth Scrolling:** `<ReactLenis root>` handles smooth scrolling—never set `scroll-behavior: smooth` on `html` in CSS.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 | Flat on `{colors.canvas}` | Editorial sections, FAQ rows, footer |
| 1 | 1px `{colors.hairline-soft}` outline, `0 1px 2px rgba(0,0,0,0.05)` | Standard cards, comparison tables, widgets |
| 2 | 1px `{colors.hairline}` ring + soft shadow / `--shadow` aura | Featured cards, mobile nav drawer, sign-in panels |
| 3 | `0 10px 15px -3px rgba(0,0,0,0.1)` | Sticky showcase frames, phone mockups |

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.none}` | 0px | FAQ rows, editorial dividers |
| `{rounded.xs}` | 4px | Inline links, small thumbnails |
| `{rounded.sm}` | 6px | Topic chips, compact badges |
| `{rounded.md}` | 8px | Compact buttons, inputs |
| `{rounded.lg}` | 12px | Cards, pricing tiers, hero buttons |
| `{rounded.xl}` | 16px | Bento cards, showcase cards (`rounded-2xl` max for standard cards) |
| `{rounded.composer}` | 20px | Input/form containers |
| `{rounded.frame}` | 24px | Showcase/demo frames |
| `{rounded.panel}` | 32px | Large media panels |
| `{rounded.band}` | 48px | Full-width rounded section bands |
| `{rounded.full}` | 9999px | Pill nav, mode toggles, tabs, chips, CTA pills |

### Photography & Image Geometry
App screenshots and editorial photos sit inside `rounded-xl` / `rounded-2xl` (`16px`–`24px`) frames with `1px` `{colors.hairline}` borders. Never apply `mix-blend-luminosity` over `bg-surface`—use `grayscale opacity-80` with a `bg-gradient-to-t from-background via-background/60 to-transparent` scrim instead.

## Components

### Buttons
- **`button-primary` (`AnnuraButton` default):** `{colors.primary}` / `.bg-gradient-matcha-cta` fill, `{colors.on-primary}` label in `{typography.button-lg}`, `{rounded.full}` or `{rounded.lg}`, `56px` tall for hero CTAs (`40px` in nav).
- **`button-outline` (`AnnuraButton` secondary):** `{colors.canvas}` fill, `1px`–`2px` `{colors.slate}` or `{colors.hairline}` border, `{typography.button-lg}`.
- **`button-tonal-sm` / `button-outline-sm`:** `32px` tall secondary actions in `{colors.surface-tonal}` or `{colors.canvas}` with `1px` `{colors.hairline}`.
- **`button-header-pill`:** `40px` tall `{rounded.full}` pill in the floating glass navbar.

### Cards & Containers
- **`AnnuraAuraCard` / `pricing-tier`:** `{colors.surface}` fill, `1px` `{colors.hairline}` border, `{rounded.xl}` (`16px`–`24px`), `24px` padding (`p-6`). Flatten cards in long lists (level 1 border only, no aura glow).
- **`pricing-tier-featured`:** `{colors.canvas}` fill with faint sage radial tint and `1px` `{colors.primary}`/`{colors.accent-bright}` outline.
- **`faq-row`:** `{colors.canvas}`, square corners, `20px 0` padding, `1px` `{colors.hairline-soft}` divider.
- **`badge-new` / `badge-popular`:** `{colors.accent-tint}` fill, `{colors.accent}` text in `{typography.micro}` / `{typography.caption-strong}`, `{rounded.full}` or `{rounded.sm}`.

### Inputs & Navigation
- **`input-email` / `AnnuraTextField`:** `{colors.surface}` fill, `1px` `{colors.hairline}` border, `{colors.ink}` text in `{typography.ui}`, `{rounded.md}`, `38px`–`40px` tall.
- **`top-bar`:** Floating glass pill on `{colors.surface}` at 70% opacity with `backdrop-blur-xl` and `1px` `{colors.hairline}` border; collapses links into a `rounded-2xl` mobile drawer below `md`.
- **`legal-links`:** `{colors.ink-subtle}` text in `{typography.caption-strong}` at the foot of the page.

## Do's and Don'ts

### Do
- Set all text in `{colors.ink}` and derive muted levels from `{colors.ink-muted}`, never from pure `#000000` or `#FFFFFF`.
- Reserve `{colors.primary}` (Deep Matcha) for the one committed primary action in a view.
- Use tonal fills (`{colors.surface-tonal}`) or `1px` `{colors.hairline}` outlines for secondary actions.
- Draw every boundary with `{colors.hairline}` or `{colors.hairline-soft}` at `1px`; let `{colors.surface}` cards on `{colors.canvas}` supply depth.
- Keep **Instrument Serif** strictly at `400` (`normal` / `italic`) for `h1` and `h2` (`letter-spacing: 0`), and keep all controls, `h3`–`h6`, badges, and `tabular-nums` metrics in **Instrument Sans**.
- Use `{rounded.full}` for pills/toggles/chips, and `{rounded.md}`–`{rounded.xl}` (`8px`–`16px`) for buttons and cards.
- Mirror directional icons under RTL using `rtl:-scale-x-100`.

### Don't
- Don't ever bold **Instrument Serif** (`font-bold`, `font-semibold`, `font-medium` are banned on `h1`, `h2`, `.font-heading`).
- Don't use `tracking-tight` on **Instrument Serif** or set interface labels/table headers in the serif.
- Don't use fill-only tokens (`text-sage`, `text-warning` without `-text`) for text—they fail WCAG AA.
- Don't add heavy drop shadows to standard cards; level 1 is a `1px` hairline with a subtle whisper shadow.
- Don't use `mix-blend-luminosity` on images over `bg-surface`.
- Don't add `scroll-behavior: smooth` to `html` when `<ReactLenis root>` is active.
