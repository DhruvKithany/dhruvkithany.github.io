import { create } from 'zustand';
import { AccentKey, ObjectKey, PresetKey, ViewpointId } from '../content/types';
import { CAMERA_PRESETS, OBJECT_MAP, RECRUITER_TOUR_ORDER, TOUR_ORDER, VIEWPOINTS } from '../content/site';
import { ROLES } from '../content/roles';
import { RESEARCH_LABS } from '../content/research';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { SKILLS } from '../content/about';
import { detectCapabilities } from '../utils/capabilities';
import { isCanvasDragClickBlocked } from '../utils/dragGuard';

interface LabState {
  entered: boolean;
  loaderForced: boolean;
  tourActive: boolean;
  tourMode: 'recruiter' | 'full';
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
  activeViewpoint: ViewpointId | null;
  panelOpen: boolean;
  contentsOpen: boolean;
  openAccordion: string | null;
  zoomDelta: number;
  resetCounter: number;
  flyNonce: number;
  announcementText: string;
  hoveredTooltip: { text: string; x?: number; y?: number } | null;
  terminalStarted: boolean;
  terminalDone: boolean;
  terminalTypedChars: number;
  terminalScrollOffset: number;
  terminalInput: string;
  terminalExtraLines: string[];

  setEntered: (v: boolean) => void;
  setHoveredTooltip: (tip: { text: string; x?: number; y?: number } | null) => void;
  announce: (text: string) => void;
  setTerminalState: (
    patch: Partial<{
      terminalStarted: boolean;
      terminalDone: boolean;
      terminalTypedChars: number;
      terminalScrollOffset: number;
      terminalInput: string;
      terminalExtraLines: string[];
    }>
  ) => void;
  openLoader: () => void;
  dismissHint: () => void;
  setManualOrbit: (v: boolean) => void;
  selectPreset: (preset: PresetKey, updateHistory?: boolean) => void;
  selectObject: (obj: ObjectKey, subId?: string, anchor?: string | null, updateHistory?: boolean) => void;
  selectRole: (roleId: string) => void;
  selectLab: (labId: string) => void;
  selectProject: (projectId: string) => void;
  selectSkillGroup: (groupId: string) => void;
  selectReflection: (slug: string) => void;
  startTour: (mode?: 'recruiter' | 'full') => void;
  endTour: () => void;
  closePanel: () => void;
  standUp: () => void;
  enterViewpoint: (id: ViewpointId, updateHistory?: boolean) => void;
  exitViewpoint: (updateHistory?: boolean) => void;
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
  if (obj === 'cs-terminal' || obj === 'cs-stool') return '02';
  if (obj === 'experience-shelf') return '05';
  if (obj === 'research-bench') return '06';
  if (obj === 'projects-table') return '07';
  if (obj === 'reading-shelf') return '08';
  if (obj === 'front-desk' || obj === 'resume-clipboard') return '09';
  return null;
}

let hasSpaSubEntry = false;

function normalizeOverviewHash(h: string): string {
  return !h || h === '#' || h === '#/' ? '#/' : h;
}

