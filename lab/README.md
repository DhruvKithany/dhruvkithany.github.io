# The Lab — 3D Explorable Research-Lab Portfolio

Interactive 3D portfolio for Dhruv Kithany (`https://dhruvkithany.github.io/`) built with **Vite + React + TypeScript + React Three Fiber + Three.js + Zustand**.
Lives on local branch `feat/the-lab-3d` under `PersonalSite/lab/` so the classic 2D portfolio at the root remains unchanged.

## Run, Build & Deploy

```bash
# Install
cd lab
npm install

# Local dev server (serves at http://127.0.0.1:5173/lab/)
npm run dev

# Production build (TypeScript check + Vite bundle)
npm run build
```

### Base Path Configuration
`vite.config.ts` defaults to `base: process.env.VITE_BASE_PATH || '/lab/'`.
- Deploy alongside the 2D site at `/lab/`: `npm run build` and copy `dist/` to `/lab/`.
- Deploy to a root subdomain (e.g. `lab.dhruvkithany.dev`): `VITE_BASE_PATH=/ npm run build`.

## Adding Content via `src/content/` Only

All scene instances (lab notebooks, prototype models, reading spines) and counts are derived directly from typed arrays in `src/content/`:

- **Add a Role**: Append a `Role` object to `ROLES` in `src/content/roles.ts`. A new notebook automatically appears on the Experience shelf, in the Contents sub-list, in the loader boot count, and in the `Prev`/`Next` tour.
- **Add a Project**: Append a `Project` object to `PROJECTS` in `src/content/projects.ts` (set `prototype` key for `src/scene/PrototypeModels.tsx`). The prototype table grid handles 8–12+ entries automatically.
- **Add a Reading Reflection**: Prepend/append a `Reflection` object to `REFLECTIONS` in `src/content/reflections.ts`. A new spine appears in the Reading corner and in the Reading panel.

## Asset Substitution List

All geometry and surface textures are currently procedural Three.js primitives and `CanvasTexture`s (no external `.glb` files needed), keeping initial load well under the 5 MB budget:

- **CS Terminal, Chalkboard, Stats Plot, Rack Faceplates, Wall Frames**: Procedural `CanvasTexture` (`src/scene/textures.ts`, `src/scene/TerminalScreen.tsx`).
- **8 Prototype Models**: Procedural primitive metaphors (`src/scene/PrototypeModels.tsx`) — swap any individual case with a Draco/meshopt-compressed `.glb` under 1.5 MB if desired.
- **Fonts**: Self-hosted `hack-regular.woff2` and `hack-bold.woff2` (`src/assets/fonts/`), zero external font CDN calls.

## Phase Log

1. **Phase 1 — Greybox**: 3:2 dollhouse cutaway, 8 camera presets, `Contents` index, staggered hotspot pills + `Labels` toggle, panel shell + `Prev`/`Next` tour, `Night`/`Day` window toggle, seated stool mode (unclamped azimuth/minDistance fix for straight-on monitor view), loader + `Classic view` link.
2. **Phase 2 — Content Wiring**: Populated `src/content/*.ts` verbatim from Section 11 (triple major CS/Stats/Math with Programming & Computing concentration, Certificate in Data Science, Dec 2027; experience-page role dates; 20 reading verdicts extracted from `content/writing/*.md`; zero internal names; zero high school), hash deep links, email copy, Resume PDF + transcript viewer.
3. **Phase 3 — Interactive Details**: Live terminal typing + wheel scroll, animated notebook & spine pull-outs, hover lift/rotate on 8 prototype metaphors, animated plotter head & rack LEDs, smooth Night/Day blinds & lighting transition persisted in `localStorage`.
4. **Phase 4 — Polish**: Wood/contact-shadow procedural textures, Vite manual chunk splitting (`vendor-3d`, `vendor-react`), self-hosted fonts, visibility/mobile-sheet render pause, graceful gate fallback (`no-WebGL`, `lowpower`, `mobile`, `reduced-motion`), SEO outline + OG/canonical tags.
