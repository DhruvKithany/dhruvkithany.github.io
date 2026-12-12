import { BenchContent } from './types';
import { portfolioUrl } from './site';

export const BENCHES: Record<'cs' | 'stats' | 'math', BenchContent> = {
  cs: {
    id: 'cs',
    eyebrow: '// COMPUTER SCIENCE · B.S.',
    heading: 'Computer Science and systems engineering.',
    paragraphs: [
      'B.S. Computer Science at UW–Madison focused on bytecode virtual machines, SIMD inference runtimes, parallel search engines, and identity-scoped enterprise RAG pipelines.',
      'Flagship implementations include StackScope (ANSI C99 VM and disassembler), NanoInfer (C++20 AVX2 GPT-2 engine), LobSim (Rust matching engine in WebAssembly), and SIRIS.',
    ],
    stats: [
      { value: '~525.3 MIPS', label: 'StackScope C0 VM' },
      { value: '62.09 tok/s', label: 'NanoInfer GPT-2' },
      { value: '10.6M/s', label: 'LobSim Rust LOB' },
      { value: '4.14M/s', label: 'BitCheckers PVS' },
    ],
    coursework: [
      'Data Structures & Algorithms',
      'Intro to Artificial Intelligence',
      'Computer Architecture & Computer Engineering',
      'CMU 15-122 Principles of Imperative Computation',
      'CMU 15-112',
    ],
    links: [
      {
        label: 'Read SIRIS case study',
        href: portfolioUrl('siris.html'),
        external: true,
      },
      {
        label: 'Inspect StackScope',
        href: '#/projects/stackscope',
        flyTo: 'projects-table',
      },
    ],
  },
  stats: {
    id: 'stats',
    eyebrow: '// STATISTICS · B.S. + DS CERT',
    heading: 'Applied statistics, modeling, and probability.',
    paragraphs: [
      'B.S. Statistics and Certificate in Data Science at UW–Madison covering linear models, mixed-effects inference, data management, and mathematical probability.',
      'Applied at WISCURDS across SurveyResponder telemetry flows and LLM behavioral benchmarks paired with a from-scratch exploratory factor analysis engine.',
    ],
    stats: [
      { value: '133,000+', label: 'data cells' },
      { value: '66+', label: 'datasets' },
      { value: '11', label: 'Quarto memos' },
      { value: '25+', label: 'LLMs evaluated' },
    ],
    coursework: [
      'R for Statistics I & II',
      'Data Science Modeling I & II',
      'Theory of Probability',
      'Data Management for Data Science',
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
    eyebrow: '// MATHEMATICS · PROG & COMPUTING',
    heading: 'Mathematics with Programming and Computing.',
    paragraphs: [
      'B.S. Mathematics concentration connecting multivariable calculus, linear algebra, discrete structures, and probability to numerical machine learning systems.',
      'Applied in Jacobi eigendecomposition and Promax rotation for WISCURDS factor analysis, planar homography in computer vision, and manifold geometry in EEG decoding.',
    ],
    coursework: [
      'Multivariable Calculus & Linear Algebra',
      'Discrete Mathematics',
      'Theory of Probability',
    ],
    links: [
      {
        label: 'WISCURDS in Experience',
        href: '#/experience/wiscurds',
        flyTo: 'experience-shelf',
      },
      {
        label: 'Projects bench',
        href: '#/projects',
        flyTo: 'projects-table',
      },
    ],
  },
};
