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

## Architecture & Deliberate Navigation Decisions (Pass 5)
- **Zero Underlines · One Tick+Tint State Language & Solid Chrome (`Chrome De-Vibe`)**: Self-hosted `@fontsource/jetbrains-mono` (`400`/`500`/`700`), `@fontsource/instrument-serif` (`400`/`400-italic`), and `@fontsource/inter` (`400`/`500`/`600`) with zero external CDN requests. Unified `#141311` / `#121110` / `#101010` solid chrome (`opacity: 1`, `border: 1px solid #2e2b26`, exact `4px` radius, `0` blur, `0` gradients, `0` box-shadows, styled `4px` `#3a362e` scrollbar). Active states use strictly a `2px` top/left `#d8a24a` tick + subtle tint + `#d8a24a` label (hover never turns amber; zero underline highlights).
- **Recruiter Nameplate Strip + Guided Tour + Global Boot**: Persistent nameplate strip (`DHRUV KITHANY — CS · STATS · MATH, UW-MADISON '27 | RESUME | EMAIL | GITHUB ↗ | LINKEDIN ↗`) directly beneath the unified top toolbar; `GUIDED TOUR` shows `0X/10` progress + `END TOUR` action; `REPLAY BOOT` works from any open panel or deep link (`loaderForced`); fallback WebGL gate states degree/role alongside Classic View, Resume PDF, and Email links; Classic 2D hero (`../index.html`) displays matching triple-major/Dec 2027 facts, quick recruiter links, and plain HUD caption.
- **Mono-Only Index Card (`262px`)**: Header `INDEX — 10 SECTIONS` with baseline `×` (dropped template serif heading/eyebrow), open lining figures (`Inter` tabular-nums lining-nums on section/tab numerals without slashed zeroes), inline chevrons, non-truncating sub-rows (`08 FOOTBALL PRE-SNAP`), 5 Contact links (`CONTACT`, `RESUME`, `EMAIL`, `GITHUB ↗`, `LINKEDIN ↗`), and left-aligned email-copy footer.
- **Spatial, Clock & Sealed Window Cavity Fixes**: Wall clock moved clear of window casing/wall frames (`x=1.44, y=2.54`), updates live (`1000ms` tick) and switches cleanly between Night (`NGT`) and Day (`DAY`) shifts with warm Night dial emission; window exterior sealed in a 4-walled interior reveal cavity (`#1b1916` / `#b8b0a2`) with desaturated warm grey-brown blinds so L/R perspective orbits never clip floating backdrop planes; reading spines (`#01..#20` left-to-right) and experience binders (`01..06`) carry high-contrast printed titles (`128x512` / `160x512`), lower 3 bookcase shelves hold grounded archival folios/slipcases, CS CRT neck & drawer pedestal sit flush, and machine rack plates print all `32/32` tools directly across 4 clickable plates with flush bezel indicator bars.
- **In-panel Resume Viewer (`pdfjs-dist`)**: Page 1 renders to a HiDPI `<canvas>` with cached document loading, `FIT`, `60%–240%` zoom, styled horizontal/vertical pan bars (`SCROLL BAR OR SHIFT + WHEEL TO PAN`), `TEXT` transcript toggle, and `OPEN PDF ↗`.
- **Certifications & Degree Alignment**: Certifications promoted to `09 EDUCATION + CERTS (7)`, listed individually across all `7` entries on the 3D wall frame texture and above fold in Education panel (`#certs`, 1-click from `About`), with triple-major (`B.S. Computer Science, B.S. Statistics, B.S. Mathematics — Programming & Computing`, `Certificate: Data Science`, `Dec 2027`) synced across Lab and Classic 2D portfolio.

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
- **Production `dist/` bundle**: `4.25 MB` (`4,451,503 bytes` total on disk including lazy-loaded `pdfjs-dist` worker, all `.glb` models, bundled fonts, and PDF — `< 5 MB`).
- **Initial network transfer (`1708×1080`)**: `1,520.9 KB` (`1,557,358 bytes`, `0` external network requests; `pdfjs-dist` lazy-loads only when opening Resume).
- **Measured frame rate (`1708×1080` ANGLE D3D11)**: `61 FPS` steady state (with baked `ContactShadows` over initial 40 frames and procedural `<Environment resolution={128} frames={1}>`).
