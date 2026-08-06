# CarQure Web Revamp (scaffold)

This workspace contains a minimal scaffold for the CarQure front-end revamp described in `CARQURE_PLAN.md`.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Notes

- Tailwind is pre-configured in `tailwind.config.cjs` using the approximate brand tokens from the plan; please verify exact colors before locking.
- The project uses a mock JSON API under `src/mocks/` by default. Swap `src/api/client.ts` to hit the real Namuvi endpoints when available.
- Lottie, GSAP, and Lenis are listed in `package.json` dependencies — install then wire up assets in `src/assets/lottie/`.

Next recommended steps

- Add IconScout Lottie exports into `src/assets/lottie/` and replace placeholders.
- Implement scroll-triggered animations in `src/animations/` and wire them into components.
- Build contact form and wire to Namuvi once API contract is provided.
