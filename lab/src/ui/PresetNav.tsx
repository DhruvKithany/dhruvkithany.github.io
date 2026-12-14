import { CAMERA_PRESETS } from '../content/site';
import { ObjectKey, PresetKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

// N5: Pressed state matches the actual open panel's primary preset
const OBJECT_PRIMARY_PRESET: Partial<Record<ObjectKey, PresetKey>> = {
  'cs-terminal': 'cs',
  'cs-stool': 'cs',
  'stats-table': 'stats',
  'math-chalkboard': 'math',
  'experience-shelf': 'experience',
  'research-bench': 'research',
  'projects-table': 'projects',
  'reading-shelf': 'reading',
  'front-desk': 'desk',
};

export function PresetNav({ sceneBarClass = '' }: { sceneBarClass?: string }) {
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeObject = useLabStore((s) => s.activeObject);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const manualOrbit = useLabStore((s) => s.manualOrbit);
  const selectPreset = useLabStore((s) => s.selectPreset);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  const pressedPreset: PresetKey | null = manualOrbit
    ? null
    : panelOpen && activeObject
      ? (OBJECT_PRIMARY_PRESET[activeObject] ?? null)
      : !panelOpen
        ? cameraPreset
        : null;

  return (
    <nav className={`preset-ruler ${sceneBarClass}`} aria-label="Camera presets">
      {CAMERA_PRESETS.map((p, idx) => {
        const active = pressedPreset === p.key;
        const num = String(idx + 1).padStart(2, '0');
        return (
          <button
            key={p.key}
            type="button"
            className="ruler-seg"
            aria-pressed={active}
            onClick={() => selectPreset(p.key)}
          >
            <span className="ruler-num">{num}</span>
            <span className="ruler-lbl">{p.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
