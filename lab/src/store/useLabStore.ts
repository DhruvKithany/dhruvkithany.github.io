import { create } from 'zustand';
import { AccentKey, ObjectKey, PresetKey } from '../content/types';
import { CAMERA_PRESETS, OBJECT_MAP, TOUR_ORDER } from '../content/site';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';

interface LabState {
  entered: boolean;
  activeSection: AccentKey;
  activeObject: ObjectKey | null;
  activeRoleId: string;
  activeProjectId: string;
  activeReflectionSlug: string | null;
  cameraPreset: PresetKey;
  previousPreset: PresetKey;
  labelsOn: boolean;
  lightingPreset: 'night' | 'day';
  seated: boolean;
  panelOpen: boolean;
  contentsOpen: boolean;
  zoomDelta: number;
  resetCounter: number;
  announcementText: string;

  setEntered: (v: boolean) => void;
  selectPreset: (preset: PresetKey) => void;
  selectObject: (obj: ObjectKey, subId?: string) => void;
  selectRole: (roleId: string) => void;
  selectProject: (projectId: string) => void;
  selectReflection: (slug: string) => void;
  closePanel: () => void;
  standUp: () => void;
  toggleLabels: () => void;
  toggleLighting: () => void;
  toggleContents: () => void;
  setContentsOpen: (v: boolean) => void;
  requestZoom: (delta: number) => void;
  resetView: () => void;
  nextObject: () => void;
  prevObject: () => void;
  applyHash: (hash: string) => boolean;
}

function syncHash(hash: string) {
  if (typeof window === 'undefined') return;
  if (window.location.hash !== hash) {
    window.history.pushState(null, '', hash);
  }
}

function presetToHash(preset: PresetKey): string {
  return preset === 'lab' ? '#/' : `#/${preset}`;
}

function objectToHash(obj: ObjectKey, state: LabState): string {
  switch (obj) {
    case 'cs-terminal':
      return '#/cs';
    case 'cs-rack':
      return '#/skills';
    case 'cs-stool':
      return '#/cs/stool';
    case 'stats-table':
      return '#/stats';
    case 'math-chalkboard':
      return '#/math';
    case 'experience-shelf':
      return `#/experience/${state.activeRoleId}`;
    case 'projects-table':
      return `#/projects/${state.activeProjectId}`;
    case 'reading-shelf':
      return state.activeReflectionSlug ? `#/reading/${state.activeReflectionSlug}` : '#/reading';
    case 'wall-frames':
      return '#/education';
    case 'front-desk':
      return '#/contact';
    case 'resume-clipboard':
      return '#/resume';
    case 'connectome-easter-egg':
      return '#/connectome';
  }
}

