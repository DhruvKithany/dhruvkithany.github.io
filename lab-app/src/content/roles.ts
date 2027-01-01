import { Role } from './types';
import { portfolioUrl } from './site';

// Ordered with Current (Present) university research first, followed chronologically by completed internships/roles
export const ROLES: Role[] = [
  {
    id: 'aepo-lab',
    org: 'AEPO Lab, Waisman Center',
    orgShort: 'AEPO LAB',
    title: 'Undergraduate ML Researcher',
    location: 'Madison, WI',
    dates: 'Sep 2026 – Present',
    lede: '8x synthesis throughput (1.5 -> 12 files/s) at ~17 MB peak RAM across 16 human subjects.',
    paragraphs: [
      'Built a dual-pipeline speech-masking engine in BubbleMixer combining LibriSpeech speech-in-speech masking with bubble noise and a PyTorch Dataset-compatible worker.',
      'Parallelized synthesis with asyncio and an 8-task lookahead generator (up from 1.5 files/s baseline) and fit R mixed-effects models across a 10-figure study deck.',
    ],
    stats: [
      { value: '12 files/s', label: 'Synthesis throughput', context: 'asyncio + 8-task lookahead pipeline' },
      { value: '8x', label: 'Pipeline speedup', context: 'Up from 1.5 files/s baseline' },
      { value: '~17 MB', label: 'Peak memory footprint', context: 'Streaming PyTorch Dataset worker' },
      { value: '16', label: 'Human study subjects', context: 'R mixed-effects modeling cohort' },
    ],
    links: [
      {
        label: 'Full experience',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    spineColor: '#5b2333',
  },
  {
    id: 'idia-lab',
    org: 'IDiA Lab for Precision Medicine',
    orgShort: 'IDIA LAB',
    title: 'Undergraduate ML Researcher',
    location: 'Madison, WI',
    dates: 'Sep 2026 – Present',
    lede: 'Containerized nnU-Net v2, SwinUNETR & prompted SAM stroke MRI baselines on CHTC with locked patient splits.',
    paragraphs: [
      'Developing MRI stroke-lesion segmentation pipelines benchmarking nnU-Net v2, SwinUNETR, and prompted SAM across ISLES 2022 and SOOP.',
      'Enforces frozen patient-level splits and a locked UW holdout, running reproducible Docker-based training on CHTC with Dice, lesion-wise F1, and HD95 evaluation.',
    ],
    stats: [
      { value: 'nnU-Net v2', label: 'Primary baseline', context: 'Benchmarked vs SwinUNETR & SAM' },
      { value: 'ISLES + SOOP', label: 'Evaluation datasets', context: 'Frozen patient-level splits' },
      { value: 'CHTC Docker', label: 'Compute runtime', context: 'Locked UW clinical holdout' },
      { value: 'Dice & HD95', label: 'Validation metrics', context: 'Plus lesion-wise F1 scoring' },
    ],
    links: [
      {
        label: 'Full experience',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    spineColor: '#1f4434',
  },
  {
    id: 'wiscurds',
    org: 'WISCURDS',
    orgShort: 'WISCURDS',
    title: 'Chief Data Manager & Principal Architect',
    location: 'Madison, WI',
    dates: 'Nov 2025 – Present',
    lede: 'Governed 133,000+ cells across 66+ datasets & 25+ LLMs; authored 11 Quarto memos and a JS EFA engine.',
    paragraphs: [
      'Chief Data Manager and Principal Architect of SurveyResponder data flows, building Python pipelines for automated cleaning, NaN auditing, and lineage receipts.',
      'Authored reproducible Quarto evaluation memos on PRCA-24 and built a JavaScript EFA engine using Jacobi eigendecomposition, Horn’s Parallel Analysis, and Promax rotation.',
    ],
    stats: [
      { value: '133,000+', label: 'Audited data cells', context: 'SurveyResponder Python lineage' },
      { value: '66+', label: 'Curated datasets', context: 'Automated NaN & schema receipts' },
      { value: '11', label: 'Quarto memos', context: 'PRCA-24 statistical evaluations' },
      { value: '25+', label: 'Evaluated LLMs', context: 'From-scratch JS EFA + Promax' },
    ],
    links: [
      {
        label: 'Full experience',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    spineColor: '#2b303a',
  },
  {
    id: 'farm-2-facts',
    org: 'Farm 2 Facts',
    orgShort: 'FARM 2 FACTS',
    title: 'Research Software Engineer',
    location: 'Madison, WI',
    dates: 'Jun 2026 – Oct 2026',
    lede: 'Shipped Rails backend infrastructure & Mesonet weather REST ingest serving 100+ growers across 5 states.',
    paragraphs: [
      'Developed backend infrastructure for an open-source Ruby on Rails web platform serving specialty crop growers across an NSF/USDA multi-institutional consortium.',
      'Streamlined USDA grant reporting workflows and integrated Wisconsin Mesonet weather REST APIs.',
    ],
    stats: [
      { value: '100+', label: 'Specialty crop growers', context: 'Open-source Ruby on Rails platform' },
      { value: '5', label: 'Partner states', context: 'NSF / USDA multi-university consortium' },
      { value: 'Mesonet', label: 'REST telemetry API', context: 'Automated UW weather ingest' },
      { value: 'Rails', label: 'Backend stack', context: 'Grant reporting workflows' },
    ],
    links: [
      {
        label: 'Full experience',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    spineColor: '#6b5335',
  },
  {
    id: 'federated-hermes-intern',
    org: 'Federated Hermes',
    orgShort: 'HERMES · INTERN',
    title: 'Software Developer Intern, Enterprise Architecture',
    location: 'Pittsburgh, PA',
    dates: 'May 2026 – Aug 2026',
    lede: 'Deployed SIRIS production RAG across ~4,000 employees (6 specialists, 165+ eval cases, 20/20 compliance, 0 standing privileges).',
    paragraphs: [
      'Built SIRIS, a production multi-agent RAG assistant (Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, Dataverse) routing queries to isolated specialist agents with zero net-new access permissions.',
      'Authored rubric evaluations across five suites for enterprise compliance governance, alongside the OneView Power BI report across ~4,000 employees.',
    ],
    stats: [
      { value: '165+', label: 'Rubric eval cases', context: 'Across 5 enterprise compliance suites' },
      { value: '6', label: 'Specialist agents', context: 'Isolated Microsoft Entra ID retrieval' },
      { value: '20/20', label: 'Compliance validation', context: 'Zero net-new permissions' },
      { value: '2,500+', label: 'OneView artifacts', context: 'Governance report across ~4,000 employees' },
    ],
    links: [
      {
        label: 'Explore SIRIS architecture case study',
        href: portfolioUrl('siris.html'),
        external: true,
      },
      {
        label: 'Full experience',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    spineColor: '#1e3a5f',
  },
  {
    id: 'federated-hermes-shadow',
    org: 'Federated Hermes',
    orgShort: 'HERMES · SHADOW',
    title: 'Shadow Software Developer',
    location: 'Pittsburgh, PA',
    dates: 'May 2023 – Aug 2025',
    lede: 'Built Python FX carry-trade simulators and TensorFlow/Keras LSTM models over 3 consecutive summers.',
    paragraphs: [
      'Built Python FX trading simulators and LSTM equity-forecasting models in TensorFlow/Keras over three consecutive summers.',
      'Conducted blockchain digital-asset management research alongside portfolio engineering teams.',
    ],
    stats: [
      { value: '3 summers', label: 'Tenure', context: 'Consecutive Pittsburgh rotations' },
      { value: 'FX sim', label: 'Carry-trade backtesting', context: 'Python simulation models' },
      { value: 'LSTM', label: 'Equity forecasting', context: 'TensorFlow / Keras models' },
      { value: 'Digital assets', label: 'Blockchain research', context: 'Portfolio engineering workflows' },
    ],
    links: [
      {
        label: 'Full experience',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    spineColor: '#39414e',
  },
];
