# Project Instructions — MAISON ÉLÉRA

## Project overview
- Product/site: MAISON ÉLÉRA — *The Art of Elegance.* (Luxury fashion e-commerce flagship & editorial showcase)
- Audience: Luxury fashion enthusiasts, designer clothing shoppers, modern style-conscious consumers
- Primary goal: Deliver a refined editorial shopping experience across lookbooks, ready-to-wear, bags, shoes, accessories, and fashion essays
- Main conversion or user action: Browse collections, customize size/color variants, save to wishlist, manage shopping bag, and preview frontend checkout demonstration
- Reference websites (optional): Contemporary Parisian & Milanese minimalist fashion houses
- Current status: Complete multi-page frontend storefront built and verified (`npm run build`, Playwright MCP, Chrome DevTools MCP)

## Stack
- Framework: Next.js 16.5.1 (App Router, Turbopack, Cache Components)
- Language: TypeScript + React 19.3.1
- Styling: Tailwind CSS v4 (`@tailwindcss/postcss`, `app/globals.css`)
- Component library: shadcn/ui (`radix-nova` style) + Lucide React
- Package manager: npm (`11.6.2`)
- Animations: Motion for React (`motion/react` v15) + GSAP (`3.15.1`) & ScrollTrigger
- Forms & Validation: React Hook Form + Zod v4
- Deployment target: Static/Hybrid Next.js hosting (e.g., Vercel)

## Project-specific rules
- Keep this project's brand and requirements separate from other websites.
- Inspect existing code before making changes.
- Reuse existing components and tokens where possible.
- Do not introduce new dependencies without a clear need.
- Follow `docs/DESIGN_SYSTEM.md` and `docs/PROJECT_MEMORY.md` when present.

## MCP usage
- 21st.dev: Not configured in current MCP environment; editorial/hero components are bespoke.
- shadcn/ui: Used for accessible primitives (`sheet`, `dialog`, `accordion`, `tabs`, `select`, `separator`, `input`, `badge`, `button`).
- Context7: Used for Next.js 16 `cacheComponents` Suspense rules and `motion/react` `MotionConfig` APIs.
- Playwright: Verified desktop & mobile responsiveness, Quick View, Cart Drawer, Wishlist, PDP, Search, and Demo Checkout.
- Chrome DevTools: Audited console, network requests, and Core Web Vitals (`LCP: 313ms`, `CLS: 0.00`).

## Definition of done
- The requested behavior works.
- The page is responsive at relevant breakpoints.
- Accessibility basics are covered.
- No known console errors or failed critical requests remain.
- Relevant tests, checks or build have been run where available.
- Any untested behavior is clearly disclosed.

## Current task notes
- Checkout and account history run strictly as local client-side demonstrations (`localStorage`) with no backend payment gateway connected.
