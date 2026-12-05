import { ACCENTS, CAMERA_PRESETS } from '../content/site';
import { useLabStore } from '../store/useLabStore';

export function PresetNav() {
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const selectPreset = useLabStore((s) => s.selectPreset);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  return (
    <nav className="preset-nav" aria-label="Camera presets">
      {CAMERA_PRESETS.map((p) => {
        const active = cameraPreset === p.key;
        return (
          <button
            key={p.key}
            type="button"
            className="preset-btn"
            aria-pressed={active}
            style={{ '--btn-accent': ACCENTS[p.accent] } as React.CSSProperties}
            onClick={() => selectPreset(p.key)}
          >
            {p.label}
          </button>
        );
      })}
    </nav>
  );
}