function syncHash(hash: string, options?: { replace?: boolean; updateHistory?: boolean }) {
  if (typeof window === 'undefined' || options?.updateHistory === false) return;
  const target = normalizeOverviewHash(hash);
  const current = normalizeOverviewHash(window.location.hash);

  // Returning cleanly to Overview (`#/`) from an internal SPA entry
  if (target === '#/') {
    if (hasSpaSubEntry || (window.history.state && (window.history.state as { labSub?: boolean }).labSub)) {
      hasSpaSubEntry = false;
      window.history.back();
      return;
    }
    if (current !== '#/') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    return;
  }

  if (current === target) return;
  const alreadySub = hasSpaSubEntry || Boolean(window.history.state && (window.history.state as { labSub?: boolean }).labSub);
  if (options?.replace || alreadySub) {
    window.history.replaceState(hasSpaSubEntry ? { labSub: true } : window.history.state, '', target);
  } else {
    hasSpaSubEntry = true;
    window.history.pushState({ labSub: true }, '', target);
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
  entered: typeof window !== 'undefined' ? detectCapabilities().webglAvailable : true,
  loaderForced: false,
  tourActive: false,
  tourMode: 'recruiter',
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
  labelsOn:
    typeof window !== 'undefined' &&
    window.localStorage.getItem('lab.labelsOn') === 'false'
      ? false
      : true,
  lightingPreset: 'night',
  seated: false,
  activeViewpoint: null,
  panelOpen: false,
  contentsOpen: false,
  openAccordion: null,
  zoomDelta: 0,
  resetCounter: 0,
  flyNonce: 0,
  announcementText: '',
  hoveredTooltip: null,
  terminalStarted: false,
  terminalDone: false,
  terminalTypedChars: 0,
  terminalScrollOffset: 0,
  terminalInput: '',
  terminalExtraLines: [],

  setHoveredTooltip: (tip) => set({ hoveredTooltip: tip }),
  announce: (text) => set({ announcementText: text }),
  setTerminalState: (patch) => set(patch),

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

  selectPreset: (preset, updateHistory = true) => {
    const cfg = CAMERA_PRESETS.find((p) => p.key === preset);
    if (!cfg) return;
    get().dismissHint();
    if (preset === 'lab') {
      syncHash('#/', { updateHistory });
      set((s) => ({
        cameraPreset: 'lab',
        previousPreset: 'lab',
        activeSection: 'neutral',
        activeObject: null,
        activeViewpoint: null,
        projectsFocused: false,
        activeSkillGroupId: null,
        activePanelAnchor: null,
        panelOpen: false,
        tourActive: false,
        seated: false,
        manualOrbit: false,
        openAccordion: null,
        hoveredTooltip: null,
        resetCounter: s.resetCounter + 1,
        flyNonce: s.flyNonce + 1,
        announcementText: 'Returned to Lab overview',
      }));
      return;
    }
    const nextObj = cfg.defaultObject || null;
    const prevPreset = get().panelOpen ? get().previousPreset : get().cameraPreset;
    const patch: Partial<LabState> = {
      activeViewpoint: null,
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
      hoveredTooltip: null,
      flyNonce: get().flyNonce + 1,
      announcementText: nextObj ? `Opened ${OBJECT_MAP[nextObj].label}` : `Moved to ${cfg.label}`,
    };
    if (nextObj === 'experience-shelf') patch.activeRoleId = ROLES[0].id;
    else if (nextObj === 'research-bench') patch.activeLabId = RESEARCH_LABS[0].id;
    else if (nextObj === 'projects-table') patch.activeProjectId = PROJECTS[0].id;
    set(patch);
    if (nextObj) {
      syncHash(objectToHash(nextObj, get()), { updateHistory });
    } else {
      syncHash(presetToHash(preset), { updateHistory });
    }
  },

  selectObject: (obj, subId, anchor = null, updateHistory = true) => {
    if (updateHistory && isCanvasDragClickBlocked()) return;
    const cfg = OBJECT_MAP[obj];
    if (!cfg) return;
    get().dismissHint();
    const isStool = obj === 'cs-stool';
    const curViewpoint = get().activeViewpoint;
    const stayInViewpoint = Boolean(curViewpoint) && !isStool && obj !== 'about-overview';

    const prevPreset = isStool
      ? 'lab'
      : get().panelOpen
        ? get().previousPreset
        : get().cameraPreset;

    const patch: Partial<LabState> = {
      previousPreset: prevPreset,
      cameraPreset: stayInViewpoint ? get().cameraPreset : cfg.preset,
      activeSection: cfg.section,
      activeObject: obj,
      activeViewpoint: stayInViewpoint ? curViewpoint : null,
      activePanelAnchor: anchor,
      panelOpen: !isStool,
      seated: isStool,
      manualOrbit: stayInViewpoint ? get().manualOrbit : false,
      openAccordion: accordionForObject(obj),
      hoveredTooltip: null,
      flyNonce: stayInViewpoint ? get().flyNonce : get().flyNonce + 1,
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
    if (!stayInViewpoint) {
      syncHash(objectToHash(obj, get()), { updateHistory });
    }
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

  startTour: (mode = 'recruiter') => {
    get().setEntered(true);
    set({ tourActive: true, tourMode: mode, activeViewpoint: null, contentsOpen: false, hoveredTooltip: null });
    const order = mode === 'recruiter' ? RECRUITER_TOUR_ORDER : TOUR_ORDER;
    get().selectObject(order[0]);
  },

  endTour: () => {
    set({ activeViewpoint: null });
    get().selectObject('front-desk');
    set({ tourActive: false, announcementText: 'Ended recruiter tour — Contact' });
  },

  closePanel: () => {
    const curViewpoint = get().activeViewpoint;
    if (curViewpoint) {
      set({
        panelOpen: false,
        activeObject: null,
        tourActive: false,
        projectsFocused: false,
        activeSkillGroupId: null,
        activePanelAnchor: null,
        hoveredTooltip: null,
        openAccordion: null,
        announcementText: `Closed panel`,
      });
      return;
    }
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
      hoveredTooltip: null,
      openAccordion: null,
      cameraPreset: prev,
      activeSection: prevCfg ? prevCfg.accent : 'neutral',
      flyNonce: s.flyNonce + 1,
      announcementText: `Closed panel, returned to ${prevCfg ? prevCfg.label : 'Lab'}`,
    }));
  },

  enterViewpoint: (id, updateHistory = true) => {
    if (updateHistory && isCanvasDragClickBlocked()) return;
    const vp = VIEWPOINTS.find((v) => v.id === id);
    if (!vp) return;
    get().dismissHint();
    const mappedPreset: PresetKey = id === 'mathematics' ? 'math' : id;
    set((s) => ({
      activeViewpoint: id,
      panelOpen: false,
      activeObject: null,
      tourActive: false,
      projectsFocused: false,
      activeSkillGroupId: null,
      activePanelAnchor: null,
      seated: false,
      manualOrbit: false,
      contentsOpen: false,
      openAccordion: null,
      hoveredTooltip: null,
      cameraPreset: mappedPreset,
      previousPreset: 'lab',
      activeSection: id === 'mathematics' ? 'math' : id,
      flyNonce: s.flyNonce + 1,
      announcementText: `Standing at ${vp.label}. Drag or use arrow keys to look around. Escape to step back.`,
    }));
    syncHash(`#/view/${id}`, { updateHistory });
  },

  exitViewpoint: (updateHistory = true) => {
    syncHash('#/', { updateHistory });
    set((s) => ({
      activeViewpoint: null,
      panelOpen: false,
      activeObject: null,
      tourActive: false,
      projectsFocused: false,
      activeSkillGroupId: null,
      activePanelAnchor: null,
      seated: false,
      manualOrbit: false,
      hoveredTooltip: null,
      openAccordion: null,
      cameraPreset: 'lab',
      previousPreset: 'lab',
      activeSection: 'neutral',
      flyNonce: s.flyNonce + 1,
      announcementText: 'Stepped back to Overview',
    }));
  },

  standUp: () => {
    syncHash('#/cs', { replace: true });
    set((s) => ({
      seated: false,
      activeViewpoint: null,
      activeObject: 'cs-terminal',
      panelOpen: true,
      cameraPreset: 'cs',
      previousPreset: 'lab',
      activeSection: 'cs',
      manualOrbit: false,
      openAccordion: null,
      flyNonce: s.flyNonce + 1,
      announcementText: 'Stood up to Computer Science',
    }));
  },

  toggleLabels: () =>
    set((s) => {
      const next = !s.labelsOn;
      try {
        window.localStorage.setItem('lab.labelsOn', String(next));
      } catch {
        // ignore storage errors
      }
      return {
        labelsOn: next,
        announcementText: next ? 'Hotspot labels shown' : 'Hotspot labels hidden',
      };
    }),

  setLightingPreset: () =>
    set(() => ({
      lightingPreset: 'night',
      announcementText: 'Night shift lighting active',
    })),

  toggleLighting: () => {
    set({ lightingPreset: 'night' });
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
      activeViewpoint: null,
      tourActive: false,
      projectsFocused: false,
      activeSkillGroupId: null,
      activePanelAnchor: null,
      panelOpen: false,
      seated: false,
      manualOrbit: false,
      hoveredTooltip: null,
      openAccordion: null,
      resetCounter: s.resetCounter + 1,
      flyNonce: s.flyNonce + 1,
      announcementText: 'Reset camera to Lab overview',
    }));
  },

  nextObject: () => {
    const order = get().tourActive && get().tourMode === 'recruiter' ? RECRUITER_TOUR_ORDER : TOUR_ORDER;
    const cur = get().activeObject;
    const tourIdx = cur ? order.indexOf(cur) : -1;
    const next = order[(tourIdx + 1) % order.length];
    if (next === 'experience-shelf') get().selectObject('experience-shelf', ROLES[0].id);
    else if (next === 'research-bench') get().selectObject('research-bench', RESEARCH_LABS[0].id);
    else if (next === 'projects-table') get().selectObject('projects-table', PROJECTS[0].id);
    else get().selectObject(next);
  },

  prevObject: () => {
    const order = get().tourActive && get().tourMode === 'recruiter' ? RECRUITER_TOUR_ORDER : TOUR_ORDER;
    const cur = get().activeObject;
    const tourIdx = cur ? order.indexOf(cur) : 0;
    if (get().tourActive && tourIdx <= 0) return;
    const prev = order[(tourIdx - 1 + order.length) % order.length];
    if (prev === 'experience-shelf') get().selectObject('experience-shelf', ROLES[0].id);
    else if (prev === 'research-bench') get().selectObject('research-bench', RESEARCH_LABS[0].id);
    else if (prev === 'projects-table') get().selectObject('projects-table', PROJECTS[0].id);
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
        activeViewpoint: null,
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
    case 'lab':
        get().selectPreset('lab', false);
        return true;
      case 'about':
        get().selectObject('about-overview', undefined, anchor, false);
        return true;
      case 'cs':
        if (sub === 'stool') get().selectObject('cs-stool', undefined, null, false);
        else get().selectObject('cs-terminal', undefined, null, false);
        return true;
      case 'skills':
        get().selectObject('cs-rack', sub && SKILLS.groups.some((g) => g.id === sub) ? sub : undefined, anchor, false);
        return true;
      case 'stats':
        get().selectObject('stats-table', undefined, null, false);
        return true;
      case 'math':
        get().selectObject('math-chalkboard', undefined, null, false);
        return true;
      case 'experience':
        get().selectObject('experience-shelf', sub && ROLES.some((r) => r.id === sub) ? sub : ROLES[0].id, null, false);
        return true;
      case 'research':
        get().selectObject('research-bench', sub && RESEARCH_LABS.some((l) => l.id === sub) ? sub : RESEARCH_LABS[0].id, null, false);
        return true;
      case 'projects':
        get().selectObject('projects-table', sub && PROJECTS.some((p) => p.id === sub) ? sub : undefined, null, false);
        return true;
      case 'reading':
        get().selectObject('reading-shelf', sub && REFLECTIONS.some((r) => r.slug === sub) ? sub : undefined, null, false);
        return true;
      case 'education':
        get().selectObject('wall-frames', undefined, anchor, false);
        return true;
      case 'contact':
      case 'desk':
        get().selectObject('front-desk', undefined, null, false);
        return true;
      case 'view': {
        const vp = VIEWPOINTS.find((v) => v.id === sub);
        if (vp) {
          get().enterViewpoint(vp.id, false);
          return true;
        }
        return false;
      }
      default:
        return false;
    }
  },
}));
