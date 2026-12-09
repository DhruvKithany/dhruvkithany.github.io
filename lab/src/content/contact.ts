import { ROLES } from './roles';
import { PROJECTS } from './projects';
import { SITE } from './site';

export const CONTACT = {
  eyebrow: 'CONTACT // FRONT DESK',
  heading: 'Get in touch.',
  body: 'Open to systems engineering, machine learning research, and enterprise AI architecture conversations. Reach me directly at UW–Madison or via the links below.',
  email: 'kithany@wisc.edu',
  stats: [
    { value: 'UW–Madison', label: 'Madison, WI' },
    { value: 'Dec 2027', label: 'B.S. CS · Stats · Math' },
    { value: String(ROLES.length), label: 'Research & Intern roles' },
    { value: String(PROJECTS.length), label: 'Shipped systems' },
  ],
  links: [
    { label: 'GitHub', value: 'github.com/DhruvKithany', href: 'https://github.com/DhruvKithany' },
    { label: 'LinkedIn', value: 'linkedin.com/in/dhruvkithany', href: 'https://www.linkedin.com/in/dhruvkithany' },
  ],
  resume: {
    eyebrow: 'RESUME // DOCUMENT',
    heading: 'Dhruv Kithany — Resume',
    localPdfPath: SITE.resumeLocalUrl,
    externalPdfUrl: SITE.resumeExternalUrl,
    transcript: `DHRUV KITHANY
kithany@wisc.edu | github.com/DhruvKithany | linkedin.com/in/dhruvkithany

EDUCATION
University of Wisconsin–Madison — Madison, WI (Aug 2025 – Dec 2027)
• Triple major: B.S. Computer Science, B.S. Statistics, B.S. Mathematics with concentration in Programming and Computing
• Certificate: Data Science
• Coursework: Data Structures & Algorithms, Intro to Artificial Intelligence, Data Management for Data Science, Data Science Modeling I & II, Theory of Probability, Discrete Mathematics, Multivariable Calculus & Linear Algebra, R for Statistics I & II, Computer Architecture & Computer Engineering, CMU 15-122, CMU 15-112

Carnegie Mellon University — School of Computer Science Pre-College (May 2024 – Aug 2024)
• 15-122 Principles of Imperative Computation

LEADERSHIP
Eagle Scout, Boy Scouts of America (May 2020 – Feb 2025)
• Led 11-person team across 165 hours building 10 wildlife rehabilitation shelters and turtle habitat ($380.30 outlay vs $1,200+ retail, zero public fundraising)

EXPERIENCE
Federated Hermes — Software Developer Intern, Enterprise Architecture (May 2026 – Aug 2026)
• Built SIRIS multi-agent RAG assistant (Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, Dataverse) routing to 6 specialist agents with zero net-new access permissions, 165+ rubric eval cases across 5 suites, 20/20 Compliance PoC, and OneView Power BI governance report (2,500+ artifacts).

AEPO Lab, Waisman Center — Undergraduate ML Researcher (Sept 2026 – Present)
• Built dual-pipeline speech-masking engine in BubbleMixer with PyTorch Dataset worker and asyncio + 8-task lookahead (1.5 -> 12 files/sec, ~17 MB memory); fit R mixed-effects models across 16 human subjects.

IDiA Lab for Precision Medicine — Undergraduate ML Researcher (Sept 2026 – Present)
• MRI stroke-lesion segmentation benchmarking nnU-Net v2, SwinUNETR, and prompted SAM on ISLES 2022 + SOOP with frozen patient-level splits and Docker training on CHTC (Dice, lesion-wise F1, HD95).

Farm 2 Facts — Research Software Engineer (June 2026 – Oct 2026)
• Backend infrastructure for open-source Ruby on Rails platform supporting 100+ specialty crop farmers across 5 states in an NSF/USDA consortium, USDA grant reporting, and Wisconsin Mesonet REST APIs.

WISCURDS — Undergraduate Researcher & Chief Data Manager (Nov 2025 – Present)
• Principal architect of SurveyResponder data flows across 66+ datasets and 133,000+ data cells; authored 11 Quarto memos on PRCA-24 across 25+ models and built a from-scratch JS EFA engine (Jacobi, Horn's Parallel Analysis, Promax).

Federated Hermes — Shadow Software Developer (May 2023 – Aug 2025)
• Built Python FX trading simulators, TensorFlow/Keras LSTM equity-forecasting prototypes, and blockchain digital-asset research across three consecutive summers.

PROJECTS
• SIRIS: Production Multi-Agent RAG Assistant
• StackScope: C0 Bytecode VM & Visualizer (~525.3 MIPS, 45 opcodes, 96.4% coverage, 48/48 tests)
• MindMesh: EEG Emotion Decoding Pipeline (27 emotions, 88 subjects, 11,000+ trials, 30.83% Top-1)
• Lumina: Real-Time Presentation Coaching HUD (468 facial + 33 skeletal landmarks, 30 FPS, sub-15ms)
• LobSim: Rust Limit Order Book & WASM Backtester (10.6M msgs/s native, p50 100ns / p99 200ns, 98.4 KB WASM)
• NanoInfer: C++20 GPT-2 124M Inference Engine (62.09 tok/s decode, 5.23x vs scalar)
• BitCheckers: 32-Square Bitboard PVS Engine (4.14M nodes/sec aggregate, 5.21M endgame)
• Football Pre-Snap Defensive Predictor (16,124 plays, 80.90% man/zone, 0.9624 mAP@0.5)`,
  },
  connectome: {
    eyebrow: 'EASTER EGG // NEURAL CONNECTOME',
    heading: 'The 2D Site Signature Spine',
    body: 'On the classic 2D portfolio, a procedural brain soma funnels into a spinal highway along the side of the page, computing a live softmax section readout p(section|scroll) with an interactive temperature dial T=0.35 — "drag the dot. pluck the arcs. turn T."',
    linkLabel: 'See it live',
    href: SITE.classicViewUrl,
  },
};
