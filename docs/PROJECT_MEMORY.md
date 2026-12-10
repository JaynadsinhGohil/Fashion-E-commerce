# Project Memory — MAISON ÉLÉRA

Last updated: 2026-12-10

> Durable, confirmed project facts for MAISON ÉLÉRA — The Art of Elegance.

## Product and audience
- Product purpose: Luxury fashion editorial e-commerce flagship featuring ready-to-wear, bags, shoes, accessories, seasonal collections, and fashion journalism.
- Primary audience: Luxury fashion enthusiasts and modern style-conscious shoppers.
- Main user problem: Experiencing high-fashion storytelling and effortless product discovery without generic e-commerce clutter.
- Primary conversion/action: Variant selection, wishlist curation, shopping bag management, and frontend demonstration checkout.

## Confirmed decisions
- Chose Next.js 16.5.1 App Router with `cacheComponents: true` and `partialPrefetching: true`; wrapped `useSearchParams()` inside `<Suspense>` on `/shop` and omitted runtime `new Date()` in client components during SSR/prerender — 2026-12-10.
- Used `npm` (`11.6.2`) instead of `pnpm` (not installed in environment) — 2026-12-10.
- Generated 12 bespoke high-fashion images into `public/images/` and produced 8 additional high-resolution detail/footwear/editorial crops locally so all routes load zero-dependency local assets via `next/image` — 2026-12-10.
- Clearly separated frontend demonstration checkout (`ME-DEMO-...` saved in `localStorage`) from any real payment processor or backend fulfillment — 2026-12-10.
- `21st.dev` MCP is not configured in this session; bespoke editorial components were crafted directly with Tailwind CSS v4, shadcn/ui (`radix-nova`), Motion for React, and GSAP ScrollTrigger — 2026-12-10.

- **Theme & Dark Mode**: Added **Nocturne Atelier** dark mode (`#0E0D0C` obsidian, `#181615` smoked charcoal, `#F5F0E8` warm alabaster, `#C8A97E` burnished champagne) via CSS variables in `app/globals.css`, `ThemeProvider` (`context/theme-context.tsx`), pre-hydration inline script in `app/layout.tsx`, and Sun/Moon toggles in desktop header and mobile drawer (`localStorage` key `maison_elera_theme_v1`) — 2026-12-10.

## Architecture
- Framework and version: Next.js 16.5.1 (Turbopack), React 19.3.1, TypeScript 5
- Routing approach: App Router (`/`, `/shop`, `/collections`, `/collections/[slug]`, `/product/[slug]`, `/editorial`, `/editorial/[slug]`, `/about`, `/wishlist`, `/cart`, `/checkout`, `/account`)
- Data/API approach: Static typed datasets in `data/products.ts`, `data/collections.ts`, `data/articles.ts` (10 products, 3 collections, 4 essays)
- Authentication: Client-side demonstration profile on `/account` reading `localStorage` state (no live auth backend)
- Deployment: Ready for `next build` / `next start`
- Important directories: `app/`, `components/animations/`, `components/cart/`, `components/editorial/`, `components/navigation/`, `components/products/`, `components/sections/`, `components/shop/`, `components/ui/`, `context/`, `data/`, `lib/`, `public/images/`

## Components and patterns
- Existing shared components: `ProductCard`, `QuickViewDialog`, `SizeGuideDialog`, `ProductDetailView`, `CartDrawer`, `SearchOverlay`, `SiteHeader`, `SiteFooter`, `AnnouncementBar`, `EditorialReveal`, `ImageMaskReveal`, `MagneticButton`, `GsapParallaxFrame`
- Forms and validation: React Hook Form + Zod v4 (`app/checkout/page.tsx`) and controlled email validation (`NewsletterSection`, `SiteFooter`)
- State management: React Context (`CartProvider`, `WishlistProvider`, `UIProvider`) wrapped in `StoreProvider` with `localStorage` persistence (`maison_elera_cart_v1`, `maison_elera_wishlist_v1`, `maison_elera_demo_orders_v1`)
- Data fetching: Static import + `generateStaticParams()` across all `[slug]` routes
- Accessibility conventions: `MotionConfig reducedMotion="user"`, semantic landmarks, keyboard-dismissible dialogs/overlays, explicit input `id`/`name`/`aria-label`

## Content and brand
- Voice/tone: Quiet, architectural, unhurried Parisian luxury
- Approved terminology: "MAISON ÉLÉRA", "The Art of Elegance", "The Autumn Edit", "Atelier Essentials", "Evening Silhouettes", "Frontend Checkout Demonstration"
- Content constraints: Never claim real payments, real third-party partnerships, or real customer reviews
- Asset locations: `public/images/*.jpg`

## Open questions
- None for frontend scope. Backend integration (database, auth, Stripe/Adyen, headless CMS) remains out of scope until connected.

## Known issues
- None observed in `npm run build` (32/32 static/PPR routes generated) or Playwright/Chrome DevTools verification (`0` console errors, `LCP 313ms`, `CLS 0.00`).

## Recent meaningful changes
- 2026-12-10 — Built complete MAISON ÉLÉRA multi-page storefront, bespoke image suite, animations, interactive shopping workflows, and verified via `npm run build`, Playwright MCP, and Chrome DevTools MCP.
