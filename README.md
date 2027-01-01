# Dhruv Kithany Portfolio

Personal portfolio for Dhruv Kithany, UW-Madison: three individual B.S. degrees in Computer Science, Statistics, and Mathematics (Programming and Computing), August 2025 to December 2027 (no certificates, no minors). Two surfaces: a Classic site with project case studies, experience, and writing, and a 3D research lab that presents the same work as an explorable room.

Live site: https://dhruvkithany.github.io/
3D Lab: https://dhruvkithany.github.io/lab/
Projects: https://dhruvkithany.github.io/projects.html

![3D research lab](assets/images/lab_preview.png)

## What Is Here

- Classic site: home, experience, project case studies, and a reading journal, built with semantic HTML, CSS, and vanilla JavaScript.
- 3D Lab: an explorable research lab built with React, TypeScript, Three.js, and React Three Fiber. Source lives in `lab-app/`, built output is committed to `lab/` for GitHub Pages.
- Live demos: StackScope, LobSim, and BitCheckers run live in the browser; NanoInfer and Defensive Predictor are recorded visualizers (no live backend). SIRIS, MindMesh, and Lumina are case studies.
- Writing: literary and philosophical reflections, authored as Markdown in `content/writing/` and compiled to static pages.

## Projects

| Project | What it is | Page |
| --- | --- | --- |
| SIRIS | Production multi-agent RAG assistant at Federated Hermes, 1 router plus 6 specialists, 165+ evaluation cases | [siris.html](https://dhruvkithany.github.io/siris.html) |
| StackScope | C11 C0 bytecode VM and browser trace debugger, 55 opcodes, 48/48 tests | [stackscope.html](https://dhruvkithany.github.io/stackscope.html) |
| MindMesh | EEG emotion classification across 88 subjects and 27 classes, 462 features | [mindmesh.html](https://dhruvkithany.github.io/mindmesh.html) |
| Lumina | Real-time presentation HUD with pose and face tracking | [lumina.html](https://dhruvkithany.github.io/lumina.html) |
| LobSim | Rust limit order book compiled to WebAssembly, in development | [lobsim.html](https://dhruvkithany.github.io/lobsim.html) |
| NanoInfer | C++20 GPT-2 inference engine with Q8_0 quantization and a recorded-trace inspector | [nanoinfer.html](https://dhruvkithany.github.io/nanoinfer.html) |
| BitCheckers | C++20 bitboard checkers engine, perft verified to depth 7 | [bitcheckers.html](https://dhruvkithany.github.io/bitcheckers.html) |
| Defensive Predictor | Pre-snap NFL defensive prediction from tracking and vision, in development | [defensivepredictor.html](https://dhruvkithany.github.io/defensivepredictor.html) |

## Repository Layout

- `index.html`, `experience.html`, `projects.html`, `writing.html`: Classic site pages.
- `siris.html`, `stackscope.html`, `mindmesh.html`, `lumina.html`, `lobsim.html`, `nanoinfer.html`, `bitcheckers.html`, `defensivepredictor.html`: the 8 project case studies. Matching folders such as `siris/` hold the clean-URL copy of the same page.
- `eagle.html`: Eagle Scout leadership case study (not counted in the 8 projects).
- `assets/`: Classic site CSS, JavaScript, fonts, and images.
- `content/writing/`: Markdown source for the reading journal. Edit here, not in the generated pages.
- `build_writing.py`, `build_site.py`, `shared_components.py`: Python build scripts for the Classic site.
- `lab-app/`: 3D Lab source, React plus TypeScript plus Vite.
- `lab/`: built Lab output, committed because GitHub Pages serves this repo directly. Do not hand-edit; rebuild from `lab-app/`.
- `demos/`: small standalone demo entry pages.
- `Dhruv_Kithany_Resume__Website.pdf`: current resume, linked from the site.
- `sitemap.xml`, `robots.txt`: search indexing files (currently maintained manually alongside page updates).

## Run Locally

Classic site, from the repo root:

    python -m http.server 8000

Then open http://localhost:8000/.

3D Lab:

    cd lab-app
    npm install
    npm run dev

The dev server serves the Lab at http://127.0.0.1:5173/lab/ and falls back to the Classic pages for routes outside `/lab/`.

## Build and Deploy

GitHub Pages serves the `main` branch directly. There is no separate deploy step; pushing to `main` publishes.

Rebuild the Classic pages after editing content or shared components:

    python build_writing.py
    python build_site.py

Rebuild the Lab after editing `lab-app/`:

    cd lab-app
    npm run build

The Lab build writes to `lab/` and empties that folder first, so anything needed in `lab/` at runtime must live in `lab-app/public/` or be produced by the build.

## Editing Content

- Writing entries: edit the Markdown in `content/writing/`, then run `python build_writing.py` and `python build_site.py`.
- Case study numbers: keep them aligned with the project source repos. If a number changes in a project, update the case study page and the Lab content in the same pass.
- Resume: replace the PDF at root and in `lab-app/public/` together, then rebuild the Lab.
- Sitemap: update `sitemap.xml` when adding or removing top-level pages or writing entries.

## License

All rights reserved. The code, writing, images, and documents in this repository are Dhruv Kithany's portfolio work and are not licensed for reuse. Project code that is open source lives in its own repository under its own license.

Third-party 3D models in `lab-app/public/models/` (copied to `lab/models/` on build) are CC0-1.0 assets from Quaternius (Ultimate House Interior Pack and Cyberpunk Pack) and Kenney (Furniture Kit). Full attribution table is in [lab-app/docs/design-notes.md](lab-app/docs/design-notes.md).
