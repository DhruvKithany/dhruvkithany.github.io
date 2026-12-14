import { create } from 'zustand';
import { AccentKey, ObjectKey, PresetKey } from '../content/types';
import { CAMERA_PRESETS, OBJECT_MAP, TOUR_ORDER } from '../content/site';
import { ROLES } from '../content/roles';
import { RESEARCH_LABS } from '../content/research';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { SKILLS } from '../content/about';

interface LabState {
  entered: boolean;
  loaderForced: boolean;
  tourActive: boolean;
  hintDismissed: boolean;
  activeSection: AccentKey;
  activeObject: ObjectKey | null;
  activeRoleId: string;
  activeLabId: string;
  activeProjectId: string;
  projectsFocused: boolean;
  activeSkillGroupId: string | null;
  activePanelAnchor: string | null;
  activeReflectionSlug: string | null;
  cameraPreset: PresetKey;
  previousPreset: PresetKey;
  manualOrbit: boolean;
  labelsOn: boolean;
  lightingPreset: 'night' | 'day';
  seated: boolean;
  panelOpen: boolean;
  contentsOpen: boolean;
  openAccordion: string | null;
  zoomDelta: number;
  resetCounter: number;
  flyNonce: number;
  announcementText: string;

  setEntered: (v: boolean) => void;
  openLoader: () => void;
  dismissHint: () => void;
  setManualOrbit: (v: boolean) => void;
  selectPreset: (preset: PresetKey) => void;
  selectObject: (obj: ObjectKey, subId?: string, anchor?: string | null) => void;
  selectRole: (roleId: string) => void;
  selectLab: (labId: string) => void;
  selectProject: (projectId: string) => void;
  selectSkillGroup: (groupId: string) => void;
  selectReflection: (slug: string) => void;
  startTour: () => void;
  endTour: () => void;
  closePanel: () => void;
  standUp: () => void;
  toggleLabels: () => void;
  toggleLighting: () => void;
  setLightingPreset: (preset: 'night' | 'day') => void;
  toggleContents: () => void;
  setContentsOpen: (v: boolean) => void;
  toggleAccordion: (group: string) => void;
  requestZoom: (delta: number) => void;
  resetSectionView: () => void;
  resetView: () => void;
  nextObject: () => void;
  prevObject: () => void;
  applyHash: (hash: string) => boolean;
}

function accordionForObject(obj: ObjectKey): string | null {
  if (obj === 'experience-shelf') return '05';
  if (obj === 'research-bench') return '06';
  if (obj === 'projects-table') return '07';
  if (obj === 'reading-shelf') return '08';
  if (obj === 'front-desk' || obj === 'resume-clipboard') return '09';
  return null;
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
    case 'about-overview':
      return '#/about';
    case 'cs-terminal':
      return '#/cs';
    case 'cs-rack':
      return state.activeSkillGroupId ? `#/skills/${state.activeSkillGroupId}` : '#/skills';
    case 'cs-stool':
      return '#/cs/stool';
    case 'stats-table':
      return '#/stats';
    case 'math-chalkboard':
      return '#/math';
    case 'experience-shelf':
      return `#/experience/${state.activeRoleId}`;
    case 'research-bench':
      return `#/research/${state.activeLabId}`;
    case 'projects-table':
      return state.projectsFocused ? `#/projects/${state.activeProjectId}` : '#/projects';
    case 'reading-shelf':
      return state.activeReflectionSlug ? `#/reading/${state.activeReflectionSlug}` : '#/reading';
    case 'wall-frames':
      return state.activePanelAnchor ? `#/education#${state.activePanelAnchor}` : '#/education';
    case 'front-desk':
      return '#/contact';
    case 'resume-clipboard':
      return '#/resume';
    case 'connectome-easter-egg':
      return '#/connectome';
  }
}

