import { Html, Line } from '@react-three/drei';
import { ACCENTS, OBJECT_MAP } from '../content/site';
import { ObjectKey } from '../content/types';
import { useLabStore } from '../store/useLabStore';

const OVERVIEW_OBJECTS = (Object.keys(OBJECT_MAP) as ObjectKey[]).filter(
  (k) => !OBJECT_MAP[k].hiddenInOverview
);

export function HotspotLabels() {
  const entered = useLabStore((s) => s.entered);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const seated = useLabStore((s) => s.seated);
  const activeObject = useLabStore((s) => s.activeObject);
  const selectObject = useLabStore((s) => s.selectObject);

  if (!entered || !labelsOn || seated) return null;

  return (
    <group>
      {OVERVIEW_OBJECTS.map((key) => {
        const cfg = OBJECT_MAP[key];
        if (activeObject === key) return null;

        const accent = ACCENTS[cfg.section];
        const p1 = cfg.hotspotPos;
        const p2: [number, number, number] = [
          p1[0] + cfg.leaderOffset[0],
          p1[1] + cfg.leaderOffset[1],
          p1[2] + cfg.leaderOffset[2],
        ];

        return (
          <group key={key}>
            <mesh position={p1}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color={accent} />
            </mesh>
            <Line points={[p1, p2]} color={accent} lineWidth={1} transparent opacity={0.65} />
            <Html position={p2} center distanceFactor={10} zIndexRange={[10, 0]}>
              <button
                type="button"
                className="hotspot-pill"
                style={{ '--pill-accent': accent } as React.CSSProperties}
                onClick={(e) => {
                  e.stopPropagation();
                  selectObject(key);
                }}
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
