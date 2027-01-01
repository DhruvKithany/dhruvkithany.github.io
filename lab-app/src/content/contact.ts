import { SITE } from './site';

export const CONTACT = {
  eyebrow: 'CONTACT',
  heading: 'Contact',
  inlineStat: 'Triple B.S. in CS, Statistics & Mathematics · UW–Madison, Dec 2027',
  body: 'Systems engineering, machine learning research, and enterprise AI roles at UW–Madison and in Pittsburgh. Direct email and profiles below.',
  email: 'kithany@wisc.edu',
  links: [
    { label: 'GitHub', value: 'github.com/DhruvKithany', href: 'https://github.com/DhruvKithany' },
    { label: 'LinkedIn', value: 'linkedin.com/in/dhruvkithany', href: 'https://www.linkedin.com/in/dhruvkithany' },
  ],
  resume: {
    eyebrow: 'RESUME — CURRICULUM VITAE',
    heading: 'Resume',
    localPdfPath: SITE.resumeLocalUrl,
    transcript: `DHRUV KITHANY
kithany@wisc.edu | github.com/DhruvKithany | linkedin.com/in/dhruvkithany

EDUCATION
University of Wisconsin–Madison — Madison, WI (Aug 2025 – Dec 2027)
• Triple B.S. in Computer Science, Statistics, and Mathematics (Programming & Computing)
• Coursework: CS 200, 102, 300, 400, CS/ECE 252, CS 240, CS 540, CS 574, CS 577, CS 354, CS 435, CS 506, MATH 375, MATH 376, MATH 431, MATH 535, STAT 240, STAT 340, STAT 303, STAT 310, STAT 451, STAT 475, STAT 632, STAT 471, STAT 436, STAT 424, CMU 15-122, CMU 15-112

Carnegie Mellon University — School of Computer Science Pre-College (May 2024 – Aug 2024)
• CMU 15-122 Principles of Imperative Computation

LEADERSHIP
Eagle Scout, Boy Scouts of America (May 2020 – Feb 2025)
• Led 11-person team across 165 hours building 10 wildlife rehabilitation shelters and turtle habitat ($380.30 outlay vs $1,200+ retail, zero public fundraising)

EXPERIENCE (Concurrent academic-year research & summer internships)
AEPO Lab, Waisman Center — Undergraduate ML Researcher (Sep 2026 – Present)
• Built dual-pipeline speech-masking engine in BubbleMixer with PyTorch Dataset worker and asyncio + 8-task lookahead (1.5 -> 12 files/sec, ~17 MB memory); fit R mixed-effects models across 16 human subjects.

IDiA Lab for Precision Medicine — Undergraduate ML Researcher (Sep 2026 – Present)
• MRI stroke-lesion segmentation benchmarking nnU-Net v2, SwinUNETR, and prompted SAM on ISLES 2022 + SOOP with frozen patient-level splits and Docker training on CHTC (Dice, lesion-wise F1, HD95).

WISCURDS — Undergraduate Researcher & Chief Data Manager (Nov 2025 – Present)
• Principal architect of SurveyResponder data flows across 66+ datasets and 133,000+ data cells; authored 11 Quarto memos on PRCA-24 across 25+ models and built a from-scratch JS EFA engine (Jacobi, Horn's Parallel Analysis, Promax).

Farm 2 Facts — Research Software Engineer (Jun 2026 – Oct 2026)
• Backend infrastructure for open-source Ruby on Rails platform supporting 100+ specialty crop farmers across 5 states in an NSF/USDA consortium, USDA grant reporting, and Wisconsin Mesonet REST APIs.

Federated Hermes — Software Developer Intern, Enterprise Architecture (May 2026 – Aug 2026)
• Built SIRIS multi-agent RAG assistant (Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, Dataverse) routing to 6 specialist agents with zero net-new access permissions, 165+ rubric eval cases across 5 suites, 20/20 Compliance PoC, and OneView Power BI governance report (2,500+ artifacts).

Federated Hermes — Shadow Software Developer (May 2023 – Aug 2025)
• Built Python FX trading simulators, TensorFlow/Keras LSTM equity-forecasting models, and blockchain digital-asset research across three consecutive summers.

PROJECTS
• SIRIS: Multi-Agent RAG Assistant (6 specialist agents, 20/20 compliance, 165+ eval cases)
• StackScope: C0 Bytecode VM & Visualizer (525.3 MIPS, 55 opcodes, 90.5% core / 97.1% w/ bounds checks, 48/48 tests)
• MindMesh: EEG Emotion Decoding (27 emotions, 88 subjects, 11,235 segments, 31.58% Top-1, 5-fold GroupKFold)
• Lumina: Vision Coaching HUD (468+33 landmarks, 15 FPS cfg / 29.74 FPS meas., 0.45 ms HUD tick p50, 4.0 s VAD)
• LobSim: Rust Limit Order Book (6.90M msgs/s native Dec 20, p50 100ns / p99 200ns, 119.6 KiB WASM)
• NanoInfer: C++20 GPT-2 124M (57.30 tok/s decode, 4.52x vs scalar, Q8_0 + KV-INT8, 205.1 MiB RSS)
• BitCheckers: Bitboard PVS Engine (3.90M/s native, 4.50M/s endgame, 10/10 tests, Perft D1–D7)
• Pre-Snap Defensive Predictor (15,959 modeled plays, 80.05% man/zone, 0.9624 mAP@0.5)`,
  },
  connectome: {
    eyebrow: 'CONNECTOME — EASTER EGG',
    heading: 'The 2D Site Signature Spine',
    body: 'On the classic 2D portfolio, a procedural brain soma funnels into a spinal highway along the side of the page, computing a live softmax section readout p(section|scroll) with an interactive temperature dial T=0.35 — "drag the dot. pluck the arcs. turn T."',
    linkLabel: 'See it live',
    href: SITE.classicViewUrl,
  },
};
