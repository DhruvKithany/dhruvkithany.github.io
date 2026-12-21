import { AccentKey, ObjectKey, PresetKey, ViewpointConfig } from './types';

export const ACCENTS: Record<AccentKey, string> = {
  neutral: '#d8a24a',
  cs: '#d8a24a',
  stats: '#d8a24a',
  math: '#d8a24a',
  experience: '#d8a24a',
  research: '#d8a24a',
  projects: '#d8a24a',
  education: '#d8a24a',
  reading: '#d8a24a',
  contact: '#d8a24a',
};

// Configurable outbound base URL: resolves subpath deployments (/repo/lab/ -> /repo/),
// local 2D site via Vite middleware ('/'), or VITE_PORTFOLIO_BASE override.
export const PORTFOLIO_BASE = (() => {
  const envBase = import.meta.env.VITE_PORTFOLIO_BASE;
  if (envBase) return envBase.replace(/\/?$/, '/');
  if (typeof window !== 'undefined') {
    const p = window.location.pathname;
    const idx = p.indexOf('/lab');
    if (idx > 0) return `${p.slice(0, idx)}/`;
  }
  return '/';
})();

export function portfolioUrl(relPath = ''): string {
  return `${PORTFOLIO_BASE}${relPath.replace(/^\/+/, '')}`;
}

export const SITE = {
  title: 'The Lab — Dhruv Kithany',
  classicViewUrl: portfolioUrl(''),
  resumeLocalUrl: './Dhruv_Kithany_Resume__Website.pdf',
  email: 'kithany@wisc.edu',
};

export interface PresetConfig {
  key: PresetKey;
  label: string;
  accent: AccentKey;
  position: [number, number, number];
  target: [number, number, number];
  minDist: number;
  maxDist: number;
  defaultObject?: ObjectKey;
}

// Canonical 11-section order shared 1:1 across PresetNav, Lab Index, TOUR_ORDER, Footer Prev/Next, and About
export const CAMERA_PRESETS: PresetConfig[] = [
  {
    key: 'about',
    label: 'About',
    accent: 'neutral',
    position: [5.45, 4.3, 5.75],
    target: [-0.25, 0.92, -0.15],
    minDist: 4.8,
    maxDist: 11.8,
    defaultObject: 'about-overview',
  },
  {
    key: 'cs',
    label: 'CS',
    accent: 'cs',
    position: [1.45, 1.46, 0.25],
    target: [1.84, 1.12, -1.58],
    minDist: 1.15,
    maxDist: 3.3,
    defaultObject: 'cs-terminal',
  },
  {
    key: 'stats',
    label: 'Statistics',
    accent: 'stats',
    position: [2.48, 1.98, 2.52],
    target: [2.22, 0.96, 0.78],
    minDist: 1.35,
    maxDist: 3.7,
    defaultObject: 'stats-table',
  },
  {
    key: 'math',
    label: 'Mathematics',
    accent: 'math',
    position: [-1.55, 1.75, 1.55],
    target: [-1.62, 1.62, -2.36],
    minDist: 2.0,
    maxDist: 4.4,
    defaultObject: 'math-chalkboard',
  },
  {
    key: 'experience',
    label: 'Experience',
    accent: 'experience',
    position: [-1.82, 1.38, -0.58],
    target: [-3.32, 1.12, -1.06],
    minDist: 1.05,
    maxDist: 2.85,
    defaultObject: 'experience-shelf',
  },
  {
    key: 'research',
    label: 'Research',
    accent: 'research',
    position: [-1.72, 1.82, -0.42],
    target: [-2.42, 0.88, -2.04],
    minDist: 1.25,
    maxDist: 3.2,
    defaultObject: 'research-bench',
  },
  {
    key: 'projects',
    label: 'Projects',
    accent: 'projects',
    position: [-0.14, 2.28, 2.95],
    target: [-0.35, 0.86, 0.25],
    minDist: 0.95,
    maxDist: 3.85,
    defaultObject: 'projects-table',
  },
  {
    key: 'reading',
    label: 'Reading',
    accent: 'reading',
    position: [-1.05, 1.34, 1.92],
    target: [-3.36, 1.24, 1.15],
    minDist: 1.35,
    maxDist: 3.05,
    defaultObject: 'reading-shelf',
  },
  {
    key: 'contact',
    label: 'Contact',
    accent: 'contact',
    position: [1.52, 1.66, 3.45],
    target: [0.85, 1.02, 1.85],
    minDist: 0.72,
    maxDist: 3.65,
    defaultObject: 'front-desk',
  },
  {
    key: 'skills',
    label: 'Skills',
    accent: 'cs',
    position: [3.28, 1.05, 0.72],
    target: [2.98, 0.78, -1.86],
    minDist: 1.35,
    maxDist: 3.35,
    defaultObject: 'cs-rack',
  },
  {
    key: 'education',
    label: 'Education',
    accent: 'education',
    position: [1.98, 1.84, 0.65],
    target: [1.98, 1.84, -2.36],
    minDist: 1.85,
    maxDist: 3.8,
    defaultObject: 'wall-frames',
  },
];

