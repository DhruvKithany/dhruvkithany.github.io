export type AccentKey =
  | 'neutral'
  | 'cs'
  | 'stats'
  | 'math'
  | 'experience'
  | 'research'
  | 'projects'
  | 'education'
  | 'reading'
  | 'contact';

export type PresetKey =
  | 'lab'
  | 'about'
  | 'cs'
  | 'stats'
  | 'math'
  | 'experience'
  | 'research'
  | 'projects'
  | 'reading'
  | 'contact'
  | 'skills'
  | 'education'
  | 'desk';

export type ObjectKey =
  | 'about-overview'
  | 'cs-terminal'
  | 'cs-rack'
  | 'cs-stool'
  | 'stats-table'
  | 'math-chalkboard'
  | 'experience-shelf'
  | 'research-bench'
  | 'projects-table'
  | 'reading-shelf'
  | 'wall-frames'
  | 'front-desk'
  | 'resume-clipboard'
  | 'connectome-easter-egg';

export interface StatItem {
  value: string;
  label: string;
  context?: string;
  href?: string;
  flyTo?: ObjectKey;
}

export interface CourseEntry {
  code: string;
  title: string;
  credits?: number;
  tag?: string;
}

export interface CourseTermBlock {
  term: string;
  note?: string;
  courses: CourseEntry[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface PanelLink {
  label: string;
  href: string;
  external?: boolean;
  flyTo?: ObjectKey;
}

export interface Role {
  id: string;
  org: string;
  orgShort: string;
  title: string;
  location: string;
  dates: string;
  lede?: string;
  paragraphs: string[];
  stats: StatItem[];
  links: PanelLink[];
  spineColor: string;
}

export interface ProjectMethodRow {
  label: string;
  value: string;
}

export interface ProjectBenchmarkTable {
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface Project {
  id: string;
  name: string;
  eyebrow: string;
  metaLine: string;
  lede: string;
  paragraph: string;
  questionContext: string;
  figure?: {
    src: string;
    caption: string;
    alt: string;
  };
  asciiDiagram?: string;
  methodRows: ProjectMethodRow[];
  stats: StatItem[];
  benchmarkTable: ProjectBenchmarkTable;
  statusLimitations: string[];
  caseStudyUrl: string;
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  inDevelopment?: boolean;
  placardMetric: string;
  prototype: string;
}

export interface Reflection {
  slug: string;
  title: string;
  author: string;
  date: string;
  verdict: string;
  url: string;
  spineLabel: string;
}

export interface ResearchLab {
  id: string;
  num: string;
  name: string;
  orgShort: string;
  focus: string;
  lede?: string;
  question: string;
  methods: string;
  data: string;
  model: string;
  evaluation: string;
  results: string;
  artifacts: PanelLink[];
  status: string;
  limitations: string;
  experienceRoleId: string;
}

export type ViewpointId = 'mathematics' | 'research' | 'reading' | 'experience';

export interface ViewpointConfig {
  id: ViewpointId;
  label: string;
  eye: [number, number, number];
  facingTarget: [number, number, number];
  floorSpot: [number, number, number];
  defaultObject: ObjectKey;
}

export interface BenchContent {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  stats?: StatItem[];
  courseLedger: CourseTermBlock[];
  links: PanelLink[];
}
