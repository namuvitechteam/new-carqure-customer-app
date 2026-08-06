# CarQure Website Revamp — Build Plan

Paste this whole file into your VS Code Claude session as the working brief.

## Context

- **Live site to revamp:** https://carqure.com (React frontend, hosted on AWS)
- **Design/content/layout reference:** https://www.gaadimech.com (structure & interaction style only — not colors, not copy)
- **Colors:** must stay CarQure's existing palette (see tokens below)
- **Backend:** all API calls are owned by a separate team ("Namuvi") — this project is frontend-only, integrate against their contract, do not build backend logic
- **SEO:** not required — this is a conversion/booking funnel, not a content site
- **Animation tools available:** Lenis (smooth scroll), GSAP (scroll interactions), Lottie via IconScout access
- **Constraint:** solo build, high client expectations, aiming to ship a strong v1 today and phase the rest

## Extracted CarQure color tokens

Pulled from computed styles on the live site — verify exact hex against actual source CSS/design file before locking `tailwind.config`, since these are converted from oklch/oklab:

| Role | Value | Approx hex |
|---|---|---|
| Primary (brand) | `rgb(90, 43, 230)` | `#5A2BE6` |
| Dark navy (bg/text) | `rgb(13, 22, 38)` | `#0D1626` |
| Accent (ratings/success) | `oklch(0.871 0.15 154.449)` | ~`#34D399` emerald — verify |
| Secondary purple | `oklch(0.673 0.182 276.935)` | lighter indigo — verify |
| Neutral surfaces | `oklch(0.967 0.003 264.542)`, `oklch(0.985 0.002 247.839)` | near-white/soft grays |

Do not guess-lock these — open CarQure's site in devtools, grab the actual CSS custom properties/hex values if they exist, and use those verbatim.

## Reference structure (from GaadiMech, adapt copy/services/pricing to CarQure's real content)

1. Sticky navbar, shrinks/condenses on scroll
2. Hero — headline, subhead, dual CTA (Book Now / Call), animated trust stats (rating, downloads, jobs done), Lottie hero graphic
3. Services grid — icon cards per service, Lottie icon per card, stagger-reveal on scroll (CarQure already has: Body Care, AC Service, Detailing, Full Body Restoration, etc. — keep these, just restyle)
4. How It Works — CarQure already has this 4-step flow (Book → Pickup → Service → Delivery); animate as a connected step sequence, line/progress draws in on scroll
5. Why Choose Us — icon + short text cards, staggered fade/slide-in
6. Stats bar — count-up numbers triggered on scroll-into-view
7. Price comparison table (optional, high-impact differentiator like GaadiMech's) — CarQure pricing vs typical dealership/local mechanic
8. App download section — CarQure already has this (4.8★, 100K+ downloads)
9. FAQ accordion — smooth expand/collapse
10. Contact / booking form — wired to Namuvi's API once contract is available
11. Footer

## Tech stack decisions

- **Vite + React (TypeScript), SPA** — not Next.js. No SEO requirement means SSR adds setup cost with no payoff; Vite gives the fastest dev loop and ships as static files.
- **Tailwind CSS, used directly in React JSX** — not hand-rolled CSS, not a separate HTML/CSS build. Utility classes let you match GaadiMech's spacing/rhythm fast, and Tailwind's config lets you hard-lock CarQure's palette as theme tokens so no arbitrary colors sneak in.
- **GSAP + ScrollTrigger** — scroll reveals, stagger animations, pinned sections, count-up numbers.
- **Lenis** — smooth scroll only, synced to GSAP's ticker (`gsap.ticker.add`) so ScrollTrigger stays in sync with Lenis's virtual scroll position.
- **Lottie** — `@lottiefiles/dotlottie-react` (lighter) or `lottie-react` for IconScout exports. Lazy-load and play-on-scroll-into-view; pause when off-screen for performance.
- **Do not add Framer Motion on top of GSAP** — one animation engine, avoid bundle bloat and conflicting rAF loops.
- **react-router-dom** only if you need real separate routes (e.g. a booking flow page); otherwise keep it a single scrolling page with anchor sections, matching GaadiMech.
- **Deployment:** static build → S3 + CloudFront. Simple, cheap, matches a SPA with no server-side needs.

## Folder structure

```
src/
  components/       Navbar, Hero, ServicesGrid, HowItWorks, WhyChooseUs, StatsBar,
                     PriceComparison, AppDownload, FAQ, ContactForm, Footer
  animations/        useLenis.ts, useScrollReveal.ts, useCountUp.ts
  theme/             tokens.ts (colors/spacing pulled into Tailwind config)
  api/               client.ts (single fetch wrapper — swap mock for real Namuvi endpoints here)
  mocks/             services.json, pricing.json, faq.json
  assets/lottie/     IconScout .json/.lottie exports
```

## Namuvi API integration — what to request from them before wiring real data

- Base URLs per environment (dev/staging/prod)
- Auth mechanism (API key header vs JWT) and how you'll receive credentials
- Endpoints needed: services + pricing list, booking creation, service-area/city list, contact form submit, booking status
- CORS allowlist covering your local dev origin (`localhost:5173`) and the deployed CloudFront/domain
- Swagger/Postman collection if one exists

**Strategy so this doesn't block today's build:** build the whole UI against small mock JSON files in `src/mocks/` matching your best guess at the real shape, isolated behind a single `src/api/client.ts`. When Namuvi's contract is confirmed, only that one file changes.

## What needs to be configured on their side

- Namuvi: CORS origins for your dev + prod domains, API base URL(s), auth keys
- AWS: S3 bucket + CloudFront distribution + ACM certificate for the domain, and who holds deploy IAM credentials
- DNS cutover plan for `carqure.com` for go-live

## Realistic scope for today

Full parity with GaadiMech (price/feature comparison tables, city grid, FAQ, live API-wired form, cross-browser QA) in one day, solo, is not realistic if it has to be production-grade. Recommended split:

- **Today (v1):** scaffold project, Tailwind theme locked to CarQure colors, Lenis+GSAP wired up, Navbar, Hero (with Lottie + count-up stats), Services grid, How It Works, Why Choose Us, Stats bar, Footer — fully animated and responsive, running on mock/static content. This alone is a strong, demoable revamp.
- **Next pass:** Price comparison table, FAQ accordion, contact form wired to the real Namuvi API, performance pass (Lottie lazy-loading, image optimization), cross-browser/device QA, then deploy.

Flag this split to the client up front rather than silently cutting corners under time pressure.

## Build steps

1. `npm create vite@latest carqure-web -- --template react-ts`
2. Install: `tailwindcss postcss autoprefixer gsap lenis @lottiefiles/dotlottie-react` (add `react-router-dom` only if multi-route is needed)
3. Configure `tailwind.config` with the color tokens above as named theme colors (e.g. `brand.primary`, `brand.navy`, `brand.accent`) — never use raw hex in components
4. Set up a Lenis instance synced to `gsap.ticker` once in `App.tsx`, respect `prefers-reduced-motion`
5. Build components section-by-section per the structure list, mobile-first
6. Drop IconScout Lottie exports into `src/assets/lottie/`, load lazily, trigger play via ScrollTrigger `toggleActions`
7. Build the mock API layer, keep every component reading from `src/api/client.ts` rather than importing mocks directly
8. Test responsive breakpoints and reduced-motion fallback
9. `vite build` → deploy `dist/` to S3 → invalidate CloudFront cache
