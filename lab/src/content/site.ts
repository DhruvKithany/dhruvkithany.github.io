import { AccentKey, ObjectKey, PresetKey } from './types';

export const ACCENTS: Record<AccentKey, string> = {
  neutral: '#F4F3EF',
  cs: '#38BDF8',
  // Default per Section 3: Stats shares emerald #10B981 with education; Math shares amber #F59E0B with projects
  stats: '#10B981',
  math: '#F59E0B',
  experience: '#38BDF8',
  projects: '#F59E0B',
  education: '#10B981',
  reading: '#A78BFA',
  contact: '#5CE1E6',
};

// Configurable URLs — local builds stay local by default
export const SITE = {
  title: 'Dhruv Kithany | Systems & Machine Learning Engineering',
  classicViewUrl: import.meta.env.VITE_CLASSIC_URL || '../',
  resumeLocalUrl: './Dhruv_Kithany_Resume__Website.pdf',
  resumeExternalUrl: 'https://dhruvkithany.github.io/Dhruv_Kithany_Resume__Website.pdf',
  email: 'kithany@wisc.edu',
};

export interface PresetConfig {
  key: PresetKey;
  label: string;
  accent: AccentKey;
  position: [number, number, number];
  target: [number, number, number];
  defaultObject?: ObjectKey;
}

