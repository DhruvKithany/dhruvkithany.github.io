import { BenchContent } from './types';
import { portfolioUrl } from './site';

export const BENCHES: Record<'cs' | 'stats' | 'math', BenchContent> = {
  cs: {
    id: 'cs',
    eyebrow: 'ABOUT // UW-MADISON',
    heading: 'I build multi-agent systems and ML pipelines.',
    paragraphs: [
      'Undergraduate researcher at UW–Madison building multi-agent systems, neural signal processing pipelines, and low-level runtime engines.',
      'Now: ML research at AEPO Lab (cochlear implants), IDiA Lab (stroke MRI), and WISCURDS (LLM proxies).',
    ],
    stats: [
      { value: '165+', label: 'eval cases' },
      { value: '6', label: 'specialist agents' },
      { value: '20/20', label: 'compliance verified' },
      { value: '~525 MIPS', label: 'throughput' },
    ],
    links: [
      {
        label: 'Read the SIRIS case study',
        href: portfolioUrl('siris.html'),
        external: true,
      },
      {
        label: 'See experience',
        href: '#/experience',
        flyTo: 'experience-shelf',
      },
    ],
  },
  stats: {
    id: 'stats',
    eyebrow: 'STATISTICS // B.S. + DATA SCIENCE CERTIFICATE',
    heading: 'Applied statistics, modeling, and probability.',
    paragraphs: [
      'B.S. Statistics and Certificate in Data Science at UW–Madison, spanning R for Statistics I & II, Data Science Modeling I & II, and Theory of Probability.',
      'Applied directly in WISCURDS research across 133,000+ data cells and 66+ datasets: 11 reproducible Quarto memos on PRCA-24 across 25+ models, plus a from-scratch exploratory factor analysis engine.',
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
    eyebrow: 'MATHEMATICS // B.S. + PROGRAMMING & COMPUTING CONCENTRATION',
    heading: 'Mathematics major with concentration in Programming and Computing.',
    paragraphs: [
      'B.S. Mathematics with concentration in Programming and Computing at UW–Madison, covering Multivariable Calculus & Linear Algebra, Discrete Mathematics, and Theory of Probability.',
      'The math surfaces directly in systems and ML work: Jacobi eigendecomposition, Horn’s Parallel Analysis, and Promax rotation in the WISCURDS EFA engine; planar homography in the Football Pre-Snap Defensive Predictor; and Representational Similarity Analysis (RSA) and manifold geometry in MindMesh.',
    ],
    coursework: [
      'Multivariable Calculus & Linear Algebra',
      'Discrete Mathematics',
      'Theory of Probability',
    ],
    links: [
      {
        label: 'WISCURDS EFA in Experience',
        href: '#/experience/wiscurds',
        flyTo: 'experience-shelf',
      },
      {
        label: 'MindMesh & Defensive Predictor',
        href: '#/projects',
        flyTo: 'projects-table',
      },
    ],
  },
};
