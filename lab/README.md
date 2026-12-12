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

## Architecture & Deliberate Navigation Decisions (Pass 4)
- **Locked Type System & Single Accent (`De-Vibe-Code`)**: Self-hosted `@fontsource/jetbrains-mono` (`400`/`500`/`700`), `@fontsource/instrument-serif` (`400`/`400-italic`), and `@fontsource/inter` (`400`/`500`/`600`) with zero external CDN requests. `Instrument Serif` is locked solely to loader/Contents/panel headings (`42px` panel, `28px` Contents) and reading book titles (`18px`); `Inter` strictly to panel narrative body prose (`15px`); `JetBrains Mono` across all UI chrome, eyebrows (`// ` single-line `10.5px`), uppercase buttons, 2-column index switchers, hotspot labels (no dots, `#111110` 92%), and tabular `28px` metrics under a single `#d8a24a` amber accent and exact `4px` radius (`0` backdrop blur, `0` glow).
- **Single-open Contents accordion (`262px` index card)**: Experience (`6`), Projects (`8`), and Reading (`20`) expand one group at a time; parent rows expand/collapse only; strict single active row highlight; left-aligned single-row footer (`GUIDED TOUR`, `CLASSIC VIEW ↗`) without duplicate lighting/label toggles.
- **Top-left Toolbar + Deep-Link Hydration + Tour Controls**: Always-present single `36px` toolbar (`CONTENTS`, `LABELS`, `NIGHT | DAY`, `TOUR`, `BOOT`, `CLASSIC VIEW ↗`). Initial mount hydrates `#/...` deep links cleanly into `panelOpen`, `activePreset`, and `CameraRig` target (e.g. reloading `#/projects/stackscope` restores StackScope directly), and `GUIDED TOUR` / `BOOT` stay reachable in-session.
- **Spatial & Shelf Fixes**: Reading spines ordered left-to-right (`#01` top-left to `#20` lower-right) with vertical `#e8e2d4` `JetBrains Mono` titles and in-panel reflection previews; Experience binders ordered left-to-right (`01..06`) with forward-only (`+X`) shelf-grounded pull and matching hitboxes; Machine Rack (`cs-rack`) split into 4 individually clickable category plates matching all `32/32` skills; rotated South-facing CS workstation + `Take the stool` (`whoami`, `help`, `cat about.txt`) backed solidly by the lit plaster wall in Night and Day shifts.
- **In-panel Resume Viewer (`pdfjs-dist`)**: Page 1 renders to a HiDPI `<canvas>` with cached document loading, `FIT`, `60%–240%` zoom, styled horizontal/vertical pan bars (`SCROLL BAR OR SHIFT + WHEEL TO PAN`), `TEXT` transcript toggle, and `OPEN PDF ↗`.
- **Certifications & Degree Alignment**: Certifications promoted to `09 EDUCATION + CERTS (7)`, listed individually across all `7` entries on the 3D wall frame texture and at top of Education panel (`#certs`, 1-click from `About`), with triple-major (`B.S. Computer Science, B.S. Statistics, B.S. Mathematics — Programming & Computing`, `Certificate: Data Science`, `Dec 2027`) synced across both Lab and Classic 2D portfolio.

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
- **Production `dist/` bundle**: `4.24 MB` (`4,446,917 bytes` total on disk including lazy-loaded `pdfjs-dist` worker, all `.glb` models, bundled fonts, and PDF — `< 5 MB`).
- **Initial network transfer (`1708×1080`)**: `1,516.3 KB` (`0` external network requests; `pdfjs-dist` lazy-loads only when opening Resume).
- **Measured frame rate (`1708×1080` ANGLE D3D11)**: `61 FPS` steady state (with baked `ContactShadows` over initial 40 frames and procedural `<Environment resolution={128} frames={1}>`).
