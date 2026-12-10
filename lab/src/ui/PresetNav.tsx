import { ACCENTS, CAMERA_PRESETS } from '../content/site';
import { ObjectKey, PresetKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

function PresetIcon({ preset }: { preset: PresetKey }) {
  const props = {
    width: 15,
    height: 15,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  switch (preset) {
    case 'lab':
      return (
        <svg {...props}>
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
        </svg>
      );
    case 'math':
      return (
        <svg {...props}>
          <path d="M4 5h16M7 5l5 7-5 7h13" />
        </svg>
      );
    case 'stats':
      return (
        <svg {...props}>
          <path d="M4 20h16M7 16v-4M12 16V7M17 16v-7" />
        </svg>
      );
    case 'cs':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="13" rx="1.5" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );
    case 'experience':
      return (
        <svg {...props}>
          <path d="M3 7a1.5 1.5 0 0 1 1.5-1.5H9l2 2h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />
        </svg>
      );
    case 'projects':
      return (
        <svg {...props}>
          <path d="M4 8h3l2-2.5h6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z" />
          <circle cx="12" cy="14" r="3.2" />
        </svg>
      );
    case 'reading':
      return (
        <svg {...props}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
        </svg>
      );
    case 'desk':
      return (
        <svg {...props}>
          <path d="M3 8h18M5 8v12M19 8v12M14 8v5h5" />
        </svg>
      );
  }
}

// N5: Pressed state matches the actual open panel's primary preset (never falsely highlights on Skills/Education/Connectome/Resume)
const OBJECT_PRIMARY_PRESET: Partial<Record<ObjectKey, PresetKey>> = {
  'cs-terminal': 'cs',
  'cs-stool': 'cs',
  'stats-table': 'stats',
  'math-chalkboard': 'math',
  'experience-shelf': 'experience',
  'projects-table': 'projects',
  'reading-shelf': 'reading',
  'front-desk': 'desk',
};

export function PresetNav() {
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeObject = useLabStore((s) => s.activeObject);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const selectPreset = useLabStore((s) => s.selectPreset);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  const pressedPreset: PresetKey | null =
    panelOpen && activeObject
      ? (OBJECT_PRIMARY_PRESET[activeObject] ?? null)
      : !panelOpen
        ? cameraPreset
        : null;

  return (
    <nav className="preset-nav" aria-label="Camera presets">
      {CAMERA_PRESETS.map((p) => {
        const active = pressedPreset === p.key;
        return (
          <button
            key={p.key}
            type="button"
            className="preset-btn"
            aria-pressed={active}
            style={{ '--btn-accent': ACCENTS[p.accent] } as React.CSSProperties}
            onClick={() => selectPreset(p.key)}
          >
            <PresetIcon preset={p.key} />
            <span>{p.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
