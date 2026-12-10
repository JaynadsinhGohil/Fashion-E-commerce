# Design System — MAISON ÉLÉRA

Last updated: 2026-12-10

## Visual direction
- Brand personality: Elegant, exclusive, minimal, sophisticated, artistic, contemporary, timeless
- Audience impression: Quiet architectural luxury inspired by Parisian and Milanese haute-minimalist fashion houses
- Design references: Editorial lookbooks, travertine architectural light, museum-grade typography
- Principles: Generous whitespace, sharp hairline geometry (`0px`–`2px` radius), asymmetric editorial compositions, zero excessive gradients or rounded-card clutter

## Color tokens (Light: Warm Ivory / Dark: Nocturne Atelier)
| Token | Light Value | Dark Value (`.dark`) | Use |
|---|---|---|---|
| Background (`--elera-bg` / `bg-ivory`) | `#FAF8F5` | `#0E0D0C` | Main page canvas |
| Surface (`--elera-surface` / `bg-offwhite`) | `#F4EFEA` | `#181615` | Image plinths, secondary sections, drawers |
| Secondary (`--elera-beige` / `bg-beige`) | `#E8DFD5` | `#23201E` | Hover washes, newsletters, progress tracks |
| Text (`--elera-ink` / `text-obsidian`) | `#0F0E0D` | `#F5F0E8` | Primary display ink, primary CTAs |
| Charcoal (`--elera-charcoal` / `text-charcoal`) | `#2C2A29` | `#D8D0C5` | Body copy |
| Muted text (`--elera-stone` / `text-stone`) | `#6E6A65` | `#9E968D` | Captions, micro-labels, metadata |
| Accent (`--elera-champagne` / `text-champagne`) | `#C5A880` | `#C8A97E` | Champagne gold highlights, focus rings, active theme icon |
| Border (`--elera-border` / `border-hairline`) | `#DDD5CA` | `#2E2A27` | 1px architectural rules and dividers |
| Success (`--elera-success`) | `#3D5A45` | `#7EA888` | Bag confirmation and valid newsletter feedback |
| Warning (`--elera-warning`) | `#8C6D46` | `#D5B485` | Demo checkout disclosure notice |
| Error (`--elera-error`) | `#8C3B3B` | `#D87A7A` | Validation errors |

## Typography
- Display font: `Cormorant Garamond` (weights 300, 400, 500, 600; normal & italic) via `next/font/google`
- Body font: `Plus Jakarta Sans` (weights 300, 400, 500, 600)
- Mono font: `JetBrains Mono` (weight 400) for SKUs, garment specs, demo order codes
- Heading scale: Oversized campaign hero (`text-5xl sm:text-7xl lg:text-[5.75rem]`), section headlines (`text-4xl sm:text-5xl lg:text-6xl`), `line-height: 0.96`, `letter-spacing: -0.02em`
- Body size/line-height: `14px–16px` (`0.875rem–1rem`), `1.6–1.85` line height; tracked uppercase micro-labels (`0.6875rem`, `0.22em` tracking)
- Font weights: Light `300` for display headings; Regular `400` & Medium `500` for body and labels

## Layout and spacing
- Main content max width: `1440px` (`max-w-[1440px]`)
- Page gutter: `px-4 sm:px-8 lg:px-12`
- Spacing scale: Editorial section rhythm `py-20 lg:py-28` / `lg:py-32`
- Grid rules: 12-column asymmetric editorial spreads (`lg:grid-cols-12`), 3- and 4-column product grids (`gap-x-6 gap-y-12`)
- Breakpoints: Mobile (`<640px`), Tablet (`sm: 640px`, `md: 768px`), Laptop (`lg: 1024px`), Desktop (`xl: 1280px`)

## Components
- Buttons: Sharp `0px`–`2px` radius, uppercase tracked labels, high-contrast `#0F0E0D` fill or hairline outline
- Inputs: 1px `#DDD5CA` border, `#FAF8F5` surface, focus `#0F0E0D` border + `#C5A880` ring
- Cards: `ProductCard` with `3:4` photography plinth, hover scale (`1.05`), color swatches, wishlist toggle, Quick View, and instant Add-to-Bag
- Navigation: Rotating `AnnouncementBar`, adaptive `SiteHeader` (transparent over hero, warm ivory on scroll, mega-dropdowns, animated mobile full-screen drawer), `SearchOverlay`
- Dialogs: `QuickViewDialog`, `SizeGuideDialog`, expanded PDP image lightbox (`Dialog`), slide-over `CartDrawer` (`Sheet`)
- Tables: Size & Fit tables (`cm` & `EU/US` footwear conversions) inside `Tabs`
- Feedback states: Empty bag state, empty wishlist state, inline Zod form validation errors, newsletter confirmation

## Radius, borders and elevation
- Radius scale: `0px`–`2px` (`--radius: 2px`) across buttons, inputs, cards, and modals
- Border style: Crisp `1px` `#DDD5CA` hairline dividers; no heavy drop shadows
- Shadow/elevation rules: Flat architectural layering separated by subtle surface contrast (`#FAF8F5` vs `#F4EFEA` vs `#0F0E0D`)

## Motion
- Duration: `0.28s–0.45s` for UI/drawers; `0.65s–1.05s` for editorial reveals; `1.6s` for initial hero zoom
- Easing: `[0.22, 1, 0.36, 1]` luxury deceleration curve
- Hover/focus behavior: Smooth image scale (`1.05`), magnetic CTA button pull on desktop, hairline underline sweeps
- Reduced-motion behavior: Root `<MotionConfig reducedMotion="user">`, `useReducedMotion()` guards, and `matchMedia("(prefers-reduced-motion: reduce)")` check inside GSAP ScrollTrigger (`GsapParallaxFrame`)

## Accessibility
- Contrast requirements: Deep `#0F0E0D` on `#FAF8F5` / `#F4EFEA`; `#FAF8F5` over dark scrims on campaign photography
- Focus style: `outline-ring/50` (`#C5A880` ring) with visible borders
- Keyboard expectations: Escape closes search/dialogs/drawers; all interactive controls use native `<button>` or `<Link>` with descriptive `aria-label`s
- Form labeling: Explicit `id`, `name`, `label`/`aria-label`, and `role="alert"` validation feedback
- Screen-reader notes: Semantic `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<article>`, and JSON-LD `Product` structured data

## Do / Don't
- Do: Preserve generous whitespace, warm ivory/charcoal/champagne palette, sharp hairline borders, and reusable `ProductCard` patterns.
- Don't: Introduce neon accents, pill-shaped rounded cards, noisy gradients, unverified external image URLs, or fake live-payment claims.
