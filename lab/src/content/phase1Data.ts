import { AccentKey, ObjectKey } from './types';

// Phase 1 greybox placeholder data — headings & counts strictly from Section 11
export interface Phase1PanelData {
  objectKey: ObjectKey;
  eyebrow: string;
  heading: string;
  accent: AccentKey;
  body: string;
  note: string;
}

export const PHASE1_COUNTS = {
  notebooks: 6,
  prototypes: 8,
  reflections: 20,
};

export const PHASE1_NOTEBOOK_LABELS = [
  { id: 'fh-intern', orgShort: 'FEDERATED HERMES (intern)', color: '#1e3a5f' },
  { id: 'aepo', orgShort: 'AEPO LAB', color: '#5b2333' },
  { id: 'idia', orgShort: 'IDIA LAB', color: '#1f4434' },
  { id: 'f2f', orgShort: 'FARM 2 FACTS', color: '#6b5335' },
  { id: 'wiscurds', orgShort: 'WISCURDS', color: '#2b303a' },
  { id: 'fh-shadow', orgShort: 'FEDERATED HERMES (shadow)', color: '#39414e' },
];

export const PHASE1_PROTOTYPE_LABELS = [
  { id: 'siris', name: 'SIRIS', metric: '6 specialist agents · 20/20 compliance' },
  { id: 'stackscope', name: 'StackScope', metric: '~525 MIPS · 45 opcodes' },
  { id: 'mindmesh', name: 'MindMesh', metric: '27 emotions · 30.83% Top-1' },
  { id: 'lumina', name: 'Lumina', metric: '468 landmarks · 30 FPS' },
  { id: 'lobsim', name: 'LobSim', metric: '10.6M msgs/s · p99 200ns' },
  { id: 'nanoinfer', name: 'NanoInfer', metric: 'GPT-2 124M · 62 tok/s' },
  { id: 'bitcheckers', name: 'BitCheckers', metric: '4.14M nodes/sec' },
  { id: 'defensive-predictor', name: 'Defensive Predictor', metric: '80.90% man/zone' },
];

export const PHASE1_BOOK_SPINES = [
  { title: 'Monte Cristo', color: '#2c3e50' },
  { title: 'Frankenstein', color: '#3f4d3b' },
  { title: 'Dickinson', color: '#4c3b4d' },
  { title: 'Kafka', color: '#3a3532' },
  { title: 'Hamlet', color: '#522b29' },
  { title: 'Bishop', color: '#2f4550' },
  { title: 'Scarlet Letter', color: '#5c2c2c' },
  { title: 'Gatsby', color: '#2d4739' },
  { title: 'Whitman', color: '#4e4438' },
  { title: 'Miller', color: '#363b48' },
  { title: 'Twain', color: '#594a3c' },
  { title: 'Dostoevsky', color: '#312c38' },
  { title: 'Emerson', color: '#2c423b' },
  { title: 'Irving', color: '#46382e' },
  { title: 'Bradbury', color: '#5a3928' },
  { title: 'Crucible', color: '#383842' },
  { title: 'Thoreau', color: '#2f4838' },
  { title: 'Camus', color: '#414756' },
  { title: 'Caesar', color: '#4f3232' },
  { title: '1984', color: '#27292e' },
];

