import { ResearchLab } from './types';
import { portfolioUrl } from './site';

export const RESEARCH_LABS: ResearchLab[] = [
  {
    id: 'aepo-lab',
    num: '01',
    name: 'AEPO Lab, Waisman Center',
    orgShort: 'AEPO LAB',
    focus: 'Auditory Encoding & Cochlear-Implant Masking',
    lede: 'Audio masking synthesis scaled 8x (1.5 -> 12 files/s, ~17 MB RAM) across 16 human subjects.',
    question:
      'How can speech-in-speech and modulated bubble-noise masking stimuli be synthesized cleanly in real time while quantifying listener sensitivity across masking conditions?',
    methods:
      'Architected a dual-pipeline synthesis engine inside BubbleMixer pairing an asynchronous asyncio generator (8-task lookahead buffer) with an R linear mixed-effects behavioral modeling workflow across masking regimes.',
    data: 'LibriSpeech spoken-word utterances composited with multi-talker bubble-noise maskers evaluated across 16 human study subjects.',
    model:
      'PyTorch Dataset-compatible streaming audio worker coupled with linear mixed-effects statistical models summarizing subject sensitivity across a 10-figure study deck.',
    evaluation:
      'Measured disk-and-memory synthesis rate (files/sec), resident memory ceiling under concurrent streaming, and mixed-effects regression across human perceptual trials.',
    results:
      'Raised synthesis throughput 8x from 1.5 to 12 files/sec while keeping peak in-flight memory capped near ~17 MB across all 16 human subjects.',
    artifacts: [
      {
        label: 'Role & dates in Experience',
        href: '#/experience/aepo-lab',
        flyTo: 'experience-shelf',
      },
      {
        label: 'Full experience ledger',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    status: 'Ongoing research',
    limitations:
      'Human behavioral cohort currently covers 16 subjects in laboratory masking protocols; broader cross-site cochlear-implant clinical calibration stays outside this dataset.',
    experienceRoleId: 'aepo-lab',
  },
  {
    id: 'idia-lab',
    num: '02',
    name: 'IDiA Lab for Precision Medicine',
    orgShort: 'IDIA LAB',
    focus: 'Clinical Stroke MRI Lesion Segmentation',
    lede: 'Acute stroke MRI segmentation comparing nnU-Net v2, SwinUNETR & SAM on frozen ISLES 2022 + SOOP splits.',
    question:
      'How do convolutional, transformer-hybrid, and prompted foundation segmentation architectures compare on acute stroke lesion MRI under strict zero-leakage patient splits?',
    methods:
      'Built automated 3D volumetric preprocessing and containerized Docker training runs on the UW Center for High Throughput Computing (CHTC) enforcing locked patient-level train/validation/holdout separation.',
    data: 'ISLES 2022 and SOOP multi-modal acute stroke MRI cohorts plus a locked internal UW clinical holdout set.',
    model: 'Benchmarking nnU-Net v2, SwinUNETR, and prompted SAM across shared preprocessing and volumetric patch schedules.',
    evaluation:
      'Evaluated on frozen patient splits using volumetric Dice similarity, lesion-wise F1 detection, and 95th-percentile Hausdorff boundary distance (HD95).',
    results:
      'Established reproducible CHTC container baselines across ISLES 2022 and SOOP with holdout verification active against the locked UW clinical set.',
    artifacts: [
      {
        label: 'Role & dates in Experience',
        href: '#/experience/idia-lab',
        flyTo: 'experience-shelf',
      },
      {
        label: 'Full experience ledger',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    status: 'Ongoing research',
    limitations:
      'Locked internal UW holdout sample size is fixed by clinical intake; aggregated multi-cohort metric tables wait on completion of the unified holdout run.',
    experienceRoleId: 'idia-lab',
  },
  {
    id: 'wiscurds',
    num: '03',
    name: 'WISCURDS — SurveyResponder',
    orgShort: 'WISCURDS',
    focus: 'LLM Psychometric Proxy Bias & Lineage',
    lede: 'Audited 66+ datasets (133,000+ cells, 4,700+ responses, 25+ LLMs) with custom Jacobi/Promax EFA and 11 Quarto memos.',
    question:
      'Do simulated LLM respondents preserve human latent factor structures and construct validity (PRCA-24), and how do factor distortions shift across model families?',
    methods:
      'Key Data Manager and sole Principal Architect of SurveyResponder data flows: automated Python cleaning, NaN auditing, lineage receipts, paired with a from-scratch JavaScript exploratory factor analysis engine (Jacobi eigendecomposition, Horn Parallel Analysis, Promax oblique rotation).',
    data: '66+ empirical and simulated survey datasets totaling 133,000+ audited data cells and 4,700+ survey responses across 25+ evaluated LLMs.',
    model:
      'Linear latent-factor extraction via Jacobi eigendecomposition, empirical Horn Parallel Analysis rank selection, and Promax oblique factor rotation.',
    evaluation:
      'Factor retention stability, cross-loading separation, missingness/lineage audit pass rate, and PRCA-24 variance alignment across 25+ language models.',
    results:
      'Governed 66+ datasets, 133,000+ cells, and 4,700+ responses across 25+ LLMs; synthesized findings across 11 reproducible Quarto research memos.',
    artifacts: [
      {
        label: 'Role & dates in Experience',
        href: '#/experience/wiscurds',
        flyTo: 'experience-shelf',
      },
      {
        label: 'Mathematics chalkboard numerical notes',
        href: '#/math',
        flyTo: 'math-chalkboard',
      },
      {
        label: 'Full experience ledger',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    status: 'Ongoing research',
    limitations:
      'LLM silicon proxies reflect prompting framing and training-corpus priors rather than longitudinal variance in live human communication cohorts.',
    experienceRoleId: 'wiscurds',
  },
  {
    id: 'farm-2-facts',
    num: '04',
    name: 'Farm 2 Facts',
    orgShort: 'FARM 2 FACTS',
    focus: 'NSF/USDA Consortium Agronomic Telemetry',
    lede: 'Standardized USDA grant export workflows and Wisconsin Mesonet weather REST APIs across 100+ growers in 5 states.',
    question:
      'How can diverse multi-state specialty crop grower metrics and live weather station feeds be normalized into standardized USDA federal grant workflows?',
    methods:
      'Developed open-source Ruby on Rails relational schema extensions, automated multi-state USDA grant export pipelines, and asynchronous Wisconsin Mesonet REST weather ingest adapters.',
    data: 'Operational farm-gate sales, survey, and weather records spanning 100+ specialty crop farmers across 5 partner consortium states.',
    model:
      'Relational Ruby on Rails survey and spatial weather synchronization tables tuned for non-technical grower reporting.',
    evaluation:
      'End-to-end USDA grant export schema verification and REST telemetry synchronization checks across state deployments.',
    results:
      'Shipped production backend infrastructure and Wisconsin Mesonet weather APIs serving 100+ farmers across 5 partner states.',
    artifacts: [
      {
        label: 'Role & dates in Experience',
        href: '#/experience/farm-2-facts',
        flyTo: 'experience-shelf',
      },
      {
        label: 'Full experience ledger',
        href: portfolioUrl('experience.html'),
        external: true,
      },
    ],
    status: 'Completed (Jun 2026 – Oct 2026)',
    limitations:
      'Delivery focused on open-source consortium software and grant reporting schemas rather than causal yield intervention experiments.',
    experienceRoleId: 'farm-2-facts',
  },
  {
    id: 'siris',
    num: '05',
    name: 'SIRIS — Zero-Trust Enterprise RAG',
    orgShort: 'SIRIS',
    focus: 'Identity-Scoped Multi-Agent Retrieval',
    lede: '165+ rubric cases across 5 suites (100 Master ARB · 20 Compliance · 45+ Access/Refusal/Grounding) with 20/20 compliance & 0 standing privileges.',
    question:
      'Can a multi-agent RAG router synthesize across six restricted corporate governance libraries without introducing net-new permissions or privilege escalation?',
    methods:
      'Built an intent router dispatching user queries to six isolated domain specialist agents in Copilot Studio backed by Azure OpenAI/GPT-5.5, executing retrieval under delegated Microsoft Entra ID tokens via Dataverse, SharePoint, and Microsoft Graph.',
    data: '6 isolated corporate SharePoint governance document libraries, Dataverse tables, and 2,500+ OneView artifacts across ~4,000 employees.',
    model:
      'Deterministic intent classification + 6 domain specialist RAG pipelines with per-user ACL enforcement and a dedicated Compliance PoC auditor agent.',
    evaluation:
      '5-suite CSV rubric harness totaling 165+ test cases: Master ARB (100), Compliance PoC (20), plus 3 Access, Refusal, and Grounding suites (45+).',
    results:
      'Passed 20/20 on the enterprise Compliance PoC security audit with zero standing AI privileges and 165+ verified checks across all 5 CSV suites.',
    artifacts: [
      {
        label: 'Role & dates in Experience',
        href: '#/experience/federated-hermes-intern',
        flyTo: 'experience-shelf',
      },
      {
        label: 'SIRIS in Projects',
        href: '#/projects/siris',
        flyTo: 'projects-table',
      },
      {
        label: 'Read SIRIS architecture case study',
        href: portfolioUrl('siris.html'),
        external: true,
      },
    ],
    status: 'Production (Summer 2026)',
    limitations:
      'Deployed inside Federated Hermes tenant boundaries; proprietary document corpora and live Entra credentials cannot be published externally.',
    experienceRoleId: 'federated-hermes-intern',
  },
];
