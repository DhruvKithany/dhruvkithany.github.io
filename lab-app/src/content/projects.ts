import { Project } from './types';
import { portfolioUrl } from './site';

export const PROJECTS: Project[] = [
  {
    id: 'siris',
    name: 'SIRIS: Multi-Agent RAG Assistant',
    eyebrow: 'PROJECT 01 — ENTERPRISE RAG',
    metaLine: 'May–Aug 2026 · Production at Federated Hermes (Proprietary — case study)',
    lede: '165+ rubric cases across 5 CSV suites (100 Master ARB · 20 Compliance PoC · 45+ Access/Refusal/Grounding) covering 6 SharePoint libraries · May–Aug 2026 · 0 standing privileges.',
    paragraph:
      'Company-wide production multi-agent RAG assistant built on Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, and Dataverse with identity-scoped retrieval and zero net-new access permissions.',
    questionContext:
      'Architecture Review Board meetings stalled whenever engineers did not know which of six SharePoint governance libraries owned an answer. SIRIS gives one natural-language router enforcing zero net-new AI privileges.',
    figure: {
      src: './figures/siris_topology.png',
      caption: 'FIG. 1 — 2-level ARB Router + 6 isolated SharePoint specialists under Entra ID OAuth',
      alt: 'SIRIS 6-specialist multi-agent architecture diagram',
    },
    methodRows: [
      {
        label: 'Topology',
        value: '2-level hub & spoke; flat router bypasses Copilot Studio 3-level chaining ceiling.',
      },
      {
        label: 'Identity Scope',
        value: 'OAuth 2.0 User.Delegated passes Entra ID permissions with 0 standing AI privileges.',
      },
      {
        label: 'Prompt Isolation',
        value: 'Router holds intent classification only; 50-word / 3-bullet format pinned to specialists.',
      },
      {
        label: 'Index Quota',
        value: 'Dedicated SharePoint retrieval across 6 libraries (~255/950 Dataverse units budgeted).',
      },
    ],
    stats: [
      { value: '6', label: 'Specialist agents', context: 'Domain-scoped Copilot Studio agents' },
      { value: '0', label: 'Standing AI privileges', context: 'User-delegated Entra ID OAuth' },
      { value: '165+', label: 'Evaluation cases', context: 'Across 5 rubric test suites' },
      { value: '20/20', label: 'Compliance verification', context: 'Permission-boundary audit pass' },
    ],
    benchmarkTable: {
      caption: '165+ cases across 5 CSV suites vs manual & platform baselines (~4,000 employees rollout)',
      columns: ['Suite / Scope', 'Sample', 'Baseline', 'Measured Result'],
      rows: [
        ['Master ARB (Suite 1)', '100 cases', 'Manual SME lookup', '6/6 domains verified'],
        ['Compliance PoC (Suite 2)', '20 cases', 'Ad-hoc review', '20/20 (100% pass)'],
        ['Access, Refusal & Grounding (Suites 3–5)', '45+ cases', 'Shared-service RAG', '0 permission leaks (165+ total)'],
        ['Prod Deployment Scope', '~4,000 employees', 'Preview canvas (dups)', '0 prod duplicates across 6 libraries'],
      ],
    },
    statusLimitations: [
      'Deployed company-wide at Federated Hermes (Summer 2026); Compliance extension validated as PoC.',
      'Draft file uploads do not cross connected-agent boundaries in preview, requiring direct specialist threads; platform auto-grader penalized valid refusals, needing manual CSV rubrics.',
    ],
    caseStudyUrl: portfolioUrl('siris.html'),
    placardMetric: '6 specialist agents · 20/20 compliance',
    prototype: 'siris',
  },
  {
    id: 'stackscope',
    name: 'StackScope: C0 VM & Visualizer',
    eyebrow: 'PROJECT 02 — C11 BYTECODE VM',
    metaLine: '2026 · Complete · GitHub + live visualizer',
    lede: '525.3 MIPS native (-O2 switch), 55 opcodes, 90.5% core coverage (97.1% w/ bounds checks), 48/48 tests.',
    paragraph:
      'Stack-based C0 bytecode virtual machine in portable C11 (-std=c11, -Wpedantic -Werror clean) implementing 55 opcodes (53 active + 2 no-op tag stubs), 56-byte activation call frames, bounds-checked PC/local/field/array access, wrapping uint32 arithmetic, and setjmp/longjmp unwind cleanup paired with a live JS trace debugger.',
    questionContext:
      'Execute CMU C0 bytecode natively in portable C11 (-std=c11, ~100.2 KiB binary) above 500 MIPS with deterministic bounds-checked fault trapping and a step-reversible browser execution inspector.',
    figure: {
      src: './figures/stackscope_visualizer.png',
      caption: 'FIG. 1 — Light instrument C0 bytecode VM debugger showing source-synced PC, disassembly, call stack, operand stack, and trace metrics',
      alt: 'StackScope C0 VM visualizer',
    },
    asciiDiagram:
      'typedef struct c0_value { c0_val_kind kind; union { int32_t i; void *p; } payload; } c0_value; /* 16 B */\nstruct frame { uint16_t fn_id; uint8_t *P; uint16_t pc, code_len; c0_value *V; uint16_t num_vars; c0_value *S; int32_t sp, s_size; }; /* 56 B */\n#define c0_abort(...) do { fprintf(stderr, ...); longjmp(c0vm_error_buf, 1); } while (0)',
    methodRows: [
      {
        label: 'ISA & Frames',
        value: '55 opcodes (53 active + 2 no-op tag stubs); 56 B call frames (40 B payload + 16 B padding, incl. code_len).',
      },
      {
        label: 'Dispatch Engine',
        value: 'Evaluated switch vs computed-goto on 1M ALU loop; switch led +31.4% (556.8 vs 423.7 MIPS).',
      },
      {
        label: 'Fault Traps',
        value: '12 trap classes caught cleanly via setjmp/longjmp with c0vm_cleanup() unwind freeing.',
      },
      {
        label: 'Verification',
        value: '90.5% c0vm.c / 72.8% total on 48/48 tests; 97.1% / 83.5% incl. trace & 17 bounds regressions (bc0_reader.c 100%).',
      },
    ],
    stats: [
      { value: '525.3 MIPS', label: 'Interpreter throughput', context: '15M ops in 28.55 ms (-O2, Run A)' },
      { value: '55', label: 'Bytecode opcodes', context: '53 active + 2 no-op tag stubs' },
      { value: '90.5%', label: 'Core line coverage', context: '72.8% total (48/48) · 97.1% w/ bounds checks' },
      { value: '3.58x', label: 'O0 -> O2 speedup', context: '144.6 -> 518.0 MIPS (-72.1% time, Run B)' },
    ],
    benchmarkTable: {
      caption: 'MinGW GCC i7-12700H median of 15 runs (Run A -O2 baseline & Run B -O0 vs -O2 separate)',
      columns: ['Workload', 'Cycles', 'Baseline', 'Measured'],
      rows: [
        ['1M ALU Loop (Run A)', '15,000,011', '— (-O2 switch)', '525.3 MIPS (28.55 ms)'],
        ['1M ALU Loop (Run B)', '15,000,011', '144.6 MIPS (-O0, 103.74 ms)', '518.0 MIPS (-O2, 28.96 ms, 3.58x)'],
        ['Switch vs Goto Loop', '15,000,011', '423.7 MIPS (Goto)', '556.8 MIPS (Switch)'],
        ['Collatz (1..20)', '5,578', '1.11 MIPS (Switch)', '1.16 MIPS (Goto)'],
        ['Prime Sieve <=50', '3,223', '652.4 KIPS (Switch)', '675.7 KIPS (Goto)'],
        ['Recursive 12!', '1,134', '218.1 KIPS (Switch)', '222.8 KIPS (Goto)'],
      ],
    },
    statusLimitations: [
      'Complete C11 (-std=c11) VM & live in-browser JS C0 compiler/bytecode interpreter (not WebAssembly) published online.',
      'Browser mode executes .bc0 bytecode in JavaScript with deterministic symbolic heap IDs (heap#N) and live browser MIPS benchmark; native C11 525.3–556.8 MIPS benchmarks run separately on i7-12700H via MinGW GCC.',
    ],
    caseStudyUrl: portfolioUrl('stackscope.html'),
    githubUrl: 'https://github.com/DhruvKithany/StackScope',
    demoUrl: 'https://dhruvkithany.github.io/StackScope/?program=factorial&step=0',
    placardMetric: '525.3 MIPS · 55 opcodes',
    prototype: 'stackscope',
  },
  {
    id: 'mindmesh',
    name: 'MindMesh: EEG Emotion Decoding',
    eyebrow: 'PROJECT 03 — EEG GEOMETRIC ML',
    metaLine: '2026 · Complete · GitHub',
    lede: '27 emotions, 88 subjects, 11,235 EEG segments (2,331 recordings), 31.58% Top-1 (8.5x chance), 80.53% Top-5 (5-fold GroupKFold).',
    paragraph:
      'End-to-end scalp EEG signal analysis, manifold geometry, and 5-fold GroupKFold subject-disjoint decoding pipeline across 88 subjects, 14 channels @ 256 Hz, and 27 fine-grained emotion categories with ±10 IQR outlier clipping.',
    questionContext:
      'Determine whether multi-channel human EEG manifolds preserve continuous 27-category affective topology across completely unseen subjects without trial-level subject leakage.',
    figure: {
      src: './figures/mindmesh_manifold.webp',
      caption: 'FIG. 1 — Clipped EEG affective manifold (±10 IQR; Two-NN d ~ 16.9; Mantel RSA r = -0.093, p = 0.243 NS)',
      alt: 'MindMesh EEG emotion manifold projection',
    },
    asciiDiagram:
      'FAA = ln(Alpha_AF4) - ln(Alpha_AF3)   // No resting baseline in EEGEmotions-27\nSigma_c* = (1 - rho)*Sigma_c + rho*nu*I   // Ledoit-Wolf shrinkage for p(X|y=c)',
    methodRows: [
      {
        label: 'Feature Vector',
        value: '462 pre-extracted dims (14 × 33): raw band powers (bpd..bpg + rba), entropies (sh/re/le/te), Hjorth (ha/hm/hc), AR(1–4), derivatives & stats; RobustScaler + ±10 IQR clip.',
      },
      {
        label: 'Leakage Control',
        value: '5-fold GroupKFold CV across all 88 participants (0 shared subjects per fold).',
      },
      {
        label: 'Geometric RSA',
        value: 'Two-NN d = 16.92 (73 PCs = 95%); 10k-perm Mantel RSA vs empirical Cowen & Keltner VA: r = -0.0930 (p = 0.2429, NS).',
      },
      {
        label: 'Generative Prior',
        value: 'Ledoit-Wolf shrinkage prevents N_c < P singularity (5-fold FD 17.87–22.10 clipped vs 145–2,636 unclipped).',
      },
    ],
    stats: [
      { value: '31.58%', label: 'Top-1 accuracy (27-cls)', context: '8.5x vs 3.70% random (5-fold CV)' },
      { value: '80.53%', label: 'Top-5 accuracy (27-cls)', context: 'MLP Top-5: 80.67% ± 2.61%' },
      { value: 'p = 0.243', label: 'Mantel RSA (10k perms)', context: 'r = -0.0930 vs empirical VA (NS)' },
      { value: 'd = 16.92', label: 'Intrinsic dimension', context: '73 PCs = 95% var (±10 IQR clip)' },
    ],
    benchmarkTable: {
      caption: '5-fold GroupKFold unseen-subject decoding vs 3.70% / 18.52% random baseline (mean across 88 subjects)',
      columns: ['Model', 'Top-1 Acc', 'Top-5 Acc', 'Chance Base', 'Macro F1'],
      rows: [
        ['Random Forest (100t)', '31.58%', '80.53%', '3.70% (8.5x)', '0.3095'],
        ['Deep MLP Net', '27.02%', '80.67%', '3.70% (7.3x)', '0.2664'],
        ['Extra Trees', '26.60%', '74.35%', '3.70% (7.2x)', '0.2543'],
        ['Logistic Reg (L2)', '21.23%', '69.45%', '3.70% (5.7x)', '0.2080'],
        ['Random Chance', '3.70%', '18.52%', '1.00x (Baseline)', '0.0370'],
      ],
    },
    statusLimitations: [
      'Complete 5-fold GroupKFold pipeline across 88 EEGEmotions-27 participants (4-quadrant RF 57.31% acc, MLP 0.4795 Macro F1; LVLA 7.44% share: Ridge 0.000, RF 0.062 recall).',
      'No resting-state baseline exists (raw AF4−AF3 FAA positive for all 27/27 emotions; subj-centered Horror/Disgust/Fear > Joy); Mantel RSA vs empirical VA is not significant.',
    ],
    caseStudyUrl: portfolioUrl('mindmesh.html'),
    githubUrl: 'https://github.com/DhruvKithany/MindMesh',
    placardMetric: '27 emotions · 31.58% Top-1',
    prototype: 'mindmesh',
  },
  {
    id: 'lumina',
    name: 'Lumina: Vision Coaching HUD',
    eyebrow: 'PROJECT 04 — REAL-TIME VISION HUD',
    metaLine: '2025 · Complete · GitHub (desktop + HUD)',
    lede: '468 facial + 33 skeletal landmarks, 15 FPS config (640×480), 100 ms HUD poll / 16 ms anim, 4.0 s VAD stall.',
    paragraph:
      'Real-time affective computing layer turning standard laptop webcams into a transparent frameless PyQt6 presenter HUD with gaze tracking, wrist fidget entropy, and optional non-streaming Groq question answering (not yet benchmarked).',
    questionContext:
      'Eliminate presenter eye-contact breaks, wrist fidgeting, and cognitive stalls using standard webcams without intrusive body sensors or delayed post-hoc video analytics.',
    figure: {
      src: './figures/lumina_hud.png',
      caption: 'FIG. 1 — MediaPipe 468-pt Facial Mesh, Gaze Deviation 1.2 deg [PASS], and PnP Reticle',
      alt: 'Lumina 3D facial landmark mesh and telemetry HUD',
    },
    asciiDiagram:
      'Webcam Capture (15 FPS cfg / 29.74 FPS meas.) -> MediaPipe (468 Face + 33 Pose) -> TelemetryState.snapshot() -> 100 ms HUD poll (0.45 ms p50)\nAudio Mic -> WebRTC VAD (30 ms) -> 4.0 s Silence -> Groq Llama (non-streaming, unbenchmarked) -> HUD Prompt Card',
    methodRows: [
      {
        label: 'Lock-Free State',
        value: 'HUD polls TelemetryState.snapshot() at 100 ms (config.yaml) with 16 ms QTimer widget anims.',
      },
      {
        label: 'CV Telemetry',
        value: '468 3D FaceMesh PnP gaze + iris ratio alongside 30-frame Pose wrist variance (~2.0 s @ 15 FPS).',
      },
      {
        label: 'VAD Stall Engine',
        value: '30 ms WebRTC VAD frames (16 kHz, 960 B) trigger Groq Llama cues after 4.0 s silence (non-streaming in qa_listener.py; unbenchmarked).',
      },
      {
        label: 'Mission Control',
        value: '20 KB launcher GUI with live OpenCV feed selector, mic RMS check, and pdfplumber cues.',
      },
    ],
    stats: [
      { value: '468 + 33', label: 'Tracking landmarks', context: 'FaceMesh gaze + skeletal pose' },
      { value: '100 ms', label: 'HUD poll / 16 ms anim', context: 'config.yaml poll + QTimer widgets' },
      { value: '4.0 s', label: 'VAD stall trigger', context: '30 ms WebRTC audio frames' },
      { value: '0.45 ms', label: 'HUD tick (p50)', context: '0.01 ms telemetry · 640×480 offscreen' },
    ],
    benchmarkTable: {
      caption: 'scripts/benchmark.py baseline (benchmarks/latest.json · Win 11 / Py 3.12)',
      columns: ['Stage', 'Measured / Config', 'Baseline', 'Notes'],
      rows: [
        ['PyQt6 HUD Tick', '0.01 ms / 0.45 ms p50', 'Static slide notes', 'Telemetry / +640×480 (n=100)'],
        ['Camera Capture', '32.10 ms p50 (29.74 FPS)', '15 FPS cfg (640×480)', 'n=30, p95 47.94 ms (<15 ms: false)'],
        ['Audio VAD Probe', '30 ms -> 4.0 s stall', 'Post-talk recording', '960 B @ 16 kHz mono 16-bit'],
        ['Groq Follow-up', 'Skipped (unbenchmarked)', 'Manual Q&A prep', 'llama-3.1-8b-instant, non-streaming'],
      ],
    },
    statusLimitations: [
      'Functional desktop application + interactive 468-pt browser telemetry HUD simulator. Windows audio requires pre-built wheels (webrtcvad-wheels; pyaudio on Python 3.10–3.12).',
      'CPU-bound Python MediaPipe/OpenCV threads heat laptops over long talks vs ONNX/WebGPU. Local webcam capture measured 32.10 ms p50 (29.74 FPS); Groq TTFT remains unbenchmarked.',
    ],
    caseStudyUrl: portfolioUrl('lumina.html'),
    githubUrl: 'https://github.com/DhruvKithany/Lumina-Presenter',
    placardMetric: '468 landmarks · 15 FPS',
    prototype: 'lumina',
  },
  {
    id: 'lobsim',
    name: 'LobSim: Rust Limit Order Book',
    eyebrow: 'PROJECT 05 — RUST LOB · IN DEV',
    metaLine: 'Dec 2026 – Present · In development · Live 119.6 KiB WASM Worker demo',
    lede: '6.90M msgs/s native (Dec 20; +16.1% vs 5.94M BTreeMap ref), p50 100ns / p99 200ns tail, 0 heap allocs, 119.6 KiB WASM.',
    paragraph:
      'Zero-allocation Rust limit order book matching engine (#![forbid(unsafe_code)], 56 B/node arena + u64 bitmap + intrusive FIFO) compiled identically to native x86_64 and a 119.6 KiB (122,514 B) WebAssembly Worker.',
    questionContext:
      'Guarantee deterministic integer-money order matching with nanosecond tail predictability and zero heap allocations across native simulation binaries and browser Web Workers.',
    figure: {
      src: './figures/lobsim_preview.png',
      caption: 'FIG. 1 — Live 119.6 KiB WebAssembly limit order book terminal (mirrored ladder, heatmap, blotter)',
      alt: 'LobSim WebAssembly order book interface',
    },
    asciiDiagram:
      'Browser Terminal (React + TS) -> Web Worker -> lobsim_wasm.wasm (119.6 KiB, C-ABI)\ncrates/lob: 56 B/node slab arena + u64 bitmap + intrusive FIFO  (#![forbid(unsafe_code)])',
    methodRows: [
      {
        label: 'Arena & Bitmap',
        value: 'Preallocated 56 B/node slab + flat multi-word u64 occupancy bitmap; 0 matching heap allocs.',
      },
      {
        label: 'Differential Oracle',
        value: 'Every order invariant verified against clean BTreeMap ReferenceBook (5.94M msgs/s Dec 20).',
      },
      {
        label: 'Backtest Suites',
        value: 'Avellaneda-Stoikov (+411.68 PnL, Sharpe 2.949) vs OFI/TWAP w/ Stationary Bootstrap CI.',
      },
      {
        label: 'WASM Binary',
        value: 'Clean wasm32-unknown-unknown target (122,514 B / 119.6 KiB) executing live in browser Web Worker.',
      },
    ],
    stats: [
      { value: '6.90M/s', label: 'Native message rate', context: '6,896,001 msgs/s (Dec 20, 0 allocs)' },
      { value: '100 ns', label: 'Median p50 match', context: 'p99 = 200 ns · p99.9 = 300 ns' },
      { value: '119.6 KiB', label: 'WASM binary size', context: '122,514 B wasm32 Worker module' },
      { value: '+411.68', label: 'AS-MM sample PnL', context: 'Sharpe 2.949 · CI [0.91, 5.32]' },
    ],
    benchmarkTable: {
      caption: 'Native x86_64 --release benchmarks (Dec 20 run vs BTreeMap ref; Dec 1 M2 baseline retained)',
      columns: ['Target / Strategy', 'Rate / PnL', 'Baseline', 'Tail / 95% CI'],
      rows: [
        ['Arena + Bitmap (Dec 20)', '6,896,001/s', '5,942,142 (BTree)', 'p50 100ns · p99 200ns · max 9.6us'],
        ['Earlier M2 Run (Dec 1)', '10,625,329/s', '10,177,953 (BTree)', 'p50 100ns · p99 200ns · max 6.0us'],
        ['WASM Web Worker', 'Live 3×500K bench', 'Shared Rust OrderBook core', '119.6 KiB (122,514 B)'],
        ['Avellaneda-Stoikov', '+411.68 PnL', '-240.01 (TWAP base)', 'Sharpe 2.949 [0.91, 5.32]'],
        ['OFI Momentum', '-1,125.87 PnL', '-240.01 (TWAP base)', 'Sharpe -1.414 [-3.86, -0.39]'],
      ],
    },
    statusLimitations: [
      'In active development; synthetic microstructure simulator only (no brokerage integration or live orders).',
      'Browser terminal executes the 119.6 KiB WASM module inside a Web Worker; run the ENG 3×500K bench inside the terminal for client-specific throughput.',
    ],
    caseStudyUrl: portfolioUrl('lobsim.html'),
    githubUrl: 'https://github.com/DhruvKithany/LobSim',
    demoUrl: 'https://dhruvkithany.github.io/LobSim/',
    demoLabel: 'Open live WASM terminal',
    inDevelopment: true,
    placardMetric: '6.90M msgs/s · p99 200ns',
    prototype: 'lobsim',
  },
  {
    id: 'nanoinfer',
    name: 'NanoInfer: C++20 GPT-2 124M',
    eyebrow: 'PROJECT 06 — GPT-2 124M RUNTIME',
    metaLine: '2026 · Complete · GitHub + recorded trace inspector',
    lede: '57.30 tok/s Q8_0+KV-INT8 decode (4.52x vs 12.69 scalar FP32), 106.64 Q8_0 prefill, 205.1 MB RSS, 50,257 BPE.',
    paragraph:
      'Zero-dependency C++20 GPT-2 small (124M) inference engine with exported byte-level BPE tokenizer, contiguous [12][12][1024][64] KV-cache, AVX2 FMA + OpenMP kernels, 32-element Q8_0 block quantization, and vectorized KV-INT8 attention reads.',
    questionContext:
      'Remove Python and ML framework abstractions to measure exact Transformer cache layouts, AVX2 SIMD dot-product scaling, and Q8_0 block quantization perplexity recovery on CPU.',
    figure: {
      src: './figures/nanoinfer_preview.png',
      caption: 'FIG. 1 — Cream-paper recorded-trace inspector: serif token tape, red sampled / blue Top-1 marks, step ledger, and two stacked strip charts',
      alt: 'NanoInfer cream-paper recorded-trace inspector with serif token tape, red sampled mark, blue Top-1 mark, step ledger, and stacked strip charts',
    },
    asciiDiagram:
      'HuggingFace GPT-2 (124M) -> gpt2_fp32.bin (474.7 MB) + 50,257 BPE -> prefill() [seq]\n  -> Contiguous KVCache [12][12][1024][64] -> decode_step() AVX2/Q8_0 -> trace.json',
    methodRows: [
      {
        label: 'Contiguous KV',
        value: 'Vectorized KV-INT8 quantizes on store, shrinking cache 73,728 -> 19,584 B/tok (205.1 MB peak RSS).',
      },
      {
        label: 'AVX2 + Q8_0',
        value: 'AVX2 FMA + OpenMP FP32 (41.02 tok/s) plus 32-elem Q8_0 GEMM + KV-INT8 reach 57.30 tok/s.',
      },
      {
        label: 'Exact Parity',
        value: 'FP32 max logit diff vs HF: 5.65e-04 prose, 5.42e-04 hist, 5.34e-04 Python; Q8_0 Top-1 3/3.',
      },
      {
        label: 'PPL Recovery',
        value: 'WikiText-2 sample PPL: 106.482 FP32 -> 109.279 Q8_0 (+2.797) / 111.985 Q8_0+KV-INT8 (+5.504).',
      },
    ],
    stats: [
      { value: '57.30 tok/s', label: 'Q8_0 + KV-INT8 decode', context: '4.52x vs 12.69 Scalar FP32 (24p+23d exact)' },
      { value: '106.64 tok/s', label: 'Q8_0 GEMM prefill', context: 'No KV-INT8 (94.65 w/ KV-INT8) · 24 tok' },
      { value: '205.1 MiB', label: 'Peak RSS (Q8_0+KV)', context: '136.00 MiB Q8_0 model · 19,584 B/tok KV' },
      { value: '5.65e-4', label: 'FP32 HF max logit diff', context: 'Prose; 5.42e-4 hist, 5.34e-4 py · 3/3 exact' },
    ],
    benchmarkTable: {
      caption: 'Core i9-12900H (24 sequential prefill + exact 23-step greedy decode) vs Scalar FP32 Baseline',
      columns: ['Configuration', 'Prefill tok/s', 'Decode tok/s', 'vs Scalar / Peak RSS'],
      rows: [
        ['Scalar FP32 (--opt 0)', '17.63', '12.69', '1.00x Base · 561.2 MiB RSS'],
        ['AVX2 FMA FP32 (ref only)', '52.12', '29.88', '2.35x · 561.2 MiB RSS'],
        ['AVX2 + OpenMP FP32', '69.76', '41.02', '3.23x · 561.4 MiB RSS'],
        ['AVX2 + Q8_0 GEMM', '106.64', '52.64', '4.15x · 222.6 MiB RSS'],
        ['Q8_0 + KV-INT8', '94.65', '57.30', '4.52x · 205.1 MiB RSS'],
      ],
    },
    statusLimitations: [
      'Standalone C++20 runtime with ASan/UBSan, trace consistency, and HF parity CI plus offline recorded-trace inspector (11 pre-recorded runs; INT8 traces predate Q8_0).',
      'WikiText-2 sample PPL (N=15): FP32 106.482, Q8_0 109.279 (+2.797), Q8_0 + KV-INT8 111.985 (+5.504). Quantization costs a measured amount of quality.',
    ],
    caseStudyUrl: portfolioUrl('nanoinfer.html'),
    githubUrl: 'https://github.com/DhruvKithany/NanoInfer',
    demoUrl: 'https://dhruvkithany.github.io/NanoInfer/',
    demoLabel: 'Recorded trace inspector',
    placardMetric: 'GPT-2 124M · 57.30 tok/s',
    prototype: 'nanoinfer',
  },
  {
    id: 'bitcheckers',
    name: 'BitCheckers: Bitboard PVS Engine',
    eyebrow: 'PROJECT 07 — C++20 BITBOARD PVS',
    metaLine: '2026 · Complete · GitHub + standalone GitHub Pages arena (no ML)',
    lede: '3.90M/s reported native C++20 aggregate (i9-12900H, 1.64M–9.73M/s variance) · PVS 119,277 vs AB 119,708 (−0.4%) · Perft D1–D7 exact parity.',
    paragraph:
      'Portable C++20 English Draughts engine (<bit>) packing all 32 playable squares into uint32_t bitmasks, driven by Iterative Deepening PVS, capture quiescence, handcrafted evaluation (no ML), quiet-only killer/history w/ gravity decay, and a 1M-entry Zobrist TT.',
    questionContext:
      'Pack 8x8 tournament draughts state into 12 bytes of register-width uint32_t bitmasks so legal directional moves and multi-jump captures execute without board array loops.',
    figure: {
      src: './figures/bitcheckers_preview.png',
      caption: 'FIG. 1 — Walnut, slate, bone, and vermilion 8x8 English Draughts board (standalone GitHub Pages arena)',
      alt: 'BitCheckers walnut, slate, bone, and vermilion 8x8 checkers board',
    },
    asciiDiagram:
      'struct Board { uint32_t bp, rp, kings; int side; uint64_t hash; }; // 24 B (32 playable dark sq)\n// Eval: deterministic handcrafted (no ML) · Shared SplitMix64 Zobrist + key16 in C++ & JS',
    methodRows: [
      {
        label: '32-Sq Bitmasks',
        value: 'All piece/king sets packed into three uint32_t words fitting comfortably in L1 data cache.',
      },
      {
        label: 'PVS vs Alpha-Beta',
        value: 'Midgame −6.2% nodes, opening +10.1%, endgame +3.2% (−0.4% net: 119,277 vs 119,708 nodes).',
      },
      {
        label: 'Zobrist 1M TT',
        value: 'Direct-mapped 2²⁰-slot cache persisted in-game; SplitMix64 + key16 gives exact perft/movegen parity (C++ & JS).',
      },
      {
        label: 'Move Ordering',
        value: 'TT best move -> multi-jumps -> promotions (+2M) -> quiet killers -> quiet history (cap 16,384).',
      },
    ],
    stats: [
      { value: '3.90M/s', label: 'Reported native NPS', context: 'i9-12900H g++ -O3 (1.64M–9.73M/s var.)' },
      { value: '4.50M/s', label: 'Native endgame NPS', context: 'Depth 12 in 1.985 ms (native C++20)' },
      { value: '−0.4%', label: 'PVS vs AB net nodes', context: 'PVS 119,277 vs AB 119,708 (C++/JS delta 0)' },
      { value: '10 / 10', label: 'Tests & Perft D1–D7', context: 'Portable <bit> · C++/JS parity suite' },
    ],
    benchmarkTable: {
      caption: 'Reported native g++ -O3 suite (post-e0854ea, i9-12900H, 1 warmup + median of 7 runs)',
      columns: ['Case', 'PVS (AB) Nodes', 'TT Cuts / β Cuts', 'Native NPS'],
      rows: [
        ['Opening (D8)', '41,647 (37,826)', '951 / 10,011', '4.23M/s (9.85 ms)'],
        ['Midgame (D9)', '68,690 (73,218)', '6,151 / 19,371', '3.67M/s (18.72 ms)'],
        ['Endgame (D12)', '8,940 (8,664)', '1,550 / 2,655', '4.50M/s (1.99 ms)'],
        ['Aggregate', '119,277 (119,708)', '8,652 / 32,037', '3.90M/s (30.55 ms)'],
      ],
    },
    statusLimitations: [
      'Caveat: 3.90M/s aggregate (4.50M/s endgame) are reported local C++20 binary results on i9-12900H (1.64M–9.73M/s hybrid P/E-core variance), not browser-reproducible; JS Web Worker throughput is benchmarked live in the arena.',
      'Endgames rely on depth-12 heuristic search rather than 4-to-6 piece compressed retrograde endgame tablebases.',
    ],
    caseStudyUrl: portfolioUrl('bitcheckers.html'),
    githubUrl: 'https://github.com/DhruvKithany/BitCheckers',
    demoUrl: 'https://dhruvkithany.github.io/BitCheckers/',
    demoLabel: 'Open live bitboard arena',
    placardMetric: '3.90M/s native',
    prototype: 'bitcheckers',
  },
  {
    id: 'defensive-predictor',
    name: 'Pre-Snap Defensive Predictor (In Development)',
    eyebrow: 'PROJECT 08 — YOLOV8N · IN DEV',
    metaLine: '2026 · In development (broadcast engine) · Public GitHub + live recorded visualizer',
    lede: '15,959 modeled (16,124 raw), 80.05% man/zone vs 69.75% base (tabular held-out (not broadcast)), 2.877 yd homography err (post-41bbfca).',
    paragraph:
      'End-to-end computer vision (gridiron_yolov8.pt fallback + hough-lines homography on real FOX frames; setA_detector.pt / FieldKeypointNet synthetic) and LightGBM pre-snap coverage pipeline on 15,959 modeled Big Data Bowl plays (16,124 raw; 165 kneels dropped; tabular held-out (not broadcast) metrics) quantifying spatial signal vs real broadcast vision error.',
    questionContext:
      'Isolate pre-snap spatial formation value from game-situation priors across strict gameId-disjoint splits, and honestly measure accuracy collapse when substituting true tracking with broadcast vision.',
    figure: {
      src: './figures/defensive_predictor.png',
      caption: 'FIG. 1 — Recorded Film Room Frame hero: real FOX TEN @ LV 3rd & 6 (11v11), filmstrip (All/Real/Synthetic/Incomplete), LEAN Cover-2 49.7% (Unresolved: Single-High vs Cover-2), Pass 92.0% / Run 8.0%',
      alt: 'PRE-SNAP // FILM ROOM showing real FOX TEN @ LV 3rd & 6 pre-snap Frame hero, horizontal filmstrip (All/Real/Synthetic/Incomplete), LEAN Cover-2 49.7% verdict (Unresolved: Single-High vs Cover-2), and Pass 92.0% / Run 8.0% split',
    },
    asciiDiagram:
      'Broadcast Frame -> YOLOv8n (0.9624 mAP@0.5, rendered synthetic Set A) + Hough/KeypointNet (2.877 yds mean err)\n  -> Canonical (x,y) -> Phase 1 (Situation LGBM) -> Phase 2 (Spatial+Noise Aug) -> Coverage/EPA',
    methodRows: [
      {
        label: 'Game-Level Splits',
        value: '95 train games, 20 validation games, and 21 test games out of 136, split by gameId with seed 42 (15,959 modeled, 165 kneels dropped); EB shrinkage (m=30).',
      },
      {
        label: 'Noise/Dropout Aug',
        value: 'Gaussian jitter + far/LOS dropout cuts Run Front noisy LL 9.2983 -> 0.8765; trades 0.13 pp clean Man/Zone (80.18% to 80.05%) for noisy-test gain (70.34% to 74.25%).',
      },
      {
        label: 'Detection Setup',
        value: 'YOLOv8n achieves 0.9624 mAP@0.5 on rendered synthetic Set A frames (0.6902 mAP@0.5:0.95).',
      },
      {
        label: 'Vision Pilot',
        value: 'Vision pilot 13/22 (59.09%, Wilson 95% CI 39–77%) for Shell (68.18%->59.09%) and Man/Zone (63.64%->59.09%); Blitz 63.64%->50.00%.',
      },
    ],
    stats: [
      { value: '80.05%', label: 'Man / zone accuracy', context: 'Tabular held-out (not broadcast) · 73.86% P1 · 69.75% base' },
      { value: '50.78%', label: '7-class coverage', context: 'Tabular held-out (not broadcast) · 38.53% P1 · 32.92% base' },
      { value: '0.9624', label: 'YOLOv8n mAP@0.5', context: 'rendered synthetic Set A · 0.6902 mAP@0.5:0.95' },
      { value: '2.877 yd', label: 'Mean homography err', context: '6.312 yd p90 · 12/37 exact 11v11' },
    ],
    benchmarkTable: {
      caption: 'Tabular held-out (not broadcast) 15% test games (N=2,532 all plays / 1,534 dropbacks) vs Majority Baseline',
      columns: ['Target Task', 'P1 Sit', 'P2 Spatial', 'Baseline / LogLoss'],
      rows: [
        ['Man / Zone (3-cls)', '73.86%', '80.05%', '69.75% · LL 0.4817'],
        ['Coverage (7-cls)', '38.53%', '50.78%', '32.92% · LL 1.2619'],
        ['Blitz (5+ rush)', '72.69%', '76.99%', '72.69% · LL 0.4764'],
        ['Def Shell (3-cls)', '—', '70.93%', '53.91% · LL 0.6028'],
        ['Run vs Pass', '76.74%', '—', '60.58% · LL 0.4770'],
      ],
    },
    statusLimitations: [
      'In active development: true tracking tabular models hit 80.05% Man/Zone; live broadcast camera remains the bottleneck.',
      'HTTP 403 blocks on external broadcast helmet datasets keep real-footage fine-tuning blocked; rendered synthetic Set A exact 11v11 is 12/37 (32.43%) with 2.877 yd mean / 6.312 yd p90 error. Coverage not evaluated downstream on vision-mapped plays.',
      'Spot-checked on 3 real FOX NFL frames (TEN @ LV, Dec 27, 2026, Final LV 16, TEN 10): all 3 detect 11 vs 11 via fallback (verified outcomes: Cam Ward sacked by Adam Butler -7 yds, Ashton Jeanty +12 yd rush & -2 yd wildcat; coverage/front: Not charted).',
    ],
    caseStudyUrl: portfolioUrl('defensivepredictor.html'),
    githubUrl: 'https://github.com/DhruvKithany/NFLDefensivePredictor',
    demoUrl: 'https://dhruvkithany.github.io/NFLDefensivePredictor/',
    demoLabel: 'Live recorded visualizer',
    inDevelopment: true,
    placardMetric: '80.05% man/zone',
    prototype: 'defensive-predictor',
  },
];
