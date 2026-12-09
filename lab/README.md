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
`vite.config.ts` defaults to `base: process.env.VITE_BASE_PATH || '/lab/'`.
- Deploy alongside the 2D site at `/lab/`: `npm run build` and copy `dist/` to `/lab/`.
- Deploy to a root subdomain: `VITE_BASE_PATH=/ npm run build`.
- `SITE.classicViewUrl` defaults to `../` (override with `VITE_CLASSIC_URL`) and Resume links default to `./Dhruv_Kithany_Resume__Website.pdf` so local/staging builds stay local instead of hitting production.

## Architecture & Deliberate Navigation Decisions (Section 13)
- **Single source of truth (`src/content/`)**: All scene notebooks (`ROLES.length = 6`), prototype pedestals (`PROJECTS.length = 8`), reading spines (`REFLECTIONS.length = 20`), loader counts, and Contents counts derive dynamically from `src/content/`.
- **Panel tabs inside Experience & Projects + expandable Contents sub-items**: Experience (`6`) and Projects (`8`) keep tab strips inside their detail panels AND expose clickable role/project sub-items inside the Contents drawer for direct jump access (`#/experience/<id>`, `#/projects/<id>`).
- **Predictable Close/Escape rule**: Closing any panel or pressing `Escape` returns the camera to the preset view from which the visitor opened panels, with preset pressed state and URL hash synchronized. Standing from the CS stool (`Escape`) returns directly to the `CS` bench preset framing (`#/cs`) with labels restored. Clicking `Lab` or Reset (`↺`) always returns to the overview (`#/`).
- **UI & Typography (`Section 9`)**: Self-hosted via `@fontsource/jetbrains-mono`, `@fontsource/instrument-serif`, and `@fontsource/inter` (zero external font or HDRI CDN requests). `Inter` is restricted strictly to panel narrative body prose; `Instrument Serif` is used for panel/Contents headings; `JetBrains Mono` drives all labels, buttons, tabs, badges, and numerals.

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
- **Production `dist/` bundle**: `2.52 MB` (`2,641,831 bytes` including all `.glb` models, bundled fonts, and PDF).
- **Initial network transfer (`1440×900`)**: `1,516 KB` (~1.48 MB, 0 external network requests).
- **Measured frame rate (`1440×900` ANGLE D3D11)**: `57–61 FPS` steady state (with baked `ContactShadows` over initial 40 frames and procedural `<Environment resolution={128} frames={1}>`).
