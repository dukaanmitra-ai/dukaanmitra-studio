---
name: "DukaanMitra Studio — Modern Mercantile"
description: "High-trust Obsidian Ink, Mercantile Gold, and WhatsApp Mint design system for Bharat MSMEs, jewellers, and D2C storefronts."
---

# Design System: DukaanMitra Studio (Modern Mercantile)

## 1. Visual Theme & Atmosphere

High-trust, zero-bloat **Modern Mercantile** aesthetic engineered by **AEMY Intelligence Labs (`UDYAM-UP-43-0216729`, Kanpur)** for Bharat MSME owners, jewellers, and D2C storefronts. Deep obsidian ledger dark surfaces (`#040507`) pair with warm **Mercantile Gold (`#C59B57`)** highlights and crisp **WhatsApp Mint (`#25D366`)** action triggers, ensuring immediate scanability and `3-Second Magic` conversion in both low-light shop counters and daylight paper-white mode (`#FAFAFA`).

## 2. Color Palette & Roles

### Primary Foundation
- **Mercantile Ink (`#040507` / `hsl(220 20% 2%)`)**: Primary dark canvas background across sections and full-bleed canvases.
- **Obsidian Ledger Card (`#08090D` / `hsl(220 20% 4%)`)**: Primary card, drawer, popover, and glassmorphic container surface (`--card`).
- **Elevated Ledger Surface (`#0D1017` / `hsl(220 22% 6%)`)**: Subtle contrast container surface (`--secondary`) for interactive badges and nested panels.
- **Paper White (`#FAFAFA` / `hsl(0 0% 98%)`)**: Light-mode root background (`--background` under `.light`) and crisp foreground ink on dark surfaces.

### Accent & Interactive
- **WhatsApp Mint (`#25D366` / `hsl(142 70% 49%)`)**: Primary interactive CTA fill, WhatsApp workflow indicators, live telemetry bars, and active selection states (`--primary`). In `.light` mode, shifts to `#16A34A` (`hsl(142 76% 36%)`) for WCAG AA contrast.
- **Mercantile Gold (`#C59B57` / `hsl(40 48% 56%)`)**: Brand signature accent, focus ring (`--ring`), gold jewelry highlights, serif emphasis spans, and hairline border glow (`--accent`, `--secondary-foreground`).
- **Mercantile Candy Spectrum (`linear-gradient(135deg, #C59B57, #25D366, #DFBE82)`)**: Hero kinetic gradients, shimmer CTAs, and active beacon sweeps.

### Typography & Text Hierarchy
- **Paper Crisp (`#FAFAFA` / `hsl(0 0% 98%)`)**: Primary headlines and body copy on dark mode (inverts to Mercantile Ink `#090B0F` in `.light`).
- **Ledger Slate (`#A6AAB4` / `hsl(220 8% 68%)`)**: Supporting subtitles, feature specs, and blueprint metadata (`--muted-foreground`).
- **Ledger Hairline (`#232730` / `hsl(220 14% 16%)`)**: Structural `1px` borders, dividers, and input strokes (`--border`, `--input`).

### Functional Status States
- **Verified Mint (`#25D366`)**: System online badges, double-entry ledger balance synced, SEO 100/100 score.
- **Alert Crimson (`#EF4444` / `hsl(0 84% 60%)`)**: Destructive actions, diagnostic warnings, and validation errors (`--destructive`).

```yaml
colors:
  primary: "#25D366"
  on-primary: "#040507"
  mercantile-gold: "#C59B57"
  on-mercantile-gold: "#040507"
  gold-light: "#DFBE82"
  surface: "#040507"
  on-surface: "#FAFAFA"
  surface-card: "#08090D"
  on-surface-card: "#FAFAFA"
  surface-elevated: "#0D1017"
  on-surface-elevated: "#FAFAFA"
  muted: "#A6AAB4"
  border: "#232730"
  success: "#25D366"
  on-success: "#040507"
  error: "#EF4444"
  on-error: "#1C1C1C"
  paper-white: "#FAFAFA"
```

## 3. Typography Rules

