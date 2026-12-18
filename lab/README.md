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

## Architecture & Deliberate Navigation Decisions (Pass 7)
- **Research Bench (`06 RESEARCH`, Additive Scientific Depth)**: Added a dedicated **Research Bench** in the NW corner between Experience (`05`) and the Math Chalkboard (`04`), holding stacked field notebooks, a brass-capped poster tube, a steel memo tray, and a 5-card framed `RESEARCH MEMO BOARD` (`AEPO Lab`, `IDiA Lab`, `WISCURDS`, `Farm 2 Facts`, `SIRIS`). Unified numbering across the whole site (`01 OVERVIEW` through `09 CONTACT` in `.preset-ruler`, `01`–`11` in Index, `11`-step Guided Tour). Every lab renders a fixed 9-field scientific ledger (`Question`, `Methods`, `Data`, `Model`, `Evaluation`, `Results`, `Artifacts`, `Status`, `Limitations`) while `Experience` stays untouched with bidirectional cross-links.
- **Machined Top Plate + Single-Signal View Cluster + Preset Ruler**: Top plate (`max-width: none` / aligned edge-to-edge with the preset ruler width) eliminates group dividers; `.view-cluster` backs over light Day floors for `≥4.5:1` contrast with strictly one `6×6px` lit amber pilot square (active `Night`/`Day` shift only); `.preset-ruler` (`≥72%` dark backing) highlights active stations cleanly with an inset `28×2px` bottom amber tick and stops `16px` left of the open `480px` panel so `09 CONTACT` is never obscured.
- **Global Unslashed `Roboto Mono` & Single-Signal Chrome**: Replaced slashed-zero `JetBrains Mono` with self-hosted `@fontsource/roboto-mono` across UI CSS, the Loader, the 3D CRT terminal, and chalkboard math formulas (`P(0)`). Removed dual active ticks in Index/chrome, suppressed Tour Step-1 `Prev` (`End tour` + `Next`), reset panel scroll positions on role/lab/project changes, added bottom scroll-fade guards so `.panel-footer` never slices scrolled rows, ordered `COURSEWORK_LEDGER` chronologically (`PRIOR CREDIT` first with exact department tags), and turned reduced-motion notice on Loader into a compact single mono line.
- **Scene Realism & Grounding**: Removed overlapping translucent diagonal ellipses from `makeChalkboardTexture` (replaced with faint horizontal grain-masked eraser wipes and chalk-white headers), replaced scalloped window exterior bumps with rectilinear campus roofline gables (`window-ext-v4`), added steel L-brackets + flush binder alignment on the Experience shelf, added a solid walnut back panel + labeled lower archive slipcases (`FIELD NOTES`, `LAB ARCHIVE`, `FOLIO PRINTS`) on the Reading bookcase, and spaced mobile (`390×844`) hotspot labels without overlap.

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
- **Diegetic Resume Laptop (`src/utils/resumePdf.ts`, `src/scene/LabScene.tsx`, `src/scene/textures.ts`)**: Anodized aluminum laptop deck/hinge/105°-tilted display rendering Page 1 live via `pdfjs-dist` from the exact same `SITE.resumeLocalUrl` PDF as the panel viewer (`makeResumeFallbackScreenTexture` fallback if PDF load fails); procedural chiclet keyboard + trackpad canvas (`1024×640`).
- **Personal Wall Zone (`Derek Carr #4`, `Shai Gilgeous-Alexander #2`, `A$AP Rocky`, `Drake`, `J. Cole` Vinyls — 100% Procedural)**: Sculpted extruded mesh-draped jersey (`ExtrudeGeometry` with outward bottom-hem shadow gap & arch wire hook on a brass peg, normalized UVs, perforated charcoal mesh canvas, `"CARR"`, block `"4"`), three archival cotton/newsprint typographic screen-print posters (`≥1024px` canvases with seeded grain, halftone screens, edge patina, tactile masking-tape corners, ±1.5° tilt), and four matte typographic vinyl sleeves + grooved 12" LP disc with radial groove rings & cream center label (`makeVinylDiscTexture`, `makeVinylLabelTexture`). **Zero third-party photos, team/league shields, owl marks, or scraped album art used.**
- **Pass 8 Engineering Depth, Hover Tooltips & Typography Upgrades**:
  - **All 8 Project Panels**: Added sticky project selector tabs and full scrollable ledgers matching Classic engineering depth (`01 Question / Context`, `02 Architecture` framed 1px plates from `./public/figures/` + wrapped ASCII diagrams, `03 Method` rows, `04 Measurements` + baseline benchmark tables, honest `05 Limitations / Status`, and `06 Links`). Replaced mismatched `assets/images/lumina_preview.webp` on Classic `projects.html`.
  - **Dates & Tour Reconciliation**: Unified all 6 Experience timelines across Resume, Classic `index.html` / `build_site.py`, and Lab `roles.ts` / `research.ts`. Decoupled `TOUR_ORDER` progression (`nextObject` / `prevObject` and arrow keys) from cycling sub-tabs so `05/11 Experience` reliably advances to `06/11 Research`.
  - **Research Bench & Wall Tooltips**: Separated the Research Bench (`[-2.38, 0, -2.02]`) clear of `Drawer_2.glb` under the Chalkboard corner, replaced the decorative tube baton with a steel pinboard pointer + **5 clickable illuminated lab artifacts** (`IDiA Lab`, `AEPO Lab`, `WISCURDS`, `Farm 2 Facts`, `SIRIS`), and resolved Drei `<Html>` pointer interception (`style={{ pointerEvents: 'none' }}`) + `150ms` hover dwell timers across all personal wall, laptop, and research artifacts.
  - **True Unslashed Zeroes & CSS Hardening**: Replaced `@fontsource/roboto-mono` (slashed zeroes) with `@fontsource/chivo-mono` across UI CSS, Loader, CRT terminal (`toneMapped={false}`), procedural signage, and chalkboard (`P(0)` open oval zero), compacted the preset ruler at `≤1440px` to prevent overlap, persisted `labelsOn` in `localStorage`, and added a high-contrast sculpted keycap top plate (`desktopKbdTex`) + grounded wall outlet plugs on the CS desk.

