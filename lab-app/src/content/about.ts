import { ObjectKey, PanelLink } from './types';
import { ROLES } from './roles';
import { EDUCATION } from './education';

export interface SkillProof {
  label: string;
  objectKey: ObjectKey;
  subId?: string;
}

export interface SkillGroup {
  id: string;
  name: string;
  rackLabel: string;
  items: string[];
  tiers?: Record<string, 'Core' | 'Working' | 'Exposure'>;
  proofs?: Record<string, SkillProof>;
}

export const ABOUT = {
  eyebrow: 'ABOUT',
  heading: 'Systems engineering, statistics, and mathematics.',
  inlineStat: 'Triple B.S. in CS, Statistics & Mathematics · UW–Madison, Dec 2027',
  bio: 'I build systems software, statistical pipelines, and machine learning models across two research labs plus three research and engineering programs at UW–Madison and Federated Hermes (Triple B.S. in Computer Science, Statistics, and Mathematics, Dec 2027).',
  nowLine:
    'Work spans cochlear-implant speech masking at AEPO Lab and stroke MRI segmentation at IDiA Lab alongside WISCURDS, Farm 2 Facts, and Federated Hermes enterprise RAG; personal items remain separate along the back wall.',
  terminalIntro:
    'Undergraduate researcher at UW-Madison building multi-agent systems, neural pipelines, and C0/C++ systems.',
  terminalNow:
    'Research: AEPO Lab, IDiA Lab, WISCURDS, Farm 2 Facts. Type "help" to explore.',
  ledgerLinks: [
    {
      label: 'Computer Science — C0/C++ systems, AI & 9-term coursework',
      href: '#/cs',
      flyTo: 'cs-terminal',
    },
    {
      label: 'Statistics — modeling, experimental design & coursework',
      href: '#/stats',
      flyTo: 'stats-table',
    },
    {
      label: 'Mathematics — linear algebra, probability & coursework',
      href: '#/math',
      flyTo: 'math-chalkboard',
    },
    {
      label: `Experience — ${ROLES.length} roles (current research & internships)`,
      href: '#/experience',
      flyTo: 'experience-shelf',
    },
    {
      label: 'Research — 2 research labs + 3 engineering programs',
      href: '#/research',
      flyTo: 'research-bench',
    },
    {
      label: 'Projects — 8 engineering case studies',
      href: '#/projects',
      flyTo: 'projects-table',
    },
    {
      label: 'Reading — 20 books with reflections',
      href: '#/reading',
      flyTo: 'reading-shelf',
    },
    {
      label: 'Contact — resume PDF, email, GitHub & LinkedIn',
      href: '#/contact',
      flyTo: 'front-desk',
    },
    {
      label: 'Skills — 36 languages, ML frameworks, cloud & systems tools',
      href: '#/skills',
      flyTo: 'cs-rack',
    },
    {
      label: `Education — UW–Madison & ${EDUCATION.certifications.length} certifications`,
      href: '#/education#certs',
      flyTo: 'wall-frames',
    },
  ] as PanelLink[],
};

