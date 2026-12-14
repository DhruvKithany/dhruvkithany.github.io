import { BenchContent } from './types';
import { portfolioUrl } from './site';

export const BENCHES: Record<'cs' | 'stats' | 'math', BenchContent> = {
  cs: {
    id: 'cs',
    eyebrow: 'CS — BENCH 02',
    heading: 'Systems, runtimes, and AI pipelines.',
    paragraphs: [
      'B.S. Computer Science at UW–Madison focused on bytecode VMs, SIMD transformer inference, parallel search engines, and identity-scoped RAG pipelines.',
      'Key systems: StackScope (ANSI C99 VM), NanoInfer (C++20 AVX2 GPT-2 124M engine), LobSim (Rust matching engine), and SIRIS.',
    ],
    stats: [
      { value: '~525 MIPS', label: 'StackScope C0 VM', context: '45 opcodes, ANSI C99 runtime' },
      { value: '62.1 tok/s', label: 'NanoInfer GPT-2 124M', context: '5.23x vs scalar, INT8 AVX2 FMA' },
      { value: '10.6M/s', label: 'LobSim limit order book', context: 'Rust native msgs/sec, 98.4 KB WASM' },
      { value: '4.14M/s', label: 'BitCheckers PVS engine', context: '32-bit bitboards, 1M-entry TT' },
    ],
    courseLedger: [
      {
        term: 'PRIOR',
        courses: [
          { code: 'COMP SCI 200', title: 'Programming I' },
          { code: 'COMP SCI 102', title: 'Introduction to Computing' },
          { code: 'CMU 15-122', title: 'Principles of Imperative Computation' },
          { code: 'CMU 15-112', title: 'Fundamentals of Programming' },
        ],
      },
      { term: "FALL '25", courses: [{ code: 'COMP SCI 300', title: 'Programming II' }] },
      { term: "SPRING '26", courses: [{ code: 'COMP SCI 400', title: 'Programming III' }] },
      {
        term: "SUMMER '26",
        courses: [
          { code: 'CS/ECE 252', title: 'Computer Engineering' },
          { code: 'CS 240', title: 'Discrete Mathematics' },
        ],
      },
      {
        term: "FALL '26",
        note: 'completed',
        courses: [
          { code: 'COMP SCI 540', title: 'Artificial Intelligence' },
          { code: 'COMP SCI 574', title: 'Data Management for Data Science' },
        ],
      },
      { term: "SPRING '27", note: 'planned', courses: [{ code: 'COMP SCI 577', title: 'Algorithms' }] },
      {
        term: "SUMMER '27",
        note: 'planned',
        courses: [
          { code: 'COMP SCI 354', title: 'Machine Organization & Programming' },
          { code: 'COMP SCI 435', title: 'Cryptography' },
        ],
      },
      { term: "FALL '27", note: 'planned', courses: [{ code: 'COMP SCI 506', title: 'Software Engineering' }] },
    ],
    links: [
      {
        label: 'Read SIRIS case study',
        href: portfolioUrl('siris.html'),
        external: true,
      },
      {
        label: 'Inspect StackScope on prototype table',
        href: '#/projects/stackscope',
        flyTo: 'projects-table',
      },
    ],
  },
  stats: {
    id: 'stats',
    eyebrow: 'STATISTICS — BENCH 03',
    heading: 'Statistical modeling and probability.',
    paragraphs: [
      'B.S. Statistics and Data Science Certificate covering statistical modeling, experimental design, stochastic processes, and R computation.',
      'Applied at WISCURDS across SurveyResponder pipelines and LLM behavioral benchmarks with an exploratory factor analysis engine.',
    ],
    stats: [
      { value: '133,000+', label: 'Audited data cells', context: 'WISCURDS SurveyResponder lineage' },
      { value: '66+', label: 'Curated datasets', context: 'Automated NaN & schema validation' },
      { value: '11', label: 'Quarto research memos', context: 'PRCA-24 evaluation studies' },
      { value: '25+', label: 'LLMs benchmarked', context: 'Multi-model psychometric runs' },
    ],
    courseLedger: [
      { term: 'PRIOR', courses: [{ code: 'STAT 301', title: 'Intro Statistical Methods' }] },
      { term: "FALL '25", courses: [{ code: 'STAT 240', title: 'Data Science Modeling I' }] },
      {
        term: "SPRING '26",
        courses: [
          { code: 'STAT 340', title: 'Data Science Modeling II' },
          { code: 'STAT 303', title: 'R for Statistics I' },
        ],
      },
      { term: "FALL '26", note: 'completed', courses: [{ code: 'MATH 431', title: 'Theory of Probability' }] },
      {
        term: "SPRING '27",
        note: 'planned',
        courses: [
          { code: 'STAT 451', title: 'Machine Learning' },
          { code: 'STAT 475', title: 'Combinatorics' },
          { code: 'STAT 310', title: 'Probability & Math Statistics II' },
        ],
      },
      {
        term: "FALL '27",
        note: 'planned',
        courses: [
          { code: 'STAT 632', title: 'Stochastic Processes' },
          { code: 'STAT 471', title: 'Computational Statistics' },
          { code: 'STAT 436', title: 'Statistical Data Visualization' },
          { code: 'STAT 424', title: 'Experimental Design' },
        ],
      },
    ],
    links: [
      {
        label: 'WISCURDS in Experience',
        href: '#/experience/wiscurds',
        flyTo: 'experience-shelf',
      },
    ],
  },
  math: {
    id: 'math',
    eyebrow: 'MATHEMATICS — BENCH 04',
    heading: 'Mathematics and numerical computing.',
    paragraphs: [
      'B.S. Mathematics (Programming & Computing) connecting linear algebra, multivariable calculus, combinatorics, and probability to ML algorithms.',
      'Applied in Jacobi eigendecomposition and Promax rotation for factor analysis, planar homography in vision, and EEG manifold geometry.',
    ],
    courseLedger: [
      {
        term: 'PRIOR',
        courses: [
          { code: 'MATH 221', title: 'Calculus & Analytic Geometry 1' },
          { code: 'MATH 222', title: 'Calculus & Analytic Geometry 2' },
        ],
      },
      { term: "FALL '25", courses: [{ code: 'MATH 375', title: 'Multi-Variable Calc & Linear Algebra' }] },
      { term: "SPRING '26", courses: [{ code: 'MATH 376', title: 'Multi-Variable Calc & Diff Eq' }] },
      { term: "SUMMER '26", courses: [{ code: 'CS 240', title: 'Discrete Mathematics' }] },
      { term: "FALL '26", note: 'completed', courses: [{ code: 'MATH 431', title: 'Theory of Probability' }] },
      { term: "SPRING '27", note: 'planned', courses: [{ code: 'STAT 475', title: 'Combinatorics' }] },
      { term: "FALL '27", note: 'planned', courses: [{ code: 'MATH 535', title: 'Mathematical Methods in Data Science' }] },
    ],
    links: [
      {
        label: 'WISCURDS EFA in Experience',
        href: '#/experience/wiscurds',
        flyTo: 'experience-shelf',
      },
      {
        label: 'MindMesh EEG geometry',
        href: '#/projects/mindmesh',
        flyTo: 'projects-table',
      },
      {
        label: 'Defensive Predictor homography',
        href: '#/projects/defensive-predictor',
        flyTo: 'projects-table',
      },
    ],
  },
};
