import { Role } from './types';

export const ROLES: Role[] = [
  {
    id: 'federated-hermes-intern',
    org: 'Federated Hermes',
    orgShort: 'FEDERATED HERMES (intern)',
    title: 'Software Developer Intern, Enterprise Architecture',
    location: 'Pittsburgh, PA',
    dates: 'May 2026 – Aug 2026',
    paragraphs: [
      'Built SIRIS, a company-wide production multi-agent RAG assistant (Copilot Studio, Azure OpenAI/GPT-5.5, Entra ID, SharePoint, Dataverse) with a router to 6 independently-grounded specialist agents and identity-scoped retrieval with zero net-new access permissions.',
      'Authored 165+ rubric evaluation cases across 5 suites with a 20/20 Compliance PoC, and built the OneView Power BI report consolidating 2,500+ governance artifacts.',
    ],
    stats: [
      { value: '165+', label: 'eval cases' },
      { value: '6', label: 'specialist agents' },
      { value: '20/20', label: 'compliance' },
      { value: '2,500+', label: 'OneView artifacts' },
      { value: '~4,000', label: 'employees' },
    ],
    links: [
      {
        label: 'Explore SIRIS architecture case study',
        href: 'https://dhruvkithany.github.io/siris.html',
        external: true,
      },
      {
        label: 'Full experience',
        href: 'https://dhruvkithany.github.io/experience.html',
        external: true,
      },
    ],
    spineColor: '#1e3a5f',
  },
  {
    id: 'aepo-lab',
    org: 'AEPO Lab, Waisman Center',
    orgShort: 'AEPO LAB',
    title: 'Undergraduate ML Researcher',
    location: 'Madison, WI',
    dates: 'Sept 2026 – Present',
    paragraphs: [
      'Built a dual-pipeline speech-masking engine in BubbleMixer combining LibriSpeech speech-in-speech masking with bubble noise and a PyTorch Dataset-compatible worker.',
      'Parallelized synthesis with asyncio and an 8-task lookahead generator, raising throughput from 1.5 to 12 files/sec at ~17 MB in-flight memory, and fit R mixed-effects models across a 10-figure deck on 16 human subjects.',
    ],
    stats: [
      { value: '12 files/s', label: 'throughput' },
      { value: '8x', label: 'speedup' },
      { value: '~17 MB', label: 'peak memory' },
      { value: '16', label: 'human subjects' },
    ],
    links: [
      {
        label: 'Full experience',
        href: 'https://dhruvkithany.github.io/experience.html',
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
    dates: 'Sept 2026 – Present',
    paragraphs: [
      'Developing MRI stroke-lesion segmentation pipelines benchmarking nnU-Net v2, SwinUNETR, and prompted SAM across ISLES 2022 and SOOP.',
      'Enforces frozen patient-level splits and a locked UW holdout, running reproducible Docker-based training on CHTC with Dice, lesion-wise F1, and HD95 evaluation.',
    ],
    stats: [
      { value: 'nnU-Net v2 & SwinUNETR', label: 'architectures' },
      { value: 'ISLES 2022 & SOOP', label: 'datasets' },
      { value: 'CHTC Docker', label: 'runtime' },
      { value: 'HD95 & Dice', label: 'metrics' },
    ],
    links: [
      {
        label: 'Full experience',
        href: 'https://dhruvkithany.github.io/experience.html',
        external: true,
      },
    ],
    spineColor: '#1f4434',
  },
  {
    id: 'farm-2-facts',
    org: 'Farm 2 Facts',
    orgShort: 'FARM 2 FACTS',
    title: 'Research Software Engineer',
    location: 'Madison, WI',
    dates: 'June 2026 – Oct 2026',
    paragraphs: [
      'Developed backend infrastructure for an open-source Ruby on Rails web application supporting 100+ specialty crop farmers across 5 states in a multi-institutional NSF/USDA consortium.',
      'Streamlined USDA grant reporting and integrated Wisconsin Mesonet weather REST APIs.',
    ],
    stats: [
      { value: '100+', label: 'farmers' },
      { value: '5', label: 'states' },
      { value: 'NSF/USDA', label: 'consortium' },
      { value: 'Mesonet', label: 'REST APIs' },
      { value: 'Ruby on Rails', label: 'stack' },
    ],
    links: [
      {
        label: 'Full experience',
        href: 'https://dhruvkithany.github.io/experience.html',
        external: true,
      },
    ],
    spineColor: '#6b5335',
  },
  {
    id: 'wiscurds',
    org: 'WISCURDS',
    orgShort: 'WISCURDS',
    title: 'Undergraduate Researcher & Chief Data Manager',
    location: 'Madison, WI',
    dates: 'Nov 2025 – Present',
    paragraphs: [
      'Chief Data Manager and Principal Architect of SurveyResponder data flows, building Python pipelines for automated cleaning, NaN auditing, and lineage receipts across 66+ datasets and 133,000+ data cells.',
      'Authored 11 reproducible Quarto memos on PRCA-24 across 25+ models and built a from-scratch JavaScript EFA engine using Jacobi eigendecomposition, Horn’s Parallel Analysis, and Promax rotation.',
    ],
    stats: [
      { value: '133,000+', label: 'data cells' },
      { value: '66+', label: 'datasets' },
      { value: '11', label: 'Quarto memos' },
      { value: '25+', label: 'LLMs evaluated' },
    ],
    links: [
      {
        label: 'Full experience',
        href: 'https://dhruvkithany.github.io/experience.html',
        external: true,
      },
    ],
    spineColor: '#2b303a',
  },
  {
    id: 'federated-hermes-shadow',
    org: 'Federated Hermes',
    orgShort: 'FEDERATED HERMES (shadow)',
    title: 'Shadow Software Developer',
    location: 'Pittsburgh, PA',
    dates: 'May 2023 – Aug 2025',
    paragraphs: [
      'Built Python FX trading simulators and LSTM equity-forecasting prototypes in TensorFlow/Keras over three consecutive summers.',
      'Conducted blockchain digital-asset management research alongside portfolio engineering teams.',
    ],
    stats: [
      { value: '3 summers', label: 'consecutive' },
      { value: 'FX', label: 'carry-trade backtesting' },
      { value: 'LSTM', label: 'forecasting' },
      { value: 'Blockchain', label: 'research' },
    ],
    links: [
      {
        label: 'Full experience',
        href: 'https://dhruvkithany.github.io/experience.html',
        external: true,
      },
    ],
    spineColor: '#39414e',
  },
];
