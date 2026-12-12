import { AccentKey, ObjectKey, PresetKey } from './types';

export const ACCENTS: Record<AccentKey, string> = {
  neutral: '#F4F3EF',
  cs: '#38BDF8',
  stats: '#10B981',
  math: '#F59E0B',
  experience: '#38BDF8',
  projects: '#F59E0B',
  education: '#10B981',
  reading: '#A78BFA',
  contact: '#5CE1E6',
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
  title: 'Dhruv Kithany | Systems & Machine Learning Engineering',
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

// Tuned for 7.2 x 4.8 m room (floor top y=0, back wall z=-2.4, left wall x=-3.6)
export const CAMERA_PRESETS: PresetConfig[] = [
  {
    key: 'lab',
    label: 'Lab',
    accent: 'neutral',
    position: [5.55, 4.35, 5.85],
    target: [-0.25, 0.95, -0.15],
    minDist: 5.0,
    maxDist: 12.8,
  },
  {
    key: 'math',
    label: 'Math',
    accent: 'math',
    position: [-1.55, 1.8, 1.75],
    target: [-1.62, 1.65, -2.36],
    minDist: 2.2,
    maxDist: 6.2,
    defaultObject: 'math-chalkboard',
  },
  {
    key: 'stats',
    label: 'Stats',
    accent: 'stats',
    position: [1.35, 2.05, 2.55],
    target: [2.15, 0.95, 0.65],
    minDist: 1.45,
    maxDist: 5.2,
    defaultObject: 'stats-table',
  },
  {
    key: 'cs',
    label: 'CS',
    accent: 'cs',
    position: [0.75, 1.52, 0.45],
    target: [2.25, 1.12, -1.15],
    minDist: 1.25,
    maxDist: 4.8,
    defaultObject: 'cs-terminal',
  },
  {
    key: 'experience',
    label: 'Experience',
    accent: 'experience',
    position: [-0.95, 1.48, -1.0],
    target: [-3.3, 1.42, -1.0],
    minDist: 1.35,
    maxDist: 4.8,
    defaultObject: 'experience-shelf',
  },
  {
    key: 'projects',
    label: 'Projects',
    accent: 'projects',
    position: [-0.45, 1.82, 1.55],
    target: [-1.21, 0.92, 0.03],
    minDist: 1.0,
    maxDist: 5.0,
    defaultObject: 'projects-table',
  },
  {
    key: 'reading',
    label: 'Reading',
    accent: 'reading',
    position: [-0.65, 1.38, 1.15],
    target: [-3.36, 1.18, 1.15],
    minDist: 1.45,
    maxDist: 5.0,
    defaultObject: 'reading-shelf',
  },
  {
    key: 'desk',
    label: 'Desk',
    accent: 'contact',
    position: [1.55, 1.68, 3.55],
    target: [0.85, 1.02, 1.85],
    minDist: 1.35,
    maxDist: 5.0,
    defaultObject: 'front-desk',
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
    preset: 'lab',
    position: [3.2, 2.5, 3.6],
    target: [0.35, 1.0, 0.1],
    minDist: 3.0,
    maxDist: 9.0,
    hotspotPos: [0.35, 1.1, 0.1],
    leaderOffset: [0, 0.5, 0],
    hiddenInOverview: true,
  },
  'cs-terminal': {
    key: 'cs-terminal',
    label: 'Computer Science',
    section: 'cs',
    preset: 'cs',
    position: [0.75, 1.52, 0.45],
    target: [2.25, 1.12, -1.15],
    minDist: 1.25,
    maxDist: 4.8,
    hotspotPos: [2.32, 1.32, -1.15],
    leaderOffset: [-0.25, 0.52, 0.15],
  },
  'cs-rack': {
    key: 'cs-rack',
    label: 'Skills',
    section: 'cs',
    preset: 'cs',
    position: [2.28, 1.54, 0.05],
    target: [3.15, 0.96, -1.96],
    minDist: 1.55,
    maxDist: 5.0,
    hotspotPos: [3.1, 1.66, -1.92],
    leaderOffset: [-0.22, 0.28, 0.34],
  },
  'cs-stool': {
    key: 'cs-stool',
    label: 'Take the stool',
    section: 'cs',
    preset: 'cs',
    position: [1.38, 1.24, -1.12],
    target: [2.34, 1.14, -1.14],
    minDist: 0.7,
    maxDist: 2.0,
    hotspotPos: [1.47, 0.72, -1.07],
    leaderOffset: [-0.35, 0.38, 0.15],
  },
  'stats-table': {
    key: 'stats-table',
    label: 'Statistics',
    section: 'stats',
    preset: 'stats',
    position: [1.35, 2.05, 2.55],
    target: [2.15, 0.95, 0.65],
    minDist: 1.45,
    maxDist: 5.2,
    hotspotPos: [2.25, 1.08, 0.75],
    leaderOffset: [-0.2, 0.48, 0.18],
  },
  'math-chalkboard': {
    key: 'math-chalkboard',
    label: 'Mathematics',
    section: 'math',
    preset: 'math',
    position: [-1.55, 1.8, 1.75],
    target: [-1.62, 1.65, -2.36],
    minDist: 2.2,
    maxDist: 6.2,
    hotspotPos: [-1.62, 2.35, -2.36],
    leaderOffset: [0.0, 0.42, 0.15],
  },
  'experience-shelf': {
    key: 'experience-shelf',
    label: 'Experience',
    section: 'experience',
    preset: 'experience',
    position: [-0.95, 1.48, -1.0],
    target: [-3.3, 1.42, -1.0],
    minDist: 1.35,
    maxDist: 4.8,
    hotspotPos: [-3.38, 1.6, -1.0],
    leaderOffset: [0.35, 0.42, 0.0],
  },
  'projects-table': {
    key: 'projects-table',
    label: 'Projects',
    section: 'projects',
    preset: 'projects',
    position: [-0.45, 1.82, 1.55],
    target: [-1.21, 0.92, 0.03],
    minDist: 1.0,
    maxDist: 5.0,
    hotspotPos: [-0.35, 1.0, 0.25],
    leaderOffset: [0.0, 0.58, 0.0],
  },
  'reading-shelf': {
    key: 'reading-shelf',
    label: 'Reading',
    section: 'reading',
    preset: 'reading',
    position: [-0.65, 1.38, 1.15],
    target: [-3.36, 1.18, 1.15],
    minDist: 1.45,
    maxDist: 5.0,
    hotspotPos: [-3.35, 1.92, 1.15],
    leaderOffset: [0.42, 0.36, 0.0],
  },
  'wall-frames': {
    key: 'wall-frames',
    label: 'Education',
    section: 'education',
    preset: 'lab',
    position: [1.98, 1.82, 0.75],
    target: [1.98, 1.84, -2.36],
    minDist: 2.0,
    maxDist: 5.5,
    hotspotPos: [1.98, 2.22, -2.36],
    leaderOffset: [-0.28, 0.48, 0.1],
  },
  'front-desk': {
    key: 'front-desk',
    label: 'Contact',
    section: 'contact',
    preset: 'desk',
    position: [1.55, 1.68, 3.55],
    target: [0.85, 1.02, 1.85],
    minDist: 1.35,
    maxDist: 5.0,
    hotspotPos: [0.85, 1.12, 1.85],
    leaderOffset: [0.1, 0.5, 0.2],
  },
  'resume-clipboard': {
    key: 'resume-clipboard',
    label: 'Resume',
    section: 'contact',
    preset: 'desk',
    position: [0.95, 1.82, 2.75],
    target: [0.46, 1.06, 1.82],
    minDist: 1.0,
    maxDist: 4.0,
    hotspotPos: [0.55, 1.08, 1.8],
    leaderOffset: [-0.2, 0.4, 0.1],
    hiddenInOverview: true,
  },
  'connectome-easter-egg': {
    key: 'connectome-easter-egg',
    label: 'Neural Connectome',
    section: 'contact',
    preset: 'desk',
    position: [1.58, 1.48, 2.55],
    target: [1.31, 1.12, 1.72],
    minDist: 0.75,
    maxDist: 3.5,
    hotspotPos: [1.22, 1.25, 1.82],
    leaderOffset: [0.0, 0.35, 0.0],
    hiddenInOverview: true,
  },
};

// P7: Exact Contents order (About -> Computer Science -> Statistics -> Mathematics -> Skills -> Experience -> Projects -> Reading -> Education -> Contact)
export const TOUR_ORDER: ObjectKey[] = [
  'about-overview',
  'cs-terminal',
  'stats-table',
  'math-chalkboard',
  'cs-rack',
  'experience-shelf',
  'projects-table',
  'reading-shelf',
  'wall-frames',
  'front-desk',
];