export interface ObjectCameraConfig {
  key: ObjectKey;
  label: string;
  section: AccentKey;
  preset: PresetKey;
  position: [number, number, number];
  target: [number, number, number];
  minDist: number;
  maxDist: number;
  hotspotPos: [number, number, number];
  leaderOffset: [number, number, number];
  hiddenInOverview?: boolean;
}

export const OBJECT_MAP: Record<ObjectKey, ObjectCameraConfig> = {
  'about-overview': {
    key: 'about-overview',
    label: 'About',
    section: 'neutral',
    preset: 'about',
    position: [5.45, 4.3, 5.75],
    target: [-0.25, 0.92, -0.15],
    minDist: 4.8,
    maxDist: 11.8,
    hotspotPos: [0.35, 1.1, 0.1],
    leaderOffset: [0, 0.5, 0],
    hiddenInOverview: true,
  },
  'cs-terminal': {
    key: 'cs-terminal',
    label: 'Computer Science',
    section: 'cs',
    preset: 'cs',
    position: [1.45, 1.46, 0.25],
    target: [1.84, 1.12, -1.58],
    minDist: 1.15,
    maxDist: 3.3,
    hotspotPos: [1.84, 1.24, -1.66],
    leaderOffset: [0.12, 0.28, 0.22],
  },
  'cs-rack': {
    key: 'cs-rack',
    label: 'Skills',
    section: 'cs',
    preset: 'skills',
    position: [3.28, 1.05, 0.72],
    target: [2.98, 0.78, -1.86],
    minDist: 1.35,
    maxDist: 3.35,
    hotspotPos: [3.02, 1.68, -1.86],
    leaderOffset: [-0.18, 0.28, 0.28],
  },
  'cs-stool': {
    key: 'cs-stool',
    label: 'Sit at CRT',
    section: 'cs',
    preset: 'cs',
    position: [1.75, 1.24, -0.76],
    target: [1.84, 1.13, -1.62],
    minDist: 0.55,
    maxDist: 1.3,
    hotspotPos: [1.74, 0.72, -0.8],
    leaderOffset: [-0.3, 0.36, 0.18],
  },
  'stats-table': {
    key: 'stats-table',
    label: 'Statistics',
    section: 'stats',
    preset: 'stats',
    position: [2.48, 1.98, 2.52],
    target: [2.22, 0.96, 0.78],
    minDist: 1.35,
    maxDist: 3.7,
    hotspotPos: [2.25, 1.08, 0.75],
    leaderOffset: [-0.18, 0.46, 0.18],
  },
  'math-chalkboard': {
    key: 'math-chalkboard',
    label: 'Mathematics',
    section: 'math',
    preset: 'math',
    position: [-1.55, 1.75, 1.55],
    target: [-1.62, 1.62, -2.36],
    minDist: 2.0,
    maxDist: 4.4,
    hotspotPos: [-0.82, 1.08, -2.34],
    leaderOffset: [0.06, 0.12, 0.10],
  },
  'experience-shelf': {
    key: 'experience-shelf',
    label: 'Experience',
    section: 'experience',
    preset: 'experience',
    position: [-1.82, 1.38, -0.58],
    target: [-3.32, 1.12, -1.06],
    minDist: 1.05,
    maxDist: 2.85,
    hotspotPos: [-3.38, 1.02, -1.0],
    leaderOffset: [0.46, -0.14, 0.24],
  },
  'research-bench': {
    key: 'research-bench',
    label: 'Research',
    section: 'research',
    preset: 'research',
    position: [-1.72, 1.82, -0.42],
    target: [-2.42, 0.88, -2.04],
    minDist: 1.25,
    maxDist: 3.2,
    hotspotPos: [-2.38, 0.88, -2.02],
    leaderOffset: [-0.20, 0.58, 0.14],
  },
  'projects-table': {
    key: 'projects-table',
    label: 'Projects',
    section: 'projects',
    preset: 'projects',
    position: [-0.14, 2.28, 2.95],
    target: [-0.35, 0.86, 0.25],
    minDist: 0.95,
    maxDist: 3.85,
    hotspotPos: [-0.35, 1.0, 0.25],
    leaderOffset: [0.0, 0.58, 0.0],
  },
  'reading-shelf': {
    key: 'reading-shelf',
    label: 'Reading',
    section: 'reading',
    preset: 'reading',
    position: [-1.05, 1.34, 1.92],
    target: [-3.36, 1.24, 1.15],
    minDist: 1.35,
    maxDist: 3.05,
    hotspotPos: [-3.35, 1.56, 1.18],
    leaderOffset: [0.12, 0.04, 0.26],
  },
  'wall-frames': {
    key: 'wall-frames',
    label: 'Education',
    section: 'education',
    preset: 'education',
    position: [1.98, 1.84, 0.65],
    target: [1.98, 1.84, -2.36],
    minDist: 1.85,
    maxDist: 3.8,
    hotspotPos: [1.98, 2.08, -2.34],
    leaderOffset: [-0.14, 0.36, 0.1],
  },
  'front-desk': {
    key: 'front-desk',
    label: 'Contact',
    section: 'contact',
    preset: 'contact',
    position: [1.52, 1.66, 3.45],
    target: [0.85, 1.02, 1.85],
    minDist: 1.3,
    maxDist: 3.65,
    hotspotPos: [1.14, 1.08, 1.94],
    leaderOffset: [0.28, 0.08, 0.24],
  },
  'resume-clipboard': {
    key: 'resume-clipboard',
    label: 'Resume',
    section: 'contact',
    preset: 'contact',
    position: [0.76, 1.38, 2.52],
    target: [0.48, 1.16, 1.78],
    minDist: 0.36,
    maxDist: 3.6,
    hotspotPos: [0.48, 1.24, 1.77],
    leaderOffset: [-0.22, 0.3, -0.02],
  },
  'connectome-easter-egg': {
    key: 'connectome-easter-egg',
    label: 'Neural Connectome',
    section: 'contact',
    preset: 'contact',
    position: [1.58, 1.48, 2.55],
    target: [1.31, 1.12, 1.72],
    minDist: 0.75,
    maxDist: 3.5,
    hotspotPos: [1.22, 1.25, 1.82],
    leaderOffset: [0.0, 0.35, 0.0],
    hiddenInOverview: true,
  },
};

