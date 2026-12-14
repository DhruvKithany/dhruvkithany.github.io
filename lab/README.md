# The Lab — 3D Explorable Research-Lab Portfolio

Interactive 3D research-lab portfolio for Dhruv Kithany (`https://dhruvkithany.github.io/`) built with **Vite + React + TypeScript + React Three Fiber + Three.js + Zustand**.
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

### Base Path & Local URLs
`vite.config.ts` defaults to `base: process.env.VITE_BASE_PATH || '/lab/'` and attaches a local dev/preview middleware (`parentPortfolioPlugin`) so requests outside `/lab/` (`/`, `/siris.html`, `/assets/*`, etc.) serve the parent 2D site directly instead of falling back into `/lab/`.
- Deploy alongside the 2D site at `/lab/`: `npm run build` and copy `dist/` to `/lab/`.
- Deploy to a root subdomain: `VITE_BASE_PATH=/ npm run build`.
- `SITE.classicViewUrl`, case studies, reading links, and resume PDF URLs derive via `PORTFOLIO_BASE = import.meta.env.VITE_PORTFOLIO_BASE || '/'` so local/staging builds stay local instead of navigating to production.

## Architecture & Deliberate Navigation Decisions (Pass 6)
- **One Machined Top Plate + Demoted View Cluster + Preset Ruler**: Replaced the two stacked top strips with a single `48px` solid instrument fascia (`top-plate`, `max-width: 980px`, `2px` radius, `1px` `rgba(230,220,200,0.16)` border, zero segment dividers inside groups). Left stack presents `Dhruv Kithany` (`Instrument Serif 17px`) + `CS · Stats · Math — UW–Madison '27` (`11px`); center holds `Index` & `Guided tour` (single `End tour` lives strictly in the panel footer during tours); right holds recruiter links with amber `#d8a24a` reserved strictly for `Resume`, active state marks, and primary ledger actions. View toggles (`Labels`, `Night`, `Day`, `Boot`) sit bottom-left with `6×6px` square pilot lamps; bottom `.preset-ruler` (`01 OVERVIEW` through `08 CONTACT`, matching `CS · Stats · Math` order) spans only the visible scene width (`left: 20px` to `panel - 16px`).
- **Lab Index Ledger Panels (Zero Boxes, Grids, `//`, or Comma Walls)**: All panels (`480px`, `2px` radius, `#121110` solid fill, `1px` border) use `//`-free eyebrows (`CS — BENCH 02`), `Instrument Serif 34px` headings (`max 2 lines`), ledger section headers with right-extending `1px` rules, `46px` ruled metric rows (label + context left, non-slashed geometric `Inter tabular-nums` figures right), and `42px` full-width ruled action/switcher rows (`01..0N` left, sentence-case action middle, `→`/`↗` right). About and Contact replace metric grids with a single inline summary fact (`3 majors + DS certificate · UW–Madison, Dec 2027`). Loader renders a single plate with plain reduced-motion note and ruled ledger actions.
- **Exact Planner/Transcript Coursework Ledger**: Term-by-term course ledgers across `CS`, `Stats`, `Math`, and `Education` (UW–Madison degree & term ledger first, then 7 dated Certification ledger rows, prior credit block, pre-college, and Eagle Scout — zero CS 536/537, zero grades/GPA, zero high school).
- **Scene & Typography Precision**: Unboxed `11px` mono specimen hotspot labels with `6×6px` amber square anchors and dark halo contrast; wrapped `17px` terminal output (`help` fits within monitor bezel with zero right clip); all 20 vertical books spread cleanly across the top 3 bookcase shelves (`#01..#20`) with lower shelves holding strictly horizontal slipcases/brass weight; `Render` status hides cleanly before PDF canvas paint; live Day/Night wall clock (`1000ms` tick) + sealed 4-wall window cavity.

## Sourced 3D Assets & Recorded Licenses

All `.glb` assets are compressed under `public/models/` (normalized to real-world meter scale, grounded at `y=0`, and re-mapped to the institutional dark walnut / cream enamel / Bakelite / brushed steel / muted cloth palette via `src/scene/NormalizedGLB.tsx`).

| File | Size | Pack / Source | License |
| --- | --- | --- | --- |
| `Bookshelf.glb` | 8.2 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Chair_3.glb` | 22.1 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Drawer_2.glb` | 16.0 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Light_Desk.glb` | 12.8 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Light_Floor1.glb` | 10.1 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Stool.glb` | 18.1 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Trashcan_Cylindric.glb` | 12.6 KB | Quaternius Ultimate House Interior Pack (`https://quaternius.com/packs/ultimatehouseinterior.html`) | CC0-1.0 |
| `Computer.glb` | 36.1 KB | Quaternius Cyberpunk Pack (`https://quaternius.com/packs/cyberpunkgamekit.html`) | CC0-1.0 |
| `coatRack.glb` | 9.9 KB | Kenney Furniture Kit (`https://kenney.nl/assets/furniture-kit`) | CC0-1.0 |
| `desk.glb` | 15.0 KB | Kenney Furniture Kit (`https://kenney.nl/assets/furniture-kit`) | CC0-1.0 |
| `computerKeyboard.glb` | 3.5 KB | Kenney Furniture Kit (`https://kenney.nl/assets/furniture-kit`) | CC0-1.0 |
| `computerMouse.glb` | 5.9 KB | Kenney Furniture Kit (`https://kenney.nl/assets/furniture-kit`) | CC0-1.0 |
| `computerScreen.glb` | 6.4 KB | Kenney Furniture Kit (`https://kenney.nl/assets/furniture-kit`) | CC0-1.0 |

### Procedural Substitutions
- **Room shell, drafting trestle table, plotter + paper roll + carriage rail, machine rack, front desk joinery, window + animated venetian blinds, wall clock, outlets + power cables**: Beveled primitives (`@react-three/drei` `RoundedBox`), `TubeGeometry`, and procedural `CanvasTexture`s (`src/scene/LabScene.tsx`, `src/scene/textures.ts`).
- **8 Prototype Metaphors & Angled Plinth Placards**: Procedural primitive metaphors (hub-and-spokes brass model for SIRIS, translucent layers for StackScope, electrode headform for MindMesh, tripod camera for Lumina, dual books/bars for LobSim, fins for NanoInfer, checkers board for BitCheckers, miniature field for Defensive Predictor) on beveled matte plinths (`src/scene/PrototypeModels.tsx`).
- **Anatomical Connectome Easter Egg**: Sculpted matte cream cerebral hemispheres + brass spinal arc on Front Desk (`src/scene/LabScene.tsx`).

## Performance & Verification Metrics
- **Production `dist/` bundle**: `4.30 MB` (`4,505,438 bytes` total on disk including lazy-loaded `pdfjs-dist` worker, all `.glb` models, bundled fonts, and PDF — `< 5 MB`).
- **Initial network transfer (`1708×1080`)**: `1,486.7 KB` (`1,522,361 bytes`, `0` external network requests; `pdfjs-dist` lazy-loads only when opening Resume).
- **Measured frame rate (`1708×1080` ANGLE D3D11)**: `61 FPS` steady state (with baked `ContactShadows` over initial 40 frames and procedural `<Environment resolution={128} frames={1}>`).