- **Pass 9 Subtraction, Accuracy & Scene Polish Pass**:
  - **Credibility & Cross-Surface Reconciliation**: Corrected StackScope speedup wording (`+258%` / `3.58x`, `-72.1% runtime`, replacing erroneous `+72.1% faster` on `projects.ts` & `stackscope.html`), unified Lumina `<16ms` latency copy across `projects.ts` & `projects.html`, aligned `Sep`/`Jun` dates, and synchronized Experience ordering across `index.html`, `build_site.py`, `experience.html`, and `roles.ts`.
  - **Chrome Subtraction & Amber Budget**: Reserved amber (`#d8a24a`) strictly for top-bar `Resume` and the active bottom preset ruler `2px` top tick (`#d8d2c4` neutral for View pilot lamp and internal panel ticks/tabs), solidified `--surface-plate: #121110`, changed project tabs to a non-clipping `4×2` grid (`08 Pre-Snap`), eliminated `'R ·'` separator orphans via a clean 2-column Skills grid & matched 3D server-rack plates (repositioning drawer pull handles onto the header band so all 32 skills remain unobstructed), enforced cursor-clamped `position: fixed` hover tooltips (`top >= 76px`) across all 6 personal wall/laptop targets, auto-collapsed `Index` on tour start with `72px` panel footer clearance, added `1..9` preset shortcuts, and reduced the reduced-motion loader to a single derived line (`5 labs · 6 roles · 8 projects · 20 books — Enter`) with `600ms` auto-dismiss.
  - **Day Shift Contrast, Analog Clock & Dark Figures**: Added `rgba(24,20,16,0.78)` pill contrast to Day-shift hotspot labels, turned off practical lamps in Day shift, replaced the `"WAT/NGT"` clock badge with a clean local-time analog dial (`12, 3, 6, 9`), committed chalkboard math to `-0.4°` chalk handwriting with irregular wipe smudges, dark-themed `./public/figures/` plots (`MindMesh`, `LobSim`, `NanoInfer`, cropped `Lumina` & contrast-boosted `StackScope`), dressed the Stats Bench (twin plots, brass paperweights, steel triangle, walnut pencil tray) & varied Reading shelves, raised Classic `.attention-hud` clearance (`bottom: 28px`), and tightened `390×844` mobile bar spacing.