// Focused 5-stop Recruiter cut across 5 distinct locations + canonical 11-stop order
export const RECRUITER_TOUR_ORDER: ObjectKey[] = [
  'experience-shelf',
  'research-bench',
  'projects-table',
  'cs-rack',
  'front-desk',
];

export const TOUR_ORDER: ObjectKey[] = [
  'about-overview',
  'cs-terminal',
  'stats-table',
  'math-chalkboard',
  'experience-shelf',
  'research-bench',
  'projects-table',
  'reading-shelf',
  'front-desk',
  'cs-rack',
  'wall-frames',
];

// Standing viewpoints inside the lab (eye height ~1.6m, plain topic names only)
export const VIEWPOINTS: ViewpointConfig[] = [
  {
    id: 'mathematics',
    label: 'Mathematics',
    eye: [-1.78, 1.6, -0.02],
    facingTarget: [-1.62, 1.44, -2.385],
    floorSpot: [-1.78, 0.008, -0.02],
    defaultObject: 'math-chalkboard',
  },
  {
    id: 'research',
    label: 'Research',
    eye: [-2.26, 1.6, -0.78],
    facingTarget: [-2.48, 1.06, -2.06],
    floorSpot: [-2.26, 0.008, -0.78],
    defaultObject: 'research-bench',
  },
  {
    id: 'reading',
    label: 'Reading',
    eye: [-1.48, 1.6, 1.24],
    facingTarget: [-3.38, 1.22, 1.32],
    floorSpot: [-1.48, 0.008, 1.24],
    defaultObject: 'reading-shelf',
  },
  {
    id: 'experience',
    label: 'Experience',
    eye: [-1.82, 1.6, -0.96],
    facingTarget: [-3.38, 1.26, -1.0],
    floorSpot: [-1.82, 0.008, -0.96],
    defaultObject: 'experience-shelf',
  },
];
