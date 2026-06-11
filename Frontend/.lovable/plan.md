## EXOFRESH Boutique — Build Plan

A note on stack: your spec calls for Next.js 14 App Router, but this Lovable project runs on **TanStack Start** (React 19 + Vite + file-based routing) — the same capabilities (SSR, file routes, server functions), just a different framework. I'll port the architecture 1:1 to TanStack Start. All design, copy, layouts, and animations match your spec exactly. If you'd rather migrate to Next.js, that's a separate (large) operation.

Other stack adaptations:
- **Tailwind v4** (CSS-first tokens in `src/styles.css` via `@theme`) instead of v3 `tailwind.config.ts` — same token names, same output.
- **shadcn/ui** primitives already in repo as the base layer (equivalent role to 21st.dev).
- Routing via `src/routes/*.tsx` (file-based).
- Cart: Zustand. Forms: React Hook Form + Zod. Animations: Framer Motion. Icons: lucide-react. Fonts via Google Fonts `<link>` in `__root.tsx`.

### Design system (one-shot, source of truth)
- Map every DESIGN.md color token to CSS variables + `@theme inline` in `src/styles.css`.
- Load **EB Garamond** (300/400 + italic), **DM Sans** (400/500/600), **Italiana** via Google Fonts link.
- Typography utility classes: `.text-display-hero`, `.text-h1`, `.text-h2`, `.text-eyebrow` (uppercase + 4px tracking), `.text-button` (uppercase + 2px), `.text-body-lg`, `.text-body-md`, `.text-label-sm`.
- Signature shadow utility `.shadow-signature` = `0 12px 32px rgba(26,107,42,0.12)`.
- Border-color transitions on cards/inputs/buttons (`bfc9bb → 1a6b2a`).
- Sticky nav: `backdrop-blur` + 80% white on scroll past 50px.
- Marquee keyframes for category strip.
- Respect `prefers-reduced-motion` via Framer Motion `useReducedMotion`.

### Routes (file → URL)
```
src/routes/__root.tsx           → fonts, providers, <Navbar/>, <Footer/>, <CartDrawer/>
src/routes/index.tsx            → Home
src/routes/products.index.tsx   → /products listing
src/routes/products.$slug.tsx   → /products/:slug PDP (data keyed by slug)
src/routes/hampers.tsx          → /hampers
src/routes/portfolio.tsx        → /portfolio
src/routes/about.tsx            → /about
src/routes/contact.tsx          → /contact
src/routes/checkout.tsx         → /checkout
src/routes/sitemap[.]xml.ts     → sitemap; public/robots.txt
```
Each route file gets its own `head()` with route-specific title/description/OG.

### Shared components
```
src/components/layout/Navbar.tsx       (scroll-blur, mobile drawer, cart badge)
src/components/layout/Footer.tsx       (dark #223526)
src/components/ui/exo-button.tsx       (primary / secondary / ghost / outline-white)
src/components/ui/eyebrow.tsx
src/components/ui/chip.tsx             (RARE IMPORT / PREMIUM / BEST SELLER / GIFT SELECTION / NEW)
src/components/ui/product-card.tsx
src/components/ui/hamper-card.tsx
src/components/ui/client-card.tsx
src/components/ui/exo-input.tsx        (eyebrow label + 1px border)
src/components/ui/cart-drawer.tsx      (shadcn Sheet, slide right / bottom on mobile)
src/components/ui/marquee.tsx
src/components/motion/reveal.tsx       (whileInView fade+rise, stagger helper)
src/components/motion/count-up.tsx
```

### State / utilities
```
src/lib/cart-store.ts       Zustand: items, add, remove, setQty, clear, count, subtotal
src/lib/whatsapp.ts         buildWhatsAppOrderURL, buildInquiryURL
src/lib/products.ts         static product + hamper + client data (all copy from spec)
```

### Page section breakdown (built per spec, pixel-faithful)
- **Home**: sticky nav · hero (dark) · category marquee · product highlights (3-up) · hampers (3-up) · brand story two-col · gallery 3-up · social strip · contact two-col · CTA banner · footer.
- **Products listing**: header · pill filters + sort · 4-col grid (8 products) · pagination · newsletter strip · footer.
- **PDP** (`/products/japanese-melon` + others): breadcrumb · 60/40 image+details · 3 feature rows · "You may also like" 4-up · footer.
- **Hampers**: dark hero · 6-card grid · dark "Build Your Own" 3-step · testimonials 3-up · bottom CTA · footer.
- **Portfolio**: header + 4 stat chips · 23 client cards (4-col) · dark performance data + 100% success card · CTA · footer.
- **About**: header · full-width editorial banner · two-col heritage + blockquote · 3 principles · light stats bar · Julian Exo visionary two-col · dark CTA · footer.
- **Contact** (added per screenshot): hero image · two-col concierge info + WhatsApp inquiry form · map placeholder · footer.
- **Checkout**: header · 2-col order summary + delivery form · `PLACE ORDER VIA WHATSAPP` builds wa.me URL from cart + form · footer.

### Images
All product / hero / hamper / gallery / portrait imagery generated via `imagegen` (fast tier for grids, premium for the few hero shots), saved to `src/assets/` and imported. Sharp-corner imagery, editorial styling that matches the screenshots (dark studio backgrounds for produce, warm linen for hampers, museum-lit display cases for the About banner, etc.).

### Cart → WhatsApp flow
`ADD TO CART` updates Zustand + toast (sonner) + animated badge pop. Checkout pre-fills items, validates the form with Zod, and on submit opens `https://wa.me/919876543210?text=...` with a formatted order summary.

### Quality gates before I hand off
- All borders animate on hover (`bfc9bb → 1a6b2a`).
- All product images 0px radius; UI containers 4px.
- Footer always `#223526`.
- Only the signature green shadow is used.
- `display-hero` and `h1` instances rendered in EB Garamond italic.
- All eyebrows + buttons uppercase with correct tracking.
- Mobile: hero scales to 48px, grids collapse, nav becomes hamburger drawer.

### What I will NOT do (and why)
- Won't migrate the project to Next.js. The user-visible result is identical; switching frameworks is destructive and not needed.
- Won't wire a real WhatsApp number (placeholder `919876543210`) — swap in yours after.
- Won't add a real maps embed on Contact (static styled placeholder with "Get Directions" link to Google Maps) unless you want a Google Maps API key wired up.

Scope is large — expect ~30–40 new files. I'll build in one pass: tokens + shell + shared components first, then all 8 routes, then the cart/checkout flow, then image generation.
