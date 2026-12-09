import { useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import { ACCENTS, OBJECT_MAP } from '../content/site';
import { ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

// Narrow-portrait mobile vertical spread so all 10 pills stay separated on 390px width (QA #1, #10)
const NARROW_OFFSETS: Partial<Record<ObjectKey, [number, number, number]>> = {
  'reading-shelf': [-0.25, 1.25, 0.2],
  'experience-shelf': [0.32, 0.14, 0.0],
  'math-chalkboard': [0.0, 0.72, 0.12],
  'wall-frames': [-0.1, 0.92, 0.08],
  'cs-rack': [0.18, 0.28, 0.35],
  'cs-terminal': [0.14, 0.08, 0.16],
  'projects-table': [-0.28, 0.38, -0.05],
  'cs-stool': [0.3, -0.4, 0.36],
  'front-desk': [-0.62, -0.82, 0.58],
  'stats-table': [0.32, -1.06, 0.7],
};

// Ordered roughly left-to-right across the overview for keyboard arrow tour (QA #5)
const ORDERED_OVERVIEW_OBJECTS: ObjectKey[] = [
  'reading-shelf',
  'experience-shelf',
  'math-chalkboard',
  'projects-table',
  'front-desk',
  'cs-stool',
  'stats-table',
  'cs-terminal',
  'wall-frames',
  'cs-rack',
];

export function HotspotLabels() {
  const entered = useLabStore((s) => s.entered);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const seated = useLabStore((s) => s.seated);
  const activeObject = useLabStore((s) => s.activeObject);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const selectObject = useLabStore((s) => s.selectObject);
  const { size } = useThree();
  const isNarrow = size.width < 760;

  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  if (!entered || !labelsOn || seated) return null;

  const visibleKeys = ORDERED_OVERVIEW_OBJECTS.filter((k) => k !== activeObject);

  const onPillKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextKey = visibleKeys[(idx + 1) % visibleKeys.length];
      btnRefs.current[nextKey]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevKey = visibleKeys[(idx - 1 + visibleKeys.length) % visibleKeys.length];
      btnRefs.current[prevKey]?.focus();
    }
  };

  return (
    <group>
      {visibleKeys.map((key, idx) => {
        const cfg = OBJECT_MAP[key];
        const accent = ACCENTS[cfg.section];
        const p1 = cfg.hotspotPos;
        const offset = (isNarrow && NARROW_OFFSETS[key]) || cfg.leaderOffset;
        const p2: [number, number, number] = [
          p1[0] + offset[0],
          p1[1] + offset[1],
          p1[2] + offset[2],
        ];

        return (
          <group key={key}>
            <mesh position={p1}>
              <sphereGeometry args={[0.028, 12, 12]} />
              <meshBasicMaterial color={accent} />
            </mesh>
            <Line
              points={[p1, p2]}
              color="#F4F3EF"
              lineWidth={1}
              transparent
              opacity={panelOpen ? 0.16 : 0.35}
            />
            <Html position={p2} center zIndexRange={[10, 0]}>
              <button
                ref={(el) => {
                  btnRefs.current[key] = el;
                }}
                type="button"
                className={`hotspot-pill ${panelOpen ? 'dimmed' : ''}`}
                style={{ '--pill-accent': accent } as React.CSSProperties}
                onClick={(e) => {
                  e.stopPropagation();
                  selectObject(key);
                }}
                onKeyDown={(e) => onPillKeyDown(e, idx)}
                aria-label={`Inspect ${cfg.label}`}
              >
                <span className="hotspot-dot" />
                <span>{cfg.label}</span>
                <span aria-hidden="true">↗</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