- **Pass 10 Ship-Gate & Polish Pass**:
  - **Ship-Gate Text Clearance (`Bug 1`)**: Deleted `.panel-scroll-fade` from both DOM (`DetailPanel.tsx`) and CSS (`lab.css`) and applied `padding-bottom: 72px` unconditionally so scrolled rows remain sharp above the panel footer across tour, non-tour, and deep-link reload states.
  - **Hover Colliders, Collision Clearance & Copy Feedback (`Bug 2`, `Bug 5`)**: Enlarged the Resume laptop hit proxy (`[0.56, 0.42, 0.44]` with immediate pointer feedback and non-intercepting child meshes) plus added `Contact — Front Desk` hover on the desk placard, added automatic `8px` bounding-box clearance against visible hotspot pills (`.cursor-tooltip`), and unified `"Copied ✓"` (`1600ms`) email copy feedback across top plate, Index footer, and Contact ledger.
  - **UI Subtraction, Eyebrow De-Duplication & Recruiter 5-Stop Tour (`Bug 3`, `Bug 7`, `Bug 8`)**: Removed the dead `Boot` button from `.view-cluster`, enforced single numbering in all panel eyebrows (removed duplicate `PROJECTS 07 —` / `RESEARCH 06 —` / `EXPERIENCE 05 —` prefixes), enforced strict `480px` panel width (`620px` Resume), switched top-bar Guided tour to a concise 5-stop Recruiter cut (`Tour 01/05`..`05/05`: About -> Experience -> Projects -> Skills -> Contact) with `Full tour (11)` preserved in Index, and regenerated legible dark `#0d1117` high-DPI plates for `StackScope` (`stackscope_visualizer.png`) & `LobSim` (`lobsim_preview.png`).
  - **Day Lamps, Chalk-Hand & Scene Composition (`Bug 4`, `Bug 8`)**: Zeroed Day intensities on all CS desk/stool/rack practical lights and GLTF emissives (`NormalizedGLB` explicit zeroing), upgraded the CS mouse to a sculpted charcoal split-button assembly with metallic wheel, enlarged cert-frame type, pulled back `cs-rack` framing so `DEV TOOLS · 6` sits unclipped, committed the chalkboard to cursive hand-lettering (`chalkboard-v5`), and cooled Day exterior sky/campus light.
- **Identity Pass ("The Lab" vs Room Separation)**:
  - **Naming & Copy Audit (`Section 1`, `Section 2`, `Section 6`)**: Established `The Lab — Dhruv Kithany` across `<title>`, OG meta, header wordmark, minimal Loader (`"A working lab for computer science, statistics, and mathematics"` with lab inventory line and no Enter-keycap gate), and Classic entry buttons (`Enter the Lab →` across all 12 Classic `.html` pages, `shared_components.py`, and `build_site.py`). Kept `About · Front Desk` (lab-first work bio + 5 appointments + three benches) on row 01 for recruiter clarity and `Front Desk · Contact` on row 09; unified `CS Bench`, `Statistics Bench`, `Mathematics Bench`, `Experience · Lab Appointments`, `Research Bench`, `Prototypes · Case Studies` (`Projects — Prototypes` in panel header), `Reading Corner` (`20 written reflections`), `Instruments · Skills (32)`, `Credentials · Education (7)`, `Lab Index` (`DIRECTORY — 11 STATIONS`), `Lab Tour`, and `Classic Site` (zero user-facing `"room"`, `"contents"`, `"cozy"`, or bedroom terms).
  - **Grounded Blueprint Floorplate, Night Identity & Math Bench Lectern (`Section 3`, `Section 4`, `Section 5`)**: Replaced pure-black void with a transparent `<Canvas gl={{ alpha: true }} />` over a `#0b0d10 → #12161c` backdrop + `48px` `rgba(255,255,255,0.03)` blueprint grid, perimeter floor trim, and locked **Night Shift** identity (subtracted Day toggle buttons). Dressed a dedicated **Mathematics Bench Proof Lectern** beside Research Bench so all three disciplinary benches read distinctly in Night Overview, restyled hotspot pins as monochrome lab instrument plates (`.hotspot-specimen`), surfaced `Sit at working terminal` & `Coursework ledger (9 terms)` in Lab Index, and generated crisp `1200×630` Night Overview OG artwork (`public/og-lab.jpg`).

## Performance & Verification Metrics
- **Production `dist/` bundle**: `4.94 MiB` (`5,181,287 bytes` total on disk across `lab/dist/`, including `155,293 bytes` for `public/og-lab.jpg`; under `< 5 MiB`).
- **Measured frame rate (`1708×1080` ANGLE D3D11)**: `62 FPS` steady state in Identity Pass Playwright verification (`0` console/page errors, `0` external hosts in local capture, `copyAuditForbidden: []`, OG `HTTP 200`, `1280×800`, `390×844` mobile, and WebGL-unavailable fallback verified).