- **Display (`Boldonse`, serif fallback)**: Kinetic uppercase hero statements (`font-display`), huge editorial section titles (`48px`–`120px`, tight tracking `-0.02em`), and architectural labels.
- **Body (`Josefin Sans`, sans-serif fallback)**: Clean geometric copy (`font-body`) at `16px–18px` (`1.6` line-height), card descriptions (`14px`), and form inputs.
- **Technical Monospace (`ui-monospace`)**: Telemetry readouts (`INP < 50ms`, `LCP 0.8s`), system IDs, SKU badges, and INR currency tabular figures (`₹1,199`–`₹49,999`).
- **Accent Specialties**: `Roboto Condensed`, `Sloops`, and `Valerie Angel` loaded cleanly for stylized overlays and editorial callouts.

```yaml
typography:
  display-lg:
    fontFamily: "Boldonse"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: "Boldonse"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Boldonse"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: "Boldonse"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: "Boldonse"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Josefin Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Josefin Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Josefin Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: "Josefin Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.06em
  label-sm:
    fontFamily: "Josefin Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.12em
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.3
```

## 4. Component Stylings

- **Primary Buttons & CTAs**: Rounded pills (`rounded-full`) with `px-8 py-4` padding, `#25D366` solid mint or gold-to-mint shimmer fill, `#06070A` dark ink text, and magnetic hover scale (`scale(1.05)`).
- **Secondary Buttons**: Translucent card surface (`bg-card/50`) with `1px solid hsl(var(--border))` or `border-primary/40`, backdrop blur, and gold hover elevation.
- **System & Starter Kit Cards**: Rounded containers (`1.5rem`–`2.5rem`) on `bg-card` with `1px` border (`border-border` elevating to `border-primary/40` on hover), `24px–32px` internal padding, preview SVG/Mimik frame, and direct `"Guide Me"` interactive preview trigger.
- **Navigation & Floating Companions**: Full-screen radial strip navigation with `BrandLogo` SVG mark, floating `AuditSemicircle` trigger (`FREE AUDIT` spinning SVG ring in `hsl(var(--primary))`), and draggable **Munim AI** companion (`#040507` badge with `#C59B57` gold crown + `#25D366` status beacon).
- **Inputs & Forms**: `bg-card/60` with `border-border`, `rounded-xl`, `44px+` touch target height, and `ring-accent` (`#C59B57`) focus outline.

```yaml
rounded:
  card: 24px
  card-lg: 32px
  frame: 16px
  control: 12px
  pill: 9999px

motion:
  snappy:
    duration: 200ms
    timingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"
  orbital:
    duration: 400ms
    timingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
```

## 5. Layout Principles

- **Container & Grid**: Max container width `1400px` (`2xl` container, centered with `2rem` gutters) and `1800px` wide gallery grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3` with `24px–32px` gap).
- **Safe-Area & Mobile Discipline**: Root shell uses `viewportFit: "cover"` with `env(safe-area-inset-*)` offsets on all fixed corner controls (`FullScreenNav`, `AuditSemicircle`, `InteractivePet`).
- **Motion & 3-Second Magic**: Hardware-accelerated transforms (`GSAP`, `Framer Motion`, deterministic SVG beacons) with strict `prefers-reduced-motion` bypass and low-network `DataSaver` fallbacks.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  section: 64px
```

## 6. Design System Notes for Stitch Generation

- **Atmosphere keywords**: Modern Mercantile, Obsidian Ledger `#040507`, Mercantile Gold `#C59B57`, WhatsApp Mint `#25D366`, Paper White `#FAFAFA`, Bharat MSME SaaS, high-contrast tabular INR currency, zero clutter.
- **Component prompts**:
  - *"Hero section on `#040507` Obsidian Ink canvas with Boldonse uppercase editorial typography, live storefront preview frames bordered in `1px #232730`, and translucent circular `AI ANALYZE` + solid `#25D366` Mint `AI ONBOARD` orbital CTAs."*
  - *"Three-column built-systems blueprint grid on `#08090D` cards with `1.5rem` corners, `#C59B57` gold sector badges (`Munim ERP`, `Royal D2C`, `Dukan Doctor`), Mimik 'Guide Me' pill buttons, and clear INR starter pricing (`₹1,199`, `₹1,499`, `₹2,499`, `₹4,999`)."*

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
