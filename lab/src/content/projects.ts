import { Project } from './types';
import { portfolioUrl } from './site';

export const PROJECTS: Project[] = [
  {
    id: 'siris',
    name: 'SIRIS: Production Multi-Agent RAG Assistant',
    eyebrow: 'SYSTEM CASE STUDY / PUBLISHED COMPANY-WIDE / ENTERPRISE ARCHITECTURE',
    lede: 'router + 6 specialists + Compliance PoC agent, 6 SharePoint libraries, 0 standing AI privileges, 165+ eval cases / 5 suites, 20/20 compliance.',
    paragraph:
      'Company-wide production multi-agent RAG assistant built on Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, and Dataverse with identity-scoped retrieval and zero net-new access permissions.',
    stats: [
      { value: '6', label: 'specialist agents' },
      { value: '0', label: 'standing AI privileges' },
      { value: '165+', label: 'eval cases / 5 suites' },
      { value: '20/20', label: 'compliance PoC' },
    ],
    caseStudyUrl: portfolioUrl('siris.html'),
    placardMetric: '6 specialist agents · 20/20 compliance',
    prototype: 'siris',
  },
  {
    id: 'stackscope',
    name: 'StackScope: C0 Bytecode VM & Visualizer',
    eyebrow: 'SYSTEMS ARCHITECTURE // ANSI C99 // BYTECODE RUNTIME',
    lede: '~525.3 MIPS, 45 opcodes, 96.4% coverage, 48/48 tests.',
    paragraph:
      'Stack-based C0 bytecode virtual machine in ANSI C implementing 45 opcodes, call frames, bounds-checked heap arrays, and trap handling, paired with a Python compiler/disassembler and time-travel web visualizer.',
    stats: [
      { value: '~525.3 MIPS', label: 'throughput' },
      { value: '45', label: 'opcodes' },
      { value: '96.4%', label: 'line coverage' },
      { value: '48/48', label: 'automated tests' },
    ],
    caseStudyUrl: portfolioUrl('stackscope.html'),
    githubUrl: 'https://github.com/DhruvKithany/StackScope',
    demoUrl: portfolioUrl('StackScope/'),
    placardMetric: '~525 MIPS · 45 opcodes',
    prototype: 'stackscope',
  },
  {
    id: 'mindmesh',
    name: 'MindMesh: EEG Emotion Decoding Pipeline',
    eyebrow: 'COMPUTATIONAL NEUROENGINEERING // GEOMETRIC ML // EEGEMOTIONS-27',
    lede: '27 emotions, 88 subjects, 11,000+ trials, 30.83% Top-1 (8x chance), 79.83% Top-5.',
    paragraph:
      'End-to-end EEG emotion decoding pipeline across 27 fine-grained classes, 88 subjects, and 11,000+ trials with strict subject-disjoint evaluation and geometric ML / manifold analysis.',
    stats: [
      { value: '27', label: 'emotion classes' },
      { value: '88', label: 'subjects' },
      { value: '30.83%', label: 'Top-1 (8x chance)' },
      { value: '79.83%', label: 'Top-5 accuracy' },
    ],
    caseStudyUrl: portfolioUrl('mindmesh.html'),
    githubUrl: 'https://github.com/DhruvKithany/MindMesh',
    placardMetric: '27 emotions · 30.83% Top-1',
    prototype: 'mindmesh',
  },
  {
    id: 'lumina',
    name: 'Lumina: Real-Time Presentation Coaching HUD',
    eyebrow: 'AFFECTIVE COMPUTING // COMPUTER VISION // PYQT6 HUD',
    lede: '468 facial + 33 skeletal landmarks, 30 FPS, sub-15ms latency.',
    paragraph:
      'Real-time computer vision and speech coaching HUD tracking 468 facial and 33 skeletal landmarks at 30 FPS with sub-15ms latency and live pause-triggered Q&A probing.',
    stats: [
      { value: '468', label: 'facial landmarks' },
      { value: '33', label: 'skeletal landmarks' },
      { value: '30 FPS', label: 'capture rate' },
      { value: 'sub-15ms', label: 'latency' },
    ],
    caseStudyUrl: portfolioUrl('lumina.html'),
    githubUrl: 'https://github.com/DhruvKithany/Lumina-Presenter',
    placardMetric: '468 landmarks · 30 FPS',
    prototype: 'lumina',
  },
  {
    id: 'lobsim',
    name: 'LobSim: Rust Limit Order Book & WASM Backtester',
    eyebrow: 'SYSTEMS & MARKET MICROSTRUCTURE // RUST // WEBASSEMBLY // IN DEVELOPMENT',
    lede: '10.6M msgs/s native, p50 100ns / p99 200ns, 98.4 KB WASM.',
    paragraph:
      'High-throughput Rust limit order book matching engine compiled to a 98.4 KB WebAssembly backtester with nanosecond-scale p50/p99 latency.',
    stats: [
      { value: '10.6M/s', label: 'msgs/s native' },
      { value: '100ns', label: 'p50 latency' },
      { value: '200ns', label: 'p99 latency' },
      { value: '98.4 KB', label: 'WASM bundle' },
    ],
    caseStudyUrl: portfolioUrl('lobsim.html'),
    inDevelopment: true,
    placardMetric: '10.6M msgs/s · p99 200ns',
    prototype: 'lobsim',
  },
  {
    id: 'nanoinfer',
    name: 'NanoInfer: C++20 GPT-2 124M Inference Engine',
    eyebrow: 'SYSTEMS & ML RUNTIME // C++20 // AVX2 FMA // INT8 QUANTIZATION',
    lede: '62.09 tok/s decode, 5.23x vs scalar, 50,257-token BPE.',
    paragraph:
      'From-scratch C++20 GPT-2 124M transformer inference engine using AVX2 FMA intrinsics, INT8 weight quantization, and a 50,257-token BPE tokenizer.',
    stats: [
      { value: '62.09', label: 'tok/s decode' },
      { value: '5.23x', label: 'vs scalar' },
      { value: '50,257', label: 'BPE tokens' },
      { value: 'INT8', label: 'AVX2 FMA' },
    ],
    caseStudyUrl: portfolioUrl('nanoinfer.html'),
    placardMetric: 'GPT-2 124M · 62 tok/s',
    prototype: 'nanoinfer',
  },
  {
    id: 'bitcheckers',
    name: 'BitCheckers: 32-Square Bitboard PVS Engine',
    eyebrow: 'GAME ENGINE & SEARCH // C++20 // 32-BIT BITBOARDS // PVS + ZOBRIST TT',
    lede: '4.14M nodes/sec aggregate, 5.21M endgame, 1M-entry TT.',
    paragraph:
      'C++20 checkers engine built on 32-bit bitboards, Principal Variation Search, and a 1M-entry Zobrist transposition table sustaining 4.14M nodes/sec aggregate and 5.21M in endgame.',
    stats: [
      { value: '4.14M/s', label: 'nodes/sec aggregate' },
      { value: '5.21M/s', label: 'endgame nodes/sec' },
      { value: '1M-entry', label: 'Zobrist TT' },
      { value: '32-bit', label: 'bitboards' },
    ],
    caseStudyUrl: portfolioUrl('bitcheckers.html'),
    placardMetric: '4.14M nodes/sec',
    prototype: 'bitcheckers',
  },
  {
    id: 'defensive-predictor',
    name: 'Football Pre-Snap Defensive Predictor',
    eyebrow: 'COMPUTER VISION & TABULAR ML // YOLOV8N // LIGHTGBM // IN DEVELOPMENT',
    lede: '16,124 plays, 80.90% man/zone, 0.9624 mAP@0.5.',
    paragraph:
      'Pre-snap defensive scheme classifier combining YOLOv8n player detection, planar homography field projection, and LightGBM tabular classification across 16,124 plays.',
    stats: [
      { value: '16,124', label: 'plays' },
      { value: '80.90%', label: 'man/zone accuracy' },
      { value: '0.9624', label: 'mAP@0.5' },
      { value: 'YOLOv8n', label: '+ LightGBM' },
    ],
    caseStudyUrl: portfolioUrl('defensivepredictor.html'),
    inDevelopment: true,
    placardMetric: '80.90% man/zone',
    prototype: 'defensive-predictor',
  },
];