export const useLabStore = create<LabState>((set, get) => ({
  entered:
    typeof window !== 'undefined' &&
    window.sessionStorage.getItem('lab.entered') === 'true',
  loaderForced: false,
  tourActive: false,
  hintDismissed:
    typeof window !== 'undefined' &&
    window.sessionStorage.getItem('lab.hintDismissed') === 'true',
  activeSection: 'neutral',
  activeObject: null,
  activeRoleId: ROLES[0].id,
  activeLabId: RESEARCH_LABS[0].id,
  activeProjectId: PROJECTS[0].id,
  projectsFocused: false,
  activeSkillGroupId: null,
  activePanelAnchor: null,
  activeReflectionSlug: null,
  cameraPreset: 'lab',
  previousPreset: 'lab',
  manualOrbit: false,
  labelsOn: true,
  lightingPreset:
    typeof window !== 'undefined' &&
    window.localStorage.getItem('lab.lightingPreset') === 'day'
      ? 'day'
      : 'night',
  seated: false,
  panelOpen: false,
  contentsOpen: false,
  openAccordion: null,
  zoomDelta: 0,
  resetCounter: 0,
  flyNonce: 0,
  announcementText: '',

  setEntered: (v) => {
    try {
      window.sessionStorage.setItem('lab.entered', v ? 'true' : 'false');
    } catch {
      // ignore storage errors
    }
    set({ entered: v, loaderForced: false });
  },

  openLoader: () => set({ entered: false, loaderForced: true, announcementText: 'Opened lab boot sequence' }),

  dismissHint: () => {
    if (get().hintDismissed) return;
    try {
      window.sessionStorage.setItem('lab.hintDismissed', 'true');
    } catch {
      // ignore storage errors
    }
    set({ hintDismissed: true });
  },

  setManualOrbit: (v) => set({ manualOrbit: v }),

  selectPreset: (preset) => {
    const cfg = CAMERA_PRESETS.find((p) => p.key === preset);
    if (!cfg) return;
    get().dismissHint();
    if (preset === 'lab') {
      syncHash('#/');
      set((s) => ({
        cameraPreset: 'lab',
        previousPreset: 'lab',
        activeSection: 'neutral',
        activeObject: null,
        projectsFocused: false,
        activeSkillGroupId: null,
        activePanelAnchor: null,
        panelOpen: false,
        tourActive: false,
        seated: false,
        manualOrbit: false,
        openAccordion: null,
        resetCounter: s.resetCounter + 1,
        flyNonce: s.flyNonce + 1,
        announcementText: 'Returned to Lab overview',
      }));
      return;
    }
    const nextObj = cfg.defaultObject || null;
    const prevPreset = get().panelOpen ? get().previousPreset : get().cameraPreset;
    const patch: Partial<LabState> = {
      cameraPreset: preset,
      previousPreset: prevPreset,
      activeSection: cfg.accent,
      activeObject: nextObj,
      projectsFocused: false,
      activeSkillGroupId: null,
      activePanelAnchor: null,
      panelOpen: Boolean(nextObj),
      seated: false,
      manualOrbit: false,
      openAccordion: nextObj ? accordionForObject(nextObj) : null,
      flyNonce: get().flyNonce + 1,
      announcementText: nextObj ? `Opened ${OBJECT_MAP[nextObj].label}` : `Moved to ${cfg.label}`,
    };
    if (nextObj === 'experience-shelf') patch.activeRoleId = ROLES[0].id;
    else if (nextObj === 'research-bench') patch.activeLabId = RESEARCH_LABS[0].id;
    else if (nextObj === 'projects-table') patch.activeProjectId = PROJECTS[0].id;
    set(patch);
    if (nextObj) {
      syncHash(objectToHash(nextObj, get()));
    } else {
      syncHash(presetToHash(preset));
    }
  },

  selectObject: (obj, subId, anchor = null) => {
    const cfg = OBJECT_MAP[obj];
    if (!cfg) return;
    get().dismissHint();
    const isStool = obj === 'cs-stool';
    const prevPreset = isStool
      ? 'lab'
      : get().panelOpen
        ? get().previousPreset
        : get().cameraPreset;

    const patch: Partial<LabState> = {
      previousPreset: prevPreset,
      cameraPreset: cfg.preset,
      activeSection: cfg.section,
      activeObject: obj,
      activePanelAnchor: anchor,
      panelOpen: !isStool,
      seated: isStool,
      manualOrbit: false,
      openAccordion: accordionForObject(obj),
      flyNonce: get().flyNonce + 1,
      announcementText: isStool ? 'Seated at CS terminal. Type "help" or press Escape to stand.' : `Opened ${cfg.label}`,
    };
    if (obj === 'experience-shelf') patch.activeRoleId = subId || ROLES[0].id;
    else if (obj === 'research-bench') patch.activeLabId = subId || RESEARCH_LABS[0].id;
    else if (obj === 'projects-table') {
      patch.activeProjectId = subId || PROJECTS[0].id;
      patch.projectsFocused = Boolean(subId);
    } else if (obj === 'cs-rack') {
      patch.activeSkillGroupId = subId || null;
    } else if (obj === 'reading-shelf') {
      patch.activeReflectionSlug = subId || null;
    }

    set(patch);
    syncHash(objectToHash(obj, get()));
  },

  selectRole: (roleId) => {
    if (!ROLES.some((r) => r.id === roleId)) return;
    get().selectObject('experience-shelf', roleId);
  },

  selectLab: (labId) => {
    if (!RESEARCH_LABS.some((l) => l.id === labId)) return;
    get().selectObject('research-bench', labId);
  },

  selectProject: (projectId) => {
    if (!PROJECTS.some((p) => p.id === projectId)) return;
    get().selectObject('projects-table', projectId);
  },

  selectSkillGroup: (groupId) => {
    if (!SKILLS.groups.some((g) => g.id === groupId)) return;
    get().selectObject('cs-rack', groupId);
  },

  selectReflection: (slug) => {
    if (!REFLECTIONS.some((r) => r.slug === slug)) return;
    get().selectObject('reading-shelf', slug);
  },

  startTour: () => {
    get().setEntered(true);
    set({ tourActive: true });
    get().selectObject(TOUR_ORDER[0]);
  },

  endTour: () => {
    set({ tourActive: false, announcementText: 'Ended guided tour' });
    get().closePanel();
  },

  closePanel: () => {
    const prev = get().previousPreset || 'lab';
    const prevCfg = CAMERA_PRESETS.find((p) => p.key === prev);
    syncHash(presetToHash(prev));
    set((s) => ({
      panelOpen: false,
      activeObject: null,
      tourActive: false,
      projectsFocused: false,
      activeSkillGroupId: null,
      activePanelAnchor: null,
      seated: false,
      manualOrbit: false,
      openAccordion: null,
      cameraPreset: prev,
      activeSection: prevCfg ? prevCfg.accent : 'neutral',
      flyNonce: s.flyNonce + 1,
      announcementText: `Closed panel, returned to ${prevCfg ? prevCfg.label : 'Lab'}`,
    }));
  },

  standUp: () => {
    syncHash('#/cs');
    set((s) => ({
      seated: false,
      activeObject: 'cs-terminal',
      panelOpen: true,
      cameraPreset: 'cs',
      previousPreset: 'lab',
      activeSection: 'cs',
      manualOrbit: false,
      openAccordion: null,
      flyNonce: s.flyNonce + 1,
      announcementText: 'Stood up to Computer Science bench',
    }));
  },

  toggleLabels: () =>
    set((s) => ({
      labelsOn: !s.labelsOn,
      announcementText: !s.labelsOn ? 'Hotspot labels shown' : 'Hotspot labels hidden',
    })),

  setLightingPreset: (next) =>
    set(() => {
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

  toggleLighting: () => {
    const next = get().lightingPreset === 'night' ? 'day' : 'night';
    get().setLightingPreset(next);
  },

  toggleContents: () => set((s) => ({ contentsOpen: !s.contentsOpen })),
  setContentsOpen: (v) => set({ contentsOpen: v }),

  toggleAccordion: (group) =>
    set((s) => ({ openAccordion: s.openAccordion === group ? null : group })),

  requestZoom: (delta) => set((s) => ({ zoomDelta: s.zoomDelta + delta })),

  resetSectionView: () =>
    set((s) => ({
      manualOrbit: false,
      flyNonce: s.flyNonce + 1,
      announcementText: s.activeObject
        ? `Re-centered ${OBJECT_MAP[s.activeObject].label}`
        : 'Re-centered camera',
    })),

  resetView: () => {
    syncHash('#/');
    set((s) => ({
      cameraPreset: 'lab',
      previousPreset: 'lab',
      activeSection: 'neutral',
      activeObject: null,
      tourActive: false,
      projectsFocused: false,
      activeSkillGroupId: null,
      activePanelAnchor: null,
      panelOpen: false,
      seated: false,
      manualOrbit: false,
      openAccordion: null,
      resetCounter: s.resetCounter + 1,
      flyNonce: s.flyNonce + 1,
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
    if (cur === 'research-bench') {
      const idx = RESEARCH_LABS.findIndex((l) => l.id === get().activeLabId);
      if (idx >= 0 && idx < RESEARCH_LABS.length - 1) {
        get().selectLab(RESEARCH_LABS[idx + 1].id);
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
    else if (next === 'research-bench') get().selectObject('research-bench', RESEARCH_LABS[0].id);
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
    if (cur === 'research-bench') {
      const idx = RESEARCH_LABS.findIndex((l) => l.id === get().activeLabId);
      if (idx > 0) {
        get().selectLab(RESEARCH_LABS[idx - 1].id);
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
    if (get().tourActive && tourIdx <= 0) return;
    const prev = TOUR_ORDER[(tourIdx - 1 + TOUR_ORDER.length) % TOUR_ORDER.length];
    if (prev === 'experience-shelf') get().selectObject('experience-shelf', ROLES[ROLES.length - 1].id);
    else if (prev === 'research-bench') get().selectObject('research-bench', RESEARCH_LABS[RESEARCH_LABS.length - 1].id);
    else if (prev === 'projects-table') get().selectObject('projects-table', PROJECTS[PROJECTS.length - 1].id);
    else get().selectObject(prev);
  },

  applyHash: (rawHash: string) => {
    const [routePart, anchorPart] = rawHash.replace(/^#\/?/, '').split('#');
    const clean = (routePart || '').trim();
    const anchor = anchorPart ? anchorPart.trim() : null;
    if (!clean) {
      set({
        panelOpen: false,
        activeObject: null,
        projectsFocused: false,
        activeSkillGroupId: null,
        activePanelAnchor: null,
        seated: false,
        manualOrbit: false,
        openAccordion: null,
        cameraPreset: 'lab',
        previousPreset: 'lab',
        activeSection: 'neutral',
      });
      return false;
    }
    const [seg, sub] = clean.split('/');
    get().setEntered(true);
    switch (seg) {
      case 'about':
        get().selectObject('about-overview', undefined, anchor);
        return true;
      case 'cs':
        if (sub === 'stool') get().selectObject('cs-stool');
        else get().selectObject('cs-terminal');
        return true;
      case 'skills':
        get().selectObject('cs-rack', sub && SKILLS.groups.some((g) => g.id === sub) ? sub : undefined, anchor);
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
      case 'research':
        get().selectObject('research-bench', sub && RESEARCH_LABS.some((l) => l.id === sub) ? sub : RESEARCH_LABS[0].id);
        return true;
      case 'projects':
        get().selectObject('projects-table', sub && PROJECTS.some((p) => p.id === sub) ? sub : undefined);
        return true;
      case 'reading':
        get().selectObject('reading-shelf', sub && REFLECTIONS.some((r) => r.slug === sub) ? sub : undefined);
        return true;
      case 'education':
        get().selectObject('wall-frames', undefined, anchor);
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
