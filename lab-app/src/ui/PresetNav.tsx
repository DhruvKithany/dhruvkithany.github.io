import { CAMERA_PRESETS } from '../content/site';
import { ObjectKey, PresetKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

// Pressed state matches all 11 canonical sections
const OBJECT_PRIMARY_PRESET: Partial<Record<ObjectKey, PresetKey>> = {
  'about-overview': 'about',
  'cs-terminal': 'cs',
  'cs-stool': 'cs',
  'stats-table': 'stats',
  'math-chalkboard': 'math',
  'experience-shelf': 'experience',
  'research-bench': 'research',
  'projects-table': 'projects',
  'reading-shelf': 'reading',
  'front-desk': 'contact',
  'resume-clipboard': 'contact',
  'cs-rack': 'skills',
  'wall-frames': 'education',
};

export function PresetNav({ sceneBarClass = '' }: { sceneBarClass?: string }) {
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeViewpoint = useLabStore((s) => s.activeViewpoint);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const manualOrbit = useLabStore((s) => s.manualOrbit);
  const selectPreset = useLabStore((s) => s.selectPreset);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  const pressedPreset: PresetKey | null = activeViewpoint || manualOrbit
    ? null
    : panelOpen && activeObject
      ? (OBJECT_PRIMARY_PRESET[activeObject] ?? null)
      : !panelOpen
        ? cameraPreset
        : null;

  return (
    <nav className={`preset-ruler ${sceneBarClass}`} aria-label="Camera presets">
      {CAMERA_PRESETS.map((p) => {
        const active = pressedPreset === p.key;
        return (
          <button
            key={p.key}
            type="button"
            className="ruler-seg"
            aria-pressed={active}
            onClick={() => selectPreset(p.key)}
          >
            <span className="ruler-lbl">{p.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