export const SKILLS = {
  eyebrow: 'SKILLS — 36 TOTAL',
  heading: 'Skills',
  groups: [
    {
      id: 'languages',
      name: 'Languages',
      rackLabel: 'LANGUAGES · 9',
      items: ['Python', 'C (C99/C11)', 'C++20', 'Rust', 'Java', 'JavaScript/TypeScript', 'SQL', 'R', 'Ruby'],
      tiers: {
        Python: 'Core',
        'C (C99/C11)': 'Core',
        'C++20': 'Core',
        Rust: 'Core',
        'JavaScript/TypeScript': 'Core',
        Java: 'Working',
        SQL: 'Working',
        R: 'Working',
        Ruby: 'Working',
      },
      proofs: {
        Python: { label: 'AEPO / WISCURDS', objectKey: 'research-bench', subId: 'aepo-lab' },
        'C (C99/C11)': { label: 'StackScope VM', objectKey: 'projects-table', subId: 'stackscope' },
        'C++20': { label: 'NanoInfer / BitCheckers', objectKey: 'projects-table', subId: 'nanoinfer' },
        Rust: { label: 'LobSim LOB', objectKey: 'projects-table', subId: 'lobsim' },
        'JavaScript/TypeScript': { label: 'WISCURDS EFA', objectKey: 'research-bench', subId: 'wiscurds' },
        R: { label: 'AEPO mixed-effects', objectKey: 'experience-shelf', subId: 'aepo-lab' },
        Ruby: { label: 'Farm 2 Facts', objectKey: 'experience-shelf', subId: 'farm-2-facts' },
      },
    },
    {
      id: 'frameworks',
      name: 'ML & Vision Frameworks',
      rackLabel: 'ML + FRAMEWORKS · 10',
      items: [
        'PyTorch',
        'TensorFlow/Keras',
        'nnU-Net v2',
        'SwinUNETR',
        'SAM',
        'YOLOv8n',
        'LightGBM',
        'Scikit-learn',
        'OpenCV/MediaPipe',
        'Pandas/NumPy',
      ],
      tiers: {
        PyTorch: 'Core',
        LightGBM: 'Core',
        'Scikit-learn': 'Core',
        'Pandas/NumPy': 'Core',
        'nnU-Net v2': 'Working',
        SwinUNETR: 'Working',
        YOLOv8n: 'Working',
        'OpenCV/MediaPipe': 'Working',
        'TensorFlow/Keras': 'Working',
        SAM: 'Exposure',
      },
      proofs: {
        PyTorch: { label: 'AEPO / IDiA Lab', objectKey: 'research-bench', subId: 'aepo-lab' },
        'nnU-Net v2': { label: 'IDiA Stroke MRI', objectKey: 'research-bench', subId: 'idia-lab' },
        SwinUNETR: { label: 'IDiA Stroke MRI', objectKey: 'research-bench', subId: 'idia-lab' },
        SAM: { label: 'IDiA Stroke MRI', objectKey: 'research-bench', subId: 'idia-lab' },
        YOLOv8n: { label: 'Pre-Snap Predictor', objectKey: 'projects-table', subId: 'defensive-predictor' },
        LightGBM: { label: 'Pre-Snap Predictor', objectKey: 'projects-table', subId: 'defensive-predictor' },
        'OpenCV/MediaPipe': { label: 'Lumina HUD', objectKey: 'projects-table', subId: 'lumina' },
      },
    },
    {
      id: 'cloud-data',
      name: 'Cloud & Data Platforms',
      rackLabel: 'CLOUD + DATA · 8',
      items: ['Azure', 'Azure OpenAI', 'Databricks', 'Dataverse', 'SharePoint', 'Power BI', 'Power Automate', 'MongoDB/MySQL'],
      tiers: {
        Azure: 'Core',
        'Azure OpenAI': 'Core',
        Dataverse: 'Core',
        SharePoint: 'Working',
        'Power BI': 'Working',
        Databricks: 'Exposure',
        'Power Automate': 'Exposure',
        'MongoDB/MySQL': 'Working',
      },
      proofs: {
        Azure: { label: 'SIRIS Enterprise RAG', objectKey: 'projects-table', subId: 'siris' },
        'Azure OpenAI': { label: 'SIRIS Enterprise RAG', objectKey: 'projects-table', subId: 'siris' },
        Dataverse: { label: 'SIRIS Index Quota', objectKey: 'projects-table', subId: 'siris' },
        'Power BI': { label: 'OneView Governance', objectKey: 'experience-shelf', subId: 'federated-hermes-intern' },
      },
    },
    {
      id: 'dev-tools',
      name: 'Systems & Dev Tools',
      rackLabel: 'SYSTEMS + TOOLS · 9',
      items: ['Docker (CHTC)', 'WebAssembly', 'React/Node.js', 'Ruby on Rails', 'Git/GitHub Actions', 'pytest/ASan', 'REST/Graph API', 'Copilot Studio', 'Quarto'],
      tiers: {
        'Docker (CHTC)': 'Core',
        WebAssembly: 'Core',
        'Git/GitHub Actions': 'Core',
        'Copilot Studio': 'Core',
        'React/Node.js': 'Working',
        'Ruby on Rails': 'Working',
        'pytest/ASan': 'Working',
        'REST/Graph API': 'Working',
        Quarto: 'Working',
      },
      proofs: {
        'Docker (CHTC)': { label: 'IDiA CHTC Training', objectKey: 'research-bench', subId: 'idia-lab' },
        WebAssembly: { label: 'LobSim 119.6 KB WASM', objectKey: 'projects-table', subId: 'lobsim' },
        'Copilot Studio': { label: 'SIRIS Router', objectKey: 'projects-table', subId: 'siris' },
        Quarto: { label: 'WISCURDS 11 Memos', objectKey: 'research-bench', subId: 'wiscurds' },
      },
    },
  ] as SkillGroup[],
};