export const useLabStore = create<LabState>((set, get) => ({
  entered: false,
  activeSection: 'neutral',
  activeObject: null,
  activeRoleId: ROLES[0].id,
  activeProjectId: PROJECTS[0].id,
  activeReflectionSlug: null,
  cameraPreset: 'lab',
  previousPreset: 'lab',
  labelsOn: true,
  lightingPreset:
    typeof window !== 'undefined' &&
    window.localStorage.getItem('lab.lightingPreset') === 'day'
      ? 'day'
      : 'night',
  seated: false,
  panelOpen: false,
  contentsOpen: typeof window !== 'undefined' ? window.innerWidth >= 900 : true,
  zoomDelta: 0,
  resetCounter: 0,
  announcementText: '',

  setEntered: (v) => set({ entered: v }),

  selectPreset: (preset) => {
    const cfg = CAMERA_PRESETS.find((p) => p.key === preset);
    if (!cfg) return;
    if (preset === 'lab') {
      syncHash('#/');
      set({
        cameraPreset: 'lab',
        previousPreset: 'lab',
        activeSection: 'neutral',
        activeObject: null,
        panelOpen: false,
        seated: false,
        resetCounter: get().resetCounter + 1,
        announcementText: 'Returned to Lab overview',
      });
      return;
    }
    const nextObj = cfg.defaultObject || null;
    const prevPreset = get().panelOpen ? get().previousPreset : get().cameraPreset;
    set({
      cameraPreset: preset,
      previousPreset: prevPreset,
      activeSection: cfg.accent,
      activeObject: nextObj,
      panelOpen: Boolean(nextObj),
      seated: false,
      announcementText: nextObj ? `Opened ${OBJECT_MAP[nextObj].label}` : `Moved to ${cfg.label}`,
    });
    if (nextObj) {
      syncHash(objectToHash(nextObj, get()));
    } else {
      syncHash(presetToHash(preset));
    }
  },

  selectObject: (obj, subId) => {
    const cfg = OBJECT_MAP[obj];
    if (!cfg) return;
    const isStool = obj === 'cs-stool';
    // One rule everywhere (QA #4): preserve the preset the visitor came from before opening panels
    const prevPreset = isStool
      ? 'cs'
      : get().panelOpen
        ? get().previousPreset
        : get().cameraPreset;

    const patch: Partial<LabState> = {
      previousPreset: prevPreset,
      cameraPreset: cfg.preset,
      activeSection: cfg.section,
      activeObject: obj,
      panelOpen: !isStool,
      seated: isStool,
      announcementText: isStool ? 'Seated at CS terminal. Press Escape to stand up.' : `Opened ${cfg.label}`,
    };
    if (obj === 'experience-shelf' && subId) patch.activeRoleId = subId;
    else if (obj === 'projects-table' && subId) patch.activeProjectId = subId;
    else if (obj === 'reading-shelf') patch.activeReflectionSlug = subId || null;

    set(patch);
    syncHash(objectToHash(obj, get()));
  },

  selectRole: (roleId) => {
    if (!ROLES.some((r) => r.id === roleId)) return;
    get().selectObject('experience-shelf', roleId);
  },

  selectProject: (projectId) => {
    if (!PROJECTS.some((p) => p.id === projectId)) return;
    get().selectObject('projects-table', projectId);
  },

  selectReflection: (slug) => {
    if (!REFLECTIONS.some((r) => r.slug === slug)) return;
    get().selectObject('reading-shelf', slug);
  },

  // QA #4: One rule everywhere — close/Escape returns camera to previousPreset, preset pressed state & hash synced
  closePanel: () => {
    const prev = get().previousPreset || 'lab';
    const prevCfg = CAMERA_PRESETS.find((p) => p.key === prev);
    syncHash(presetToHash(prev));
    set({
      panelOpen: false,
      activeObject: null,
      seated: false,
      cameraPreset: prev,
      activeSection: prevCfg ? prevCfg.accent : 'neutral',
      announcementText: `Closed panel, returned to ${prevCfg ? prevCfg.label : 'Lab'}`,
    });
  },

  standUp: () => {
    syncHash('#/cs');
    set({
      seated: false,
      activeObject: null,
      panelOpen: false,
      cameraPreset: 'cs',
      previousPreset: 'cs',
      activeSection: 'cs',
      announcementText: 'Stood up to CS bench preset',
    });
  },

  toggleLabels: () =>
    set((s) => ({
      labelsOn: !s.labelsOn,
      announcementText: !s.labelsOn ? 'Hotspot labels shown' : 'Hotspot labels hidden',
    })),

  toggleLighting: () =>
    set((s) => {
      const next = s.lightingPreset === 'night' ? 'day' : 'night';
      try {
        window.localStorage.setItem('lab.lightingPreset', next);
      } catch {
        // ignore storage errors
      }
      return {
        lightingPreset: next,
        announcementText: `Switched to ${next === 'night' ? 'Night shift' : 'Day shift'} lighting`,
      };
    }),

  toggleContents: () => set((s) => ({ contentsOpen: !s.contentsOpen })),
  setContentsOpen: (v) => set({ contentsOpen: v }),

  requestZoom: (delta) => set((s) => ({ zoomDelta: s.zoomDelta + delta })),

  resetView: () => {
    syncHash('#/');
    set((s) => ({
      cameraPreset: 'lab',
      previousPreset: 'lab',
      activeSection: 'neutral',
      activeObject: null,
      panelOpen: false,
      seated: false,
      resetCounter: s.resetCounter + 1,
      announcementText: 'Reset camera to Lab overview',
    }));
  },

  nextObject: () => {
    const cur = get().activeObject;
    if (cur === 'experience-shelf') {
      const idx = ROLES.findIndex((r) => r.id === get().activeRoleId);
      if (idx >= 0 && idx < ROLES.length - 1) {
        get().selectRole(ROLES[idx + 1].id);
        return;
      }
    }
    if (cur === 'projects-table') {
      const idx = PROJECTS.findIndex((p) => p.id === get().activeProjectId);
      if (idx >= 0 && idx < PROJECTS.length - 1) {
        get().selectProject(PROJECTS[idx + 1].id);
        return;
      }
    }
    const tourIdx = cur ? TOUR_ORDER.indexOf(cur) : -1;
    const next = TOUR_ORDER[(tourIdx + 1) % TOUR_ORDER.length];
    if (next === 'experience-shelf') get().selectObject('experience-shelf', ROLES[0].id);
    else if (next === 'projects-table') get().selectObject('projects-table', PROJECTS[0].id);
    else get().selectObject(next);
  },

  prevObject: () => {
    const cur = get().activeObject;
    if (cur === 'experience-shelf') {
      const idx = ROLES.findIndex((r) => r.id === get().activeRoleId);
      if (idx > 0) {
        get().selectRole(ROLES[idx - 1].id);
        return;
      }
    }
    if (cur === 'projects-table') {
      const idx = PROJECTS.findIndex((p) => p.id === get().activeProjectId);
      if (idx > 0) {
        get().selectProject(PROJECTS[idx - 1].id);
        return;
      }
    }
    const tourIdx = cur ? TOUR_ORDER.indexOf(cur) : 0;
    const prev = TOUR_ORDER[(tourIdx - 1 + TOUR_ORDER.length) % TOUR_ORDER.length];
    if (prev === 'experience-shelf') get().selectObject('experience-shelf', ROLES[ROLES.length - 1].id);
    else if (prev === 'projects-table') get().selectObject('projects-table', PROJECTS[PROJECTS.length - 1].id);
    else get().selectObject(prev);
  },

  applyHash: (rawHash: string) => {
    const clean = rawHash.replace(/^#\/?/, '').trim();
    if (!clean) {
      set({
        panelOpen: false,
        activeObject: null,
        seated: false,
        cameraPreset: 'lab',
        previousPreset: 'lab',
        activeSection: 'neutral',
      });
      return false;
    }
    const [seg, sub] = clean.split('/');
    switch (seg) {
      case 'cs':
        if (sub === 'stool') get().selectObject('cs-stool');
        else get().selectObject('cs-terminal');
        return true;
      case 'skills':
        get().selectObject('cs-rack');
        return true;
      case 'stats':
        get().selectObject('stats-table');
        return true;
      case 'math':
        get().selectObject('math-chalkboard');
        return true;
      case 'experience':
        get().selectObject('experience-shelf', sub && ROLES.some((r) => r.id === sub) ? sub : ROLES[0].id);
        return true;
      case 'projects':
        get().selectObject('projects-table', sub && PROJECTS.some((p) => p.id === sub) ? sub : PROJECTS[0].id);
        return true;
      case 'reading':
        get().selectObject('reading-shelf', sub && REFLECTIONS.some((r) => r.slug === sub) ? sub : undefined);
        return true;
      case 'education':
        get().selectObject('wall-frames');
        return true;
      case 'contact':
        get().selectObject('front-desk');
        return true;
      case 'resume':
        get().selectObject('resume-clipboard');
        return true;
      case 'connectome':
        get().selectObject('connectome-easter-egg');
        return true;
      case 'desk':
        get().selectPreset('desk');
        return true;
      default:
        return false;
    }
  },
}));
