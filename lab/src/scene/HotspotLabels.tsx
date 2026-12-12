import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { ACCENTS, OBJECT_MAP } from '../content/site';
import { ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

// Narrow-portrait mobile vertical spread so all 10 pills stay separated on 390px width
const NARROW_OFFSETS: Partial<Record<ObjectKey, [number, number, number]>> = {
  'reading-shelf': [-0.28, 1.25, 0.2],
  'experience-shelf': [0.32, 0.14, 0.0],
  'math-chalkboard': [-0.48, 0.96, 0.04],
  'wall-frames': [0.22, 0.65, 0.14],
  'cs-rack': [0.24, 0.44, -0.1],
  'cs-terminal': [-0.24, -0.08, 0.16],
  'projects-table': [-0.28, 0.38, -0.05],
  'cs-stool': [0.3, -0.44, 0.36],
  'front-desk': [-0.62, -0.82, 0.58],
  'stats-table': [0.32, -1.06, 0.7],
};

// Ordered left-to-right across overview for keyboard arrow tour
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
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const selectObject = useLabStore((s) => s.selectObject);

  const { size } = useThree();
  const isNarrow = size.width < 760;

  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dotRefs = useRef<Record<string, THREE.Mesh | null>>({});
  const projVec = useMemo(() => new THREE.Vector3(), []);

  // P4 + Global Arrow key helper: pressing ArrowRight/Left from canvas or preset focus jumps into the hotspot tour
  useEffect(() => {
    if (!entered || !labelsOn || seated || panelOpen || cameraPreset !== 'lab') return;
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.classList.contains('hotspot-pill') || activeEl.closest('.detail-panel, .contents-panel'))) {
        return;
      }
      e.preventDefault();
      const first = ORDERED_OVERVIEW_OBJECTS[0];
      const last = ORDERED_OVERVIEW_OBJECTS[ORDERED_OVERVIEW_OBJECTS.length - 1];
      btnRefs.current[e.key === 'ArrowRight' ? first : last]?.focus();
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [entered, labelsOn, seated, panelOpen, cameraPreset]);

  // N8 + P4 + Section 3: Distance-normalized markers, edge-clamping, and extreme zoom-out fade so labels never overlap at min zoom
  useFrame(({ camera }) => {
    if (!entered || !labelsOn || seated || panelOpen || cameraPreset !== 'lab') return;

    const minX = !isNarrow && contentsOpen ? 260 : 12;
    const maxX = size.width - 12;
    const minY = 58;
    const maxY = size.height - 74;

    const roomDist = camera.position.length();
    const overviewScale = isNarrow ? 1.0 : THREE.MathUtils.clamp(9.0 / Math.max(4.5, roomDist), 0.78, 1.0);
    const fadeStart = isNarrow ? 26.0 : 12.1;
    const fadeOpacity = roomDist > fadeStart ? THREE.MathUtils.clamp(1.0 - (roomDist - fadeStart) * 0.5, 0.25, 1.0) : 1.0;

    for (const key of ORDERED_OVERVIEW_OBJECTS) {
      const cfg = OBJECT_MAP[key];
      const p1 = cfg.hotspotPos;
      const offset = (isNarrow && NARROW_OFFSETS[key]) || cfg.leaderOffset;
      const p2x = p1[0] + offset[0];
      const p2y = p1[1] + offset[1];
      const p2z = p1[2] + offset[2];

      const dot = dotRefs.current[key];
      if (dot) {
        const dist = camera.position.distanceTo(projVec.set(p1[0], p1[1], p1[2]));
        const s = THREE.MathUtils.clamp(dist * 0.0042, 0.25, 1.05);
        dot.scale.setScalar(s);
      }

      const btn = btnRefs.current[key];
      if (btn) {
        projVec.set(p2x, p2y, p2z).project(camera);
        const sx = (projVec.x * 0.5 + 0.5) * size.width;
        const sy = (-projVec.y * 0.5 + 0.5) * size.height;
        const halfW = ((btn.offsetWidth || 86) * overviewScale) / 2;
        const halfH = ((btn.offsetHeight || 26) * overviewScale) / 2;

        let dx = 0;
        let dy = 0;
        if (sx - halfW < minX) dx = minX - (sx - halfW);
        else if (sx + halfW > maxX) dx = maxX - (sx + halfW);

        if (sy - halfH < minY) dy = minY - (sy - halfH);
        else if (sy + halfH > maxY) dy = maxY - (sy + halfH);

        btn.style.translate = dx !== 0 || dy !== 0 ? `${Math.round(dx)}px ${Math.round(dy)}px` : '0px 0px';
        btn.style.scale = overviewScale < 0.98 ? String(overviewScale.toFixed(2)) : '1';
        btn.style.opacity = String(fadeOpacity.toFixed(2));
      }
    }
  });

  // N2 + N8 + P4: Suppress stray labels & marker discs in seated mode and non-overview closeups
  if (!entered || !labelsOn || seated || panelOpen || cameraPreset !== 'lab') {
    return null;
  }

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
            <mesh
              ref={(el) => {
                dotRefs.current[key] = el;
              }}
              position={p1}
            >
              <sphereGeometry args={[0.024, 12, 12]} />
              <meshBasicMaterial color={accent} />
            </mesh>
            <Line
              points={[p1, p2]}
              color="#F4F3EF"
              lineWidth={1}
              transparent
              opacity={0.35}
            />
            <Html position={p2} center zIndexRange={[10, 0]}>
              <button
                ref={(el) => {
                  btnRefs.current[key] = el;
                }}
                type="button"
                className="hotspot-pill"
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
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
