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

## Architecture & Deliberate Navigation Decisions (Pass 3)
- **Single source of truth (`src/content/`)**: All scene notebooks (`ROLES.length = 6`), prototype pedestals (`PROJECTS.length = 8`), reading spines (`REFLECTIONS.length = 20`), loader counts, and Contents counts derive dynamically from `src/content/` (`tourOrder` follows Contents index order `01..10`, separating `01 About` at `#/about` from `02 Computer Science` at `#/cs`).
- **Expand-only single-open Contents accordion (`232px` index card)**: Experience (`6`), Projects (`8`), and Reading (`20`) expand one group at a time (synced on route changes); parent rows toggle expansion only, while child items navigate and mirror underline tabs inside the detail panel.
- **Standalone chrome + `sessionStorage` persistence**: Top-left standalone bar exposes `CONTENTS`, `LABELS: ON/OFF`, `Night | Day` lighting toggle, and `CLASSIC VIEW ↗` permanently even when Contents is collapsed (collapsed by default on load). Entry state persists in `sessionStorage`.
- **Zoom retargeting, clamps & seated terminal**: `+` / `−` dolly by multiplicative `0.9x` steps toward dynamic per-item targets (including individual `experience-shelf` binders and `projects-table` pedestals), bounded by per-section `[minDist, maxDist]` and interior wall clamps (`x >= -3.22, z >= -2.12`). Clicking **Take the stool** enters interactive CRT shell mode (`help`, `whoami`, `ls`, `skills`, `cat about.txt`, `clear`).
- **In-panel Resume Viewer (`pdfjs-dist`)**: Page 1 renders to a HiDPI `<canvas>` with cached document loading, `Fit`, `60%–240%` zoom + scroll/pan, `Text` transcript toggle, and `Open PDF ↗`.
- **Predictable Close/Escape rule & Arrow keys**: `ArrowLeft` / `ArrowRight` step through the panel tour; closing any panel or `Escape` returns to the previous preset view with lighting, preset pressed state, and URL hash synchronized (`Skills`, `Education`, `Resume`, and `Connectome` clear unrelated preset active states; manual orbit dims the active preset). Standing from the stool (`Escape`) restores both the `CS` bench framing and active `Night | Day` lighting.
- **UI & Typography (`Pass 3 De-AI`)**: Self-hosted via `@fontsource/jetbrains-mono`, `@fontsource/instrument-serif`, and `@fontsource/inter` (zero external font or HDRI CDN requests). `Instrument Serif` is restricted solely to loader/Contents/panel headings; `Inter` strictly to panel narrative body prose; `JetBrains Mono` drives all UI chrome, labels, buttons, underline tabs, and tabular counts under a single `#22d3ee` cyan active accent and `<= 4px` border radius.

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
- **Production `dist/` bundle**: `4.24 MB` (`4,441,031 bytes` total on disk including lazy-loaded `pdfjs-dist` worker, all `.glb` models, bundled fonts, and PDF — `< 5 MB`).
- **Initial network transfer (`1708×1080`)**: `1,487.5 KB` (`1,523,190 bytes` across `17` requests, `0` external network requests; `pdfjs-dist` lazy-loads only when opening Resume).
- **Measured frame rate (`1708×1080` ANGLE D3D11)**: `60 FPS` steady state (with baked `ContactShadows` over initial 40 frames and procedural `<Environment resolution={128} frames={1}>`).