export const PHASE1_PANELS: Record<ObjectKey, Phase1PanelData> = {
  'cs-terminal': {
    objectKey: 'cs-terminal',
    eyebrow: 'ABOUT // UW-MADISON',
    heading: 'I build multi-agent systems and ML pipelines.',
    accent: 'cs',
    body: 'Phase 1 greybox placeholder. Full bio, live terminal text, and stat strip will be wired from Section 11 in Phase 2.',
    note: 'CS bench — terminal monitor.',
  },
  'cs-rack': {
    objectKey: 'cs-rack',
    eyebrow: 'TECHNICAL SKILLS // TOOLING',
    heading: 'Languages, Frameworks, Cloud & Dev Tools.',
    accent: 'cs',
    body: 'Phase 1 greybox placeholder. Four grouped skill lists from Section 11.6 will be wired in Phase 2.',
    note: 'CS bench — machine rack.',
  },
  'cs-stool': {
    objectKey: 'cs-stool',
    eyebrow: 'SEATED MODE // CS BENCH',
    heading: 'Seated at the terminal.',
    accent: 'cs',
    body: 'Press Escape to stand back up and return to the CS bench preset.',
    note: 'CS bench — stool.',
  },
  'stats-table': {
    objectKey: 'stats-table',
    eyebrow: 'STATISTICS // B.S. + DATA SCIENCE CERTIFICATE',
    heading: 'Applied statistics, modeling, and probability.',
    accent: 'stats',
    body: 'Phase 1 greybox placeholder. Statistics major, Data Science certificate, and WISCURDS applied statistics work will be wired in Phase 2.',
    note: 'Stats bench — drafting table & plotter.',
  },
  'math-chalkboard': {
    objectKey: 'math-chalkboard',
    eyebrow: 'MATHEMATICS // B.S. + PROGRAMMING & COMPUTING CONCENTRATION',
    heading: 'Mathematics major with concentration in Programming and Computing.',
    accent: 'math',
    body: 'Phase 1 greybox placeholder. Linear algebra, discrete mathematics, probability, and mathematical foundations of projects will be wired in Phase 2.',
    note: 'Math bench — chalkboard wall.',
  },
  'experience-shelf': {
    objectKey: 'experience-shelf',
    eyebrow: 'EXPERIENCE // LAB NOTEBOOKS',
    heading: 'Six research & engineering roles.',
    accent: 'experience',
    body: 'Phase 1 greybox placeholder. Individual role notebooks (Federated Hermes, AEPO Lab, IDiA Lab, Farm 2 Facts, WISCURDS) will be wired in Phase 2.',
    note: 'Left wall — notebook shelf (6 notebooks).',
  },
  'projects-table': {
    objectKey: 'projects-table',
    eyebrow: 'PROJECTS // PROTOTYPE TABLE',
    heading: 'Eight systems & ML prototypes.',
    accent: 'projects',
    body: 'Phase 1 greybox placeholder. SIRIS, StackScope, MindMesh, Lumina, LobSim, NanoInfer, BitCheckers, and Defensive Predictor will be wired in Phase 2.',
    note: 'Center floor — prototype display table (8 prototypes).',
  },
  'reading-shelf': {
    objectKey: 'reading-shelf',
    eyebrow: "WRITING // THE LANGUAGES THAT DON'T COMPILE",
    heading: "The Languages That Don't Compile.",
    accent: 'reading',
    body: "Not everything worth reading compiles. A running journal of what's stuck with me over the years, and why it still matters when everything else is a scroll.",
    note: 'Left wall — reading corner (20 book spines).',
  },
  'wall-frames': {
    objectKey: 'wall-frames',
    eyebrow: 'EDUCATION // BACKGROUND',
    heading: 'UW-Madison, CMU 15-122, Eagle Scout & Certifications.',
    accent: 'education',
    body: 'Phase 1 greybox placeholder. Triple major (B.S. CS, B.S. Statistics, B.S. Mathematics with concentration in Programming and Computing, Certificate in Data Science, Aug 2025 - Dec 2027), CMU 15-122, Eagle Scout, and 7 certifications will be wired in Phase 2.',
    note: 'Back wall — frames cluster.',
  },
  'front-desk': {
    objectKey: 'front-desk',
    eyebrow: 'CONTACT // FRONT DESK',
    heading: 'Get in touch.',
    accent: 'contact',
    body: 'Phase 1 greybox placeholder. kithany@wisc.edu with copy button, GitHub, LinkedIn, and Resume viewer will be wired in Phase 2.',
    note: 'Foreground right — front desk.',
  },
  'resume-clipboard': {
    objectKey: 'resume-clipboard',
    eyebrow: 'RESUME // DOCUMENT',
    heading: 'Dhruv Kithany — Resume.',
    accent: 'contact',
    body: 'Phase 1 greybox placeholder. Embedded PDF viewer (Fit default) + plain-text transcript will be wired in Phase 2.',
    note: 'Front desk — resume clipboard.',
  },
  'connectome-easter-egg': {
    objectKey: 'connectome-easter-egg',
    eyebrow: 'EASTER EGG // NEURAL CONNECTOME',
    heading: 'The 2D site signature spine.',
    accent: 'contact',
    body: 'Phase 1 greybox placeholder. Explains the 2D site neural connectome spine and softmax readout.',
    note: 'Front desk — hidden connectome model.',
  },
};

export interface ContentsItem {
  num: string;
  label: string;
  accent: AccentKey;
  objectKey: ObjectKey;
  subItems?: { id: string; label: string; objectKey: ObjectKey }[];
}

export const CONTENTS_ITEMS: ContentsItem[] = [
  { num: '01', label: 'About (CS)', accent: 'cs', objectKey: 'cs-terminal' },
  { num: '02', label: 'Statistics', accent: 'stats', objectKey: 'stats-table' },
  { num: '03', label: 'Mathematics', accent: 'math', objectKey: 'math-chalkboard' },
  {
    num: '04',
    label: 'Experience',
    accent: 'experience',
    objectKey: 'experience-shelf',
    subItems: PHASE1_NOTEBOOK_LABELS.map((n) => ({
      id: n.id,
      label: n.orgShort,
      objectKey: 'experience-shelf' as ObjectKey,
    })),
  },
  {
    num: '05',
    label: 'Projects',
    accent: 'projects',
    objectKey: 'projects-table',
    subItems: PHASE1_PROTOTYPE_LABELS.map((p) => ({
      id: p.id,
      label: p.name,
      objectKey: 'projects-table' as ObjectKey,
    })),
  },
  { num: '06', label: 'Reading', accent: 'reading', objectKey: 'reading-shelf' },
  { num: '07', label: 'Education', accent: 'education', objectKey: 'wall-frames' },
  {
    num: '08',
    label: 'Contact & Resume',
    accent: 'contact',
    objectKey: 'front-desk',
    subItems: [
      { id: 'contact', label: 'Contact', objectKey: 'front-desk' },
      { id: 'resume', label: 'Resume', objectKey: 'resume-clipboard' },
    ],
  },
];
