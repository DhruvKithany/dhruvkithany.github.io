import { create } from 'zustand';
import { AccentKey, ObjectKey, PresetKey } from '../content/types';
import { CAMERA_PRESETS, OBJECT_MAP, TOUR_ORDER } from '../content/site';

interface LabState {
  entered: boolean;
  loadProgress: number;
  activeSection: AccentKey;
  activeObject: ObjectKey | null;
  cameraPreset: PresetKey;
  previousPreset: PresetKey;
  labelsOn: boolean;
  lightingPreset: 'night' | 'day';
  seated: boolean;
  panelOpen: boolean;
  contentsOpen: boolean;
  zoomDelta: number;
  resetCounter: number;

  setEntered: (v: boolean) => void;
  setLoadProgress: (v: number) => void;
  selectPreset: (preset: PresetKey) => void;
  selectObject: (obj: ObjectKey) => void;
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
}

export const useLabStore = create<LabState>((set, get) => ({
  entered: false,
  loadProgress: 0,
  activeSection: 'neutral',
  activeObject: null,
  cameraPreset: 'lab',
  previousPreset: 'lab',
  labelsOn: true,
  lightingPreset: 'night',
  seated: false,
  panelOpen: false,
  contentsOpen: typeof window !== 'undefined' ? window.innerWidth > 900 : true,
  zoomDelta: 0,
  resetCounter: 0,

  setEntered: (v) => set({ entered: v }),
  setLoadProgress: (v) => set({ loadProgress: v }),

  selectPreset: (preset) => {
    const cfg = CAMERA_PRESETS.find((p) => p.key === preset);
    if (!cfg) return;
    if (preset === 'lab') {
      set({
        cameraPreset: 'lab',
        previousPreset: 'lab',
        activeSection: 'neutral',
        activeObject: null,
        panelOpen: false,
        seated: false,
        resetCounter: get().resetCounter + 1,
      });
      return;
    }
    set({
      cameraPreset: preset,
      previousPreset: preset,
      activeSection: cfg.accent,
      activeObject: cfg.defaultObject || null,
      panelOpen: Boolean(cfg.defaultObject),
      seated: false,
    });
  },

  selectObject: (obj) => {
    const cfg = OBJECT_MAP[obj];
    if (!cfg) return;
    const isStool = obj === 'cs-stool';
    set({
      previousPreset: get().cameraPreset,
      cameraPreset: cfg.preset,
      activeSection: cfg.section,
      activeObject: obj,
      panelOpen: !isStool,
      seated: isStool,
    });
  },

  closePanel: () => {
    const prev = get().previousPreset || 'lab';
    const prevCfg = CAMERA_PRESETS.find((p) => p.key === prev);
    set({
      panelOpen: false,
      activeObject: null,
      seated: false,
      cameraPreset: prev,
      activeSection: prevCfg ? prevCfg.accent : 'neutral',
    });
  },

  standUp: () => {
    set({
      seated: false,
      activeObject: null,
      panelOpen: false,
      cameraPreset: 'cs',
      activeSection: 'cs',
    });
  },

  toggleLabels: () => set((s) => ({ labelsOn: !s.labelsOn })),

  toggleLighting: () =>
    set((s) => ({ lightingPreset: s.lightingPreset === 'night' ? 'day' : 'night' })),

  toggleContents: () => set((s) => ({ contentsOpen: !s.contentsOpen })),
  setContentsOpen: (v) => set({ contentsOpen: v }),

  requestZoom: (delta) => set((s) => ({ zoomDelta: s.zoomDelta + delta })),

  resetView: () =>
    set((s) => ({
      cameraPreset: 'lab',
      previousPreset: 'lab',
      activeSection: 'neutral',
      activeObject: null,
      panelOpen: false,
      seated: false,
      resetCounter: s.resetCounter + 1,
    })),

  nextObject: () => {
    const cur = get().activeObject;
    const idx = cur ? TOUR_ORDER.indexOf(cur) : -1;
    const next = TOUR_ORDER[(idx + 1) % TOUR_ORDER.length];
    get().selectObject(next);
  },

  prevObject: () => {
    const cur = get().activeObject;
    const idx = cur ? TOUR_ORDER.indexOf(cur) : 0;
    const prev = TOUR_ORDER[(idx - 1 + TOUR_ORDER.length) % TOUR_ORDER.length];
    get().selectObject(prev);
  },
}));
