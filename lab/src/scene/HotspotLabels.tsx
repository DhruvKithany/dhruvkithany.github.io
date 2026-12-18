import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { OBJECT_MAP } from '../content/site';
import { ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

// Narrow-portrait mobile vertical spread so all 10 pills stay separated on 390px width
const NARROW_OFFSETS: Partial<Record<ObjectKey, [number, number, number]>> = {
  'reading-shelf': [-0.28, 1.25, 0.2],
  'experience-shelf': [0.12, -0.14, 0.25],
  'research-bench': [-0.36, 0.68, -0.15],
  'math-chalkboard': [-0.38, 1.22, 0.04],
  'wall-frames': [0.7, 1.06, 0.14],
  'cs-rack': [0.24, 0.44, -0.1],
  'cs-terminal': [-0.24, -0.08, 0.16],
  'projects-table': [-0.28, 0.38, -0.05],
  'cs-stool': [0.3, -0.44, 0.36],
  'resume-clipboard': [-0.46, 0.34, 0.2],
  'front-desk': [-0.36, -0.78, 0.46],
  'stats-table': [-0.08, -1.24, 0.7],
};

// Ordered left-to-right across overview for keyboard arrow tour
const ORDERED_OVERVIEW_OBJECTS: ObjectKey[] = [
  'reading-shelf',
  'experience-shelf',
  'research-bench',
  'math-chalkboard',
  'projects-table',
  'resume-clipboard',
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
  const setHoveredTooltip = useLabStore((s) => s.setHoveredTooltip);

  const { size } = useThree();
  const isNarrow = size.width < 760;

  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const projVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (!entered || !labelsOn || seated || panelOpen || cameraPreset !== 'lab') return;
    const onGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const activeEl = document.activeElement;
      if (activeEl && (activeEl.classList.contains('hotspot-specimen') || activeEl.closest('.detail-panel, .contents-panel'))) {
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

  useFrame(({ camera }) => {
    if (!entered || !labelsOn || seated || panelOpen || cameraPreset !== 'lab') return;

    const minX = !isNarrow && contentsOpen ? 260 : 12;
    const maxX = size.width - 12;
    const minY = 62;
    const maxY = size.height - 74;

    const roomDist = camera.position.length();
    const overviewScale = isNarrow ? 1.0 : THREE.MathUtils.clamp(9.0 / Math.max(4.5, roomDist), 0.78, 1.0);
    const fadeStart = isNarrow ? 26.0 : 11.4;
    const fadeOpacity = roomDist > fadeStart ? THREE.MathUtils.clamp(1.0 - (roomDist - fadeStart) * 0.5, 0.25, 1.0) : 1.0;

    for (const key of ORDERED_OVERVIEW_OBJECTS) {
      const cfg = OBJECT_MAP[key];
      const p1 = cfg.hotspotPos;
      const offset = (isNarrow && NARROW_OFFSETS[key]) || cfg.leaderOffset;
      const p2x = p1[0] + offset[0];
      const p2y = p1[1] + offset[1];
      const p2z = p1[2] + offset[2];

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
        const p1 = cfg.hotspotPos;
        const offset = (isNarrow && NARROW_OFFSETS[key]) || cfg.leaderOffset;
        const p2: [number, number, number] = [
          p1[0] + offset[0],
          p1[1] + offset[1],
          p1[2] + offset[2],
        ];

        return (
          <group key={key}>
            <Line
              points={[p1, p2]}
              color="#c9c6c0"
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
                className="hotspot-specimen"
                onClick={(e) => {
                  e.stopPropagation();
                  selectObject(key);
                }}
                onMouseEnter={() => {
                  if (key === 'resume-clipboard') {
                    setHoveredTooltip({ text: 'Resume — PDF' });
                  }
                }}
                onMouseLeave={() => {
                  if (key === 'resume-clipboard') {
                    setHoveredTooltip(null);
                  }
                }}
                onFocus={(e) => {
                  if (key === 'resume-clipboard') {
                    const r = e.currentTarget.getBoundingClientRect();
                    setHoveredTooltip({ text: 'Resume — PDF', x: r.left, y: r.top });
                  }
                }}
                onBlur={() => {
                  if (key === 'resume-clipboard') {
                    setHoveredTooltip(null);
                  }
                }}
                onKeyDown={(e) => onPillKeyDown(e, idx)}
                aria-label={`Inspect ${cfg.label}`}
              >
                <span className="hotspot-square" aria-hidden="true" />
                <span>{cfg.label}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
