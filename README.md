# Mirova Prism

Product launch site and reservation backend for **Prism 1** and **Prism 1 Max**, built with React 18, TypeScript, Three.js, GSAP ScrollTrigger, Lenis, CSS Modules, and Express.

## Setup

```bash
npm install
npm run dev:all
```

* Vite dev server: `http://localhost:5173`
* Express reservation API: `http://localhost:3001` (proxied from `/api`)

## Scripts

* `npm run dev` — client dev server only (reservations fall back to `localStorage` if `/api` is offline)
* `npm run server` — Express API server only
* `npm test` — run Vitest unit tests
* `npm run lint` — run ESLint across `src`, `server`, and `tests`
* `npm run build` — run TypeScript checks and build `dist/`

## Structure

```text
src/
  components/    # Navbar, IntroBeam, ScrollProgress, DeviceViewport, PhoneFallback, FloatingPill, Icons
  sections/      # Hero, Finish, Lens, Display, Power, Configurator, Compare, Specs, Reserve, Faq, NotFound
  three/         # Procedural PhoneModel, PhoneStage, SpectralMaterial, shaders/spectral.{vert,frag}.glsl
  hooks/         # usePointerTilt, useReducedMotion, useCountdown, useInView, useWebGLSupport
  content/       # brand.ts, pricing.ts, specs.ts, copy.ts, faq.ts
  lib/           # pricing.ts, validation.ts, reservation.ts
  styles/        # tokens.css, type.css, reset.css
server/          # Express app, atomic JSON storage in server/data/reservations.json, /api/reserve routes
api/             # Vercel serverless adapters for /api/reserve and /api/reserve/count
tests/           # Vitest unit tests for pricing, validation, and reservation numbers
```

## Notes

* `PhoneStage` is code-split via `React.lazy`, pauses rendering when outside the viewport (`IntersectionObserver`), and falls back to `PhoneFallback` when WebGL is disabled, `saveData` is active, or `prefers-reduced-motion` is set.
* Product specifications, imagery, micrograph views, and benchmark curves are illustrative placeholders for the fictional Mirova Prism hardware concept.
