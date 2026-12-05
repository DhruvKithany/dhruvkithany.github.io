import { AccentKey, ObjectKey, PresetKey } from './types';

export const ACCENTS: Record<AccentKey, string> = {
  neutral: '#F4F3EF',
  cs: '#38BDF8',
  // Note: Stats shares #10B981 with education by default per spec Section 3
  // (flagged for Phase 1 review; only gets a distinct derived accent if Dhruv approves)
  stats: '#10B981',
  math: '#F59E0B',
  experience: '#38BDF8',
  projects: '#F59E0B',
  education: '#10B981',
  reading: '#A78BFA',
  contact: '#5CE1E6',
};

export const SITE = {
  title: 'Dhruv Kithany | Systems & Machine Learning Engineering',
  classicViewUrl: 'https://dhruvkithany.github.io/',
  resumeUrl: 'https://dhruvkithany.github.io/Dhruv_Kithany_Resume__Website.pdf',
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

export const CAMERA_PRESETS: PresetConfig[] = [
  {
    key: 'lab',
    label: 'Lab',
    accent: 'neutral',
    position: [8.8, 6.4, 9.2],
    target: [0.0, 1.2, 0.0],
  },
  {
    key: 'math',
    label: 'Math',
    accent: 'math',
    position: [-2.6, 2.5, 1.2],
    target: [-3.5, 2.0, -3.7],
    defaultObject: 'math-chalkboard',
  },
  {
    key: 'stats',
    label: 'Stats',
    accent: 'stats',
    position: [0.8, 3.6, 4.1],
    target: [3.6, 1.1, 1.6],
    defaultObject: 'stats-table',
  },
  {
    key: 'cs',
    label: 'CS',
    accent: 'cs',
    position: [0.8, 2.3, 1.1],
    target: [3.8, 1.4, -1.2],
    defaultObject: 'cs-terminal',
  },
  {
    key: 'experience',
    label: 'Experience',
    accent: 'experience',
    position: [-1.4, 2.2, -1.2],
    target: [-5.6, 1.7, -1.4],
    defaultObject: 'experience-shelf',
  },
  {
    key: 'projects',
    label: 'Projects',
    accent: 'projects',
    position: [1.8, 3.0, 3.6],
    target: [-0.3, 0.9, 0.4],
    defaultObject: 'projects-table',
  },
  {
    key: 'reading',
    label: 'Reading',
    accent: 'reading',
    position: [-1.6, 2.0, 2.4],
    target: [-5.6, 1.5, 1.9],
    defaultObject: 'reading-shelf',
  },
  {
    key: 'desk',
    label: 'Desk',
    accent: 'contact',
    position: [4.8, 2.5, 5.6],
    target: [2.6, 1.0, 2.9],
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
  icon: string;
  hiddenInOverview?: boolean;
}

export const OBJECT_MAP: Record<ObjectKey, ObjectCameraConfig> = {
  'cs-terminal': {
    key: 'cs-terminal',
    label: 'About',
    section: 'cs',
    preset: 'cs',
    position: [2.15, 1.52, -0.85],
    target: [4.0, 1.32, -0.95],
    hotspotPos: [3.95, 1.72, -1.2],
    leaderOffset: [-0.3, 0.65, 0.15],
    icon: '⌘',
  },
  'cs-rack': {
    key: 'cs-rack',
    label: 'Skills',
    section: 'cs',
    preset: 'cs',
    position: [2.05, 1.7, -2.0],
    target: [4.1, 1.48, -2.45],
    hotspotPos: [4.2, 2.1, -2.5],
    leaderOffset: [-0.35, 0.7, -0.15],
    icon: '▤',
  },
  'cs-stool': {
    key: 'cs-stool',
    label: 'Take the stool',
    section: 'cs',
    preset: 'cs',
    position: [2.7, 1.46, -1.2],
    target: [4.0, 1.32, -1.2],
    hotspotPos: [2.75, 0.78, -1.15],
    leaderOffset: [-0.45, 0.4, 0.25],
    icon: '◎',
  },
  'stats-table': {
    key: 'stats-table',
    label: 'Statistics',
    section: 'stats',
    preset: 'stats',
    position: [1.4, 3.1, 3.3],
    target: [3.7, 1.0, 1.5],
    hotspotPos: [3.7, 1.22, 1.5],
    leaderOffset: [-0.25, 0.6, 0.2],
    icon: '∿',
  },
  'math-chalkboard': {
    key: 'math-chalkboard',
    label: 'Mathematics',
    section: 'math',
    preset: 'math',
    position: [-3.4, 2.2, -0.8],
    target: [-3.4, 2.0, -3.8],
    hotspotPos: [-3.4, 2.8, -3.75],
    leaderOffset: [0.0, 0.55, 0.25],
    icon: '∑',
  },
  'experience-shelf': {
    key: 'experience-shelf',
    label: 'Experience',
    section: 'experience',
    preset: 'experience',
    position: [-2.4, 1.9, -1.4],
    target: [-5.6, 1.75, -1.4],
    hotspotPos: [-5.5, 2.15, -1.4],
    leaderOffset: [0.35, 0.5, 0.0],
    icon: '◫',
  },
  'projects-table': {
    key: 'projects-table',
    label: 'Projects',
    section: 'projects',
    preset: 'projects',
    position: [1.5, 2.75, 2.9],
    target: [-0.3, 0.95, 0.4],
    hotspotPos: [-0.3, 1.15, 0.4],
    leaderOffset: [0.0, 0.7, 0.0],
    icon: '◈',
  },
  'reading-shelf': {
    key: 'reading-shelf',
    label: 'Reading',
    section: 'reading',
    preset: 'reading',
    position: [-2.4, 1.85, 1.9],
    target: [-5.6, 1.5, 1.9],
    hotspotPos: [-5.4, 2.1, 1.9],
    leaderOffset: [0.35, 0.5, 0.0],
    icon: '▤',
  },
  'wall-frames': {
    key: 'wall-frames',
    label: 'Education',
    section: 'education',
    preset: 'lab',
    position: [3.2, 2.35, -0.5],
    target: [3.2, 2.25, -3.8],
    hotspotPos: [3.2, 2.85, -3.75],
    leaderOffset: [0.0, 0.5, 0.2],
    icon: '▣',
  },
  'front-desk': {
    key: 'front-desk',
    label: 'Contact',
    section: 'contact',
    preset: 'desk',
    position: [4.5, 2.25, 5.1],
    target: [2.6, 1.0, 2.9],
    hotspotPos: [2.6, 1.25, 2.9],
    leaderOffset: [0.15, 0.65, 0.2],
    icon: '✉',
  },
  'resume-clipboard': {
    key: 'resume-clipboard',
    label: 'Resume',
    section: 'contact',
    preset: 'desk',
    position: [3.5, 2.15, 4.3],
    target: [2.2, 1.02, 2.8],
    hotspotPos: [2.2, 1.08, 2.8],
    leaderOffset: [-0.25, 0.55, 0.15],
    icon: '▤',
    hiddenInOverview: true,
  },
  'connectome-easter-egg': {
    key: 'connectome-easter-egg',
    label: 'Neural Connectome',
    section: 'contact',
    preset: 'desk',
    position: [3.8, 1.95, 4.0],
    target: [3.15, 1.22, 2.75],
    hotspotPos: [3.15, 1.35, 2.75],
    leaderOffset: [0.0, 0.4, 0.0],
    icon: '◉',
    hiddenInOverview: true,
  },
};

// Full cycle tour order per Section 7
export const TOUR_ORDER: ObjectKey[] = [
  'cs-terminal',
  'stats-table',
  'math-chalkboard',
  'experience-shelf',
  'projects-table',
  'reading-shelf',
  'wall-frames',
  'front-desk',
];
