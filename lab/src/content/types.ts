export type AccentKey =
  | 'neutral'
  | 'cs'
  | 'stats'
  | 'math'
  | 'experience'
  | 'projects'
  | 'education'
  | 'reading'
  | 'contact';

export type PresetKey =
  | 'lab'
  | 'math'
  | 'stats'
  | 'cs'
  | 'experience'
  | 'projects'
  | 'reading'
  | 'desk';

export type ObjectKey =
  | 'about-overview'
  | 'cs-terminal'
  | 'cs-rack'
  | 'cs-stool'
  | 'stats-table'
  | 'math-chalkboard'
  | 'experience-shelf'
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
  paragraphs: string[];
  stats: StatItem[];
  links: PanelLink[];
  spineColor: string;
}

export interface Project {
  id: string;
  name: string;
  eyebrow: string;
  lede: string;
  paragraph: string;
  stats: StatItem[];
  caseStudyUrl: string;
  githubUrl?: string;
  demoUrl?: string;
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

export interface BenchContent {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  stats?: StatItem[];
  courseLedger: CourseTermBlock[];
  links: PanelLink[];
}