// Tuned for 7.2 x 4.8 m room (floor top y=0, back wall z=-2.4, left wall x=-3.6)
export const CAMERA_PRESETS: PresetConfig[] = [
  {
    key: 'lab',
    label: 'Lab',
    accent: 'neutral',
    position: [5.6, 4.35, 5.95],
    target: [-0.25, 0.95, -0.1],
  },
  {
    key: 'math',
    label: 'Math',
    accent: 'math',
    position: [-1.4, 1.72, 0.55],
    target: [-1.9, 1.62, -2.38],
    defaultObject: 'math-chalkboard',
  },
  {
    key: 'stats',
    label: 'Stats',
    accent: 'stats',
    position: [0.45, 2.05, 1.75],
    target: [2.3, 1.0, 0.95],
    defaultObject: 'stats-table',
  },
  {
    key: 'cs',
    label: 'CS',
    accent: 'cs',
    position: [0.4, 1.55, -0.35],
    target: [2.25, 1.25, -1.25],
    defaultObject: 'cs-terminal',
  },
  {
    key: 'experience',
    label: 'Experience',
    accent: 'experience',
    position: [-1.15, 1.5, -1.35],
    target: [-3.38, 1.38, -1.35],
    defaultObject: 'experience-shelf',
  },
  {
    key: 'projects',
    label: 'Projects',
    accent: 'projects',
    position: [1.32, 2.15, 2.35],
    target: [0.22, 0.9, 0.35],
    defaultObject: 'projects-table',
  },
  {
    key: 'reading',
    label: 'Reading',
    accent: 'reading',
    position: [-0.95, 1.4, 0.72],
    target: [-3.4, 1.15, 0.72],
    defaultObject: 'reading-shelf',
  },
  {
    key: 'desk',
    label: 'Desk',
    accent: 'contact',
    position: [2.25, 1.78, 3.3],
    target: [1.22, 1.0, 1.68],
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
  hotspotPos: [number, number, number];
  leaderOffset: [number, number, number];
  hiddenInOverview?: boolean;
}

export const OBJECT_MAP: Record<ObjectKey, ObjectCameraConfig> = {
  'cs-terminal': {
    key: 'cs-terminal',
    label: 'About',
    section: 'cs',
    preset: 'cs',
    position: [0.85, 1.32, -0.82],
    target: [2.35, 1.14, -1.12],
    hotspotPos: [2.32, 1.32, -1.15],
    leaderOffset: [-0.25, 0.52, 0.15],
  },
  'cs-rack': {
    key: 'cs-rack',
    label: 'Skills',
    section: 'cs',
    preset: 'cs',
    position: [0.55, 1.35, -1.5],
    target: [2.42, 1.12, -2.0],
    hotspotPos: [2.35, 1.72, -1.92],
    leaderOffset: [-0.28, 0.25, 0.36],
  },
  'cs-stool': {
    key: 'cs-stool',
    label: 'Take the stool',
    section: 'cs',
    preset: 'cs',
    position: [1.38, 1.24, -1.15],
    target: [2.35, 1.14, -1.15],
    hotspotPos: [1.45, 0.68, -1.05],
    leaderOffset: [-0.35, 0.34, 0.15],
  },
  'stats-table': {
    key: 'stats-table',
    label: 'Statistics',
    section: 'stats',
    preset: 'stats',
    position: [0.55, 1.98, 1.65],
    target: [2.3, 0.96, 0.9],
    hotspotPos: [2.25, 1.08, 0.75],
    leaderOffset: [-0.2, 0.48, 0.18],
  },
  'math-chalkboard': {
    key: 'math-chalkboard',
    label: 'Mathematics',
    section: 'math',
    preset: 'math',
    position: [-1.45, 1.68, 0.45],
    target: [-1.9, 1.65, -2.38],
    hotspotPos: [-1.9, 2.35, -2.36],
    leaderOffset: [0.0, 0.42, 0.15],
  },
  'experience-shelf': {
    key: 'experience-shelf',
    label: 'Experience',
    section: 'experience',
    preset: 'experience',
    position: [-1.15, 1.5, -1.35],
    target: [-3.38, 1.38, -1.35],
    hotspotPos: [-3.38, 1.6, -1.0],
    leaderOffset: [0.35, 0.42, 0.0],
  },
  'projects-table': {
    key: 'projects-table',
    label: 'Projects',
    section: 'projects',
    preset: 'projects',
    position: [1.32, 2.15, 2.35],
    target: [0.22, 0.9, 0.35],
    hotspotPos: [-0.35, 1.0, 0.25],
    leaderOffset: [0.0, 0.58, 0.0],
  },
  'reading-shelf': {
    key: 'reading-shelf',
    label: 'Reading',
    section: 'reading',
    preset: 'reading',
    position: [-0.95, 1.4, 0.72],
    target: [-3.4, 1.15, 0.72],
    hotspotPos: [-3.35, 1.92, 1.15],
    leaderOffset: [0.35, 0.36, 0.0],
  },
  'wall-frames': {
    key: 'wall-frames',
    label: 'Education',
    section: 'education',
    preset: 'lab',
    position: [2.25, 1.75, -0.45],
    target: [2.25, 1.75, -2.38],
    hotspotPos: [2.25, 2.15, -2.36],
    leaderOffset: [-0.3, 0.48, 0.1],
  },
  'front-desk': {
    key: 'front-desk',
    label: 'Contact',
    section: 'contact',
    preset: 'desk',
    position: [2.25, 1.78, 3.3],
    target: [1.22, 1.0, 1.68],
    hotspotPos: [0.85, 1.12, 1.85],
    leaderOffset: [0.1, 0.5, 0.2],
  },
  'resume-clipboard': {
    key: 'resume-clipboard',
    label: 'Resume',
    section: 'contact',
    preset: 'desk',
    position: [1.25, 1.85, 2.65],
    target: [0.55, 1.06, 1.8],
    hotspotPos: [0.55, 1.08, 1.8],
    leaderOffset: [-0.2, 0.4, 0.1],
    hiddenInOverview: true,
  },
  'connectome-easter-egg': {
    key: 'connectome-easter-egg',
    label: 'Neural Connectome',
    section: 'contact',
    preset: 'desk',
    position: [1.75, 1.5, 2.55],
    target: [1.22, 1.18, 1.82],
    hotspotPos: [1.22, 1.25, 1.82],
    leaderOffset: [0.0, 0.35, 0.0],
    hiddenInOverview: true,
  },
};

// Full tour order (Section 7)
export const TOUR_ORDER: ObjectKey[] = [
  'cs-terminal',
  'cs-rack',
  'stats-table',
  'math-chalkboard',
  'experience-shelf',
  'projects-table',
  'reading-shelf',
  'wall-frames',
  'front-desk',
];
