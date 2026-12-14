import { Project } from './types';
import { portfolioUrl } from './site';

export const PROJECTS: Project[] = [
  {
    id: 'siris',
    name: 'SIRIS: Multi-Agent RAG Assistant',
    eyebrow: 'PROJECT 01 — ENTERPRISE RAG',
    lede: 'router + 6 specialists + Compliance PoC agent, 6 SharePoint libraries, 0 standing AI privileges, 165+ eval cases / 5 suites, 20/20 compliance.',
    paragraph:
      'Company-wide production multi-agent RAG assistant built on Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, and Dataverse with identity-scoped retrieval and zero net-new access permissions.',
    stats: [
      { value: '6', label: 'Specialist agents', context: 'Domain-scoped Copilot Studio agents' },
      { value: '0', label: 'Standing AI privileges', context: 'User-delegated Entra ID OAuth' },
      { value: '165+', label: 'Evaluation cases', context: 'Across 5 rubric test suites' },
      { value: '20/20', label: 'Compliance verification', context: 'Permission-boundary audit pass' },
    ],
    caseStudyUrl: portfolioUrl('siris.html'),
    placardMetric: '6 specialist agents · 20/20 compliance',
    prototype: 'siris',
  },
  {
    id: 'stackscope',
    name: 'StackScope: C0 VM & Visualizer',
    eyebrow: 'PROJECT 02 — ANSI C99 BYTECODE VM',
    lede: '~525.3 MIPS, 45 opcodes, 96.4% coverage, 48/48 tests.',
    paragraph:
      'Stack-based C0 bytecode virtual machine in ANSI C implementing 45 opcodes, call frames, bounds-checked heap arrays, and trap handling, paired with a Python compiler/disassembler and time-travel web visualizer.',
    stats: [
      { value: '~525.3 MIPS', label: 'Interpreter throughput', context: 'ANSI C99 VM execution speed' },
      { value: '45', label: 'Bytecode opcodes', context: 'Calls, locals, bounds-checked heap' },
      { value: '96.4%', label: 'Line coverage', context: 'Across C VM runtime modules' },
      { value: '48/48', label: 'Automated tests', context: 'All suite checks passing' },
    ],
    caseStudyUrl: portfolioUrl('stackscope.html'),
    githubUrl: 'https://github.com/DhruvKithany/StackScope',
    demoUrl: portfolioUrl('StackScope/'),
    placardMetric: '~525 MIPS · 45 opcodes',
    prototype: 'stackscope',
  },
  {
    id: 'mindmesh',
    name: 'MindMesh: EEG Emotion Decoding',
    eyebrow: 'PROJECT 03 — EEG GEOMETRIC ML',
    lede: '27 emotions, 88 subjects, 11,000+ trials, 30.83% Top-1 (8x chance), 79.83% Top-5.',
    paragraph:
      'End-to-end EEG emotion decoding pipeline across 27 fine-grained classes, 88 subjects, and 11,000+ trials with strict subject-disjoint evaluation and geometric ML / manifold analysis.',
    stats: [
      { value: '27', label: 'Emotion classes', context: 'Fine-grained taxonomy' },
      { value: '88', label: 'Recording subjects', context: 'Strict subject-disjoint splits' },
      { value: '30.83%', label: 'Top-1 accuracy', context: '8x random baseline across 11,000+ trials' },
      { value: '79.83%', label: 'Top-5 accuracy', context: 'SPD covariance & Riemann features' },
    ],
    caseStudyUrl: portfolioUrl('mindmesh.html'),
    githubUrl: 'https://github.com/DhruvKithany/MindMesh',
    placardMetric: '27 emotions · 30.83% Top-1',
    prototype: 'mindmesh',
  },
  {
    id: 'lumina',
    name: 'Lumina: Vision Coaching HUD',
    eyebrow: 'PROJECT 04 — REAL-TIME VISION HUD',
    lede: '468 facial + 33 skeletal landmarks, 30 FPS, sub-15ms latency.',
    paragraph:
      'Real-time computer vision and speech coaching HUD tracking 468 facial and 33 skeletal landmarks at 30 FPS with sub-15ms latency and live pause-triggered Q&A probing.',
    stats: [
      { value: '468', label: 'Facial landmarks', context: 'MediaPipe FaceMesh tracking' },
      { value: '33', label: 'Skeletal keypoints', context: 'Full upper-body posture stream' },
      { value: '30 FPS', label: 'Capture rate', context: 'Continuous live HUD loop' },
      { value: '<15 ms', label: 'Frame latency', context: 'End-to-end processing budget' },
    ],
    caseStudyUrl: portfolioUrl('lumina.html'),
    githubUrl: 'https://github.com/DhruvKithany/Lumina-Presenter',
    placardMetric: '468 landmarks · 30 FPS',
    prototype: 'lumina',
  },
  {
    id: 'lobsim',
    name: 'LobSim: Rust Limit Order Book',
    eyebrow: 'PROJECT 05 — RUST LOB · IN DEV',
    lede: '10.6M msgs/s native, p50 100ns / p99 200ns, 98.4 KB WASM.',
    paragraph:
      'High-throughput Rust limit order book matching engine compiled to a 98.4 KB WebAssembly backtester with nanosecond-scale p50/p99 latency.',
    stats: [
      { value: '10.6M/s', label: 'Native message rate', context: 'Price-time priority book engine' },
      { value: '100 ns', label: 'Median p50 latency', context: 'Order match & insert path' },
      { value: '200 ns', label: 'Tail p99 latency', context: 'Arena-allocated price levels' },
      { value: '98.4 KB', label: 'WASM bundle size', context: 'Browser backtester target' },
    ],
    caseStudyUrl: portfolioUrl('lobsim.html'),
    inDevelopment: true,
    placardMetric: '10.6M msgs/s · p99 200ns',
    prototype: 'lobsim',
  },
  {
    id: 'nanoinfer',
    name: 'NanoInfer: C++20 GPT-2 124M',
    eyebrow: 'PROJECT 06 — GPT-2 124M RUNTIME',
    lede: '62.09 tok/s decode, 5.23x vs scalar, 50,257-token BPE.',
    paragraph:
      'From-scratch C++20 GPT-2 124M transformer inference engine using AVX2 FMA intrinsics, INT8 weight quantization, and a 50,257-token BPE tokenizer.',
    stats: [
      { value: '62.09 tok/s', label: 'Decode throughput', context: 'Single-thread AVX2 FMA kernel' },
      { value: '5.23x', label: 'Speedup vs scalar', context: 'Quantized INT8 weights' },
      { value: '50,257', label: 'BPE vocabulary size', context: 'Native C++ tokenizer' },
      { value: '124M', label: 'Parameters', context: 'Zero-dependency C++20 binary' },
    ],
    caseStudyUrl: portfolioUrl('nanoinfer.html'),
    placardMetric: 'GPT-2 124M · 62 tok/s',
    prototype: 'nanoinfer',
  },
  {
    id: 'bitcheckers',
    name: 'BitCheckers: Bitboard PVS Engine',
    eyebrow: 'PROJECT 07 — C++20 BITBOARD PVS',
    lede: '4.14M nodes/sec aggregate, 5.21M endgame, 1M-entry TT.',
    paragraph:
      'C++20 checkers engine built on 32-bit bitboards, Principal Variation Search, and a 1M-entry Zobrist transposition table sustaining 4.14M nodes/sec aggregate and 5.21M in endgame.',
    stats: [
      { value: '4.14M/s', label: 'Aggregate search speed', context: 'Nodes/sec midgame + opening' },
      { value: '5.21M/s', label: 'Endgame search speed', context: '32-bit bitwise move gen' },
      { value: '1M', label: 'Transposition entries', context: 'Zobrist hash cache table' },
      { value: 'PVS + αβ', label: 'Search algorithm', context: 'Iterative deepening C++20 engine' },
    ],
    caseStudyUrl: portfolioUrl('bitcheckers.html'),
    placardMetric: '4.14M nodes/sec',
    prototype: 'bitcheckers',
  },
  {
    id: 'defensive-predictor',
    name: 'Pre-Snap Defensive Predictor',
    eyebrow: 'PROJECT 08 — YOLOV8N · IN DEV',
    lede: '16,124 plays, 80.90% man/zone, 0.9624 mAP@0.5.',
    paragraph:
      'Pre-snap defensive scheme classifier combining YOLOv8n player detection, planar homography field projection, and LightGBM tabular classification across 16,124 plays.',
    stats: [
      { value: '16,124', label: 'Playbook dataset', context: 'Broadcast & tracking frames' },
      { value: '80.90%', label: 'Man/zone accuracy', context: 'LightGBM spatial classifier' },
      { value: '0.9624', label: 'Object detection mAP', context: 'YOLOv8n @ IoU 0.50' },
      { value: 'Homography', label: 'Field registration', context: 'Top-down yardline projection' },
    ],
    caseStudyUrl: portfolioUrl('defensivepredictor.html'),
    inDevelopment: true,
    placardMetric: '80.90% man/zone',
    prototype: 'defensive-predictor',
  },
];
