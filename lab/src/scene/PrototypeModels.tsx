import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Project } from '../content/types';
import { useLabStore } from '../store/useLabStore';

function PrototypeMesh({
  project,
  position,
  isSelected,
}: {
  project: Project;
  position: [number, number, number];
  isSelected: boolean;
}) {
  const selectProject = useLabStore((s) => s.selectProject);
  const [hovered, setHovered] = useState(false);
  const modelRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    const g = modelRef.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      g.position.y = 0;
      g.rotation.y = 0;
      return;
    }
    const targetY = hovered || isSelected ? 0.08 : 0;
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, Math.min(1, delta * 10));
    if (hovered || isSelected) {
      g.rotation.y += delta * 0.65;
    } else {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0, Math.min(1, delta * 6));
    }
  });

  const renderMetaphor = () => {
    switch (project.prototype) {
      case 'siris':
        // Central brass hub + 6 spokes to 6 small agent boxes
        return (
          <group>
            <mesh>
              <cylinderGeometry args={[0.06, 0.06, 0.08, 12]} />
              <meshStandardMaterial color="#d4a03c" metalness={0.7} roughness={0.3} />
            </mesh>
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <group key={i} rotation={[0, a, 0]}>
                  <mesh position={[0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.008, 0.008, 0.14, 6]} />
                    <meshStandardMaterial color="#94a3b8" metalness={0.6} />
                  </mesh>
                  <mesh position={[0.15, 0, 0]}>
                    <boxGeometry args={[0.05, 0.05, 0.05]} />
                    <meshStandardMaterial color="#38bdf8" roughness={0.4} />
                  </mesh>
                </group>
              );
            })}
          </group>
        );
      case 'stackscope':
        // Vertical stack of translucent frames
        return (
          <group>
            {[0, 0.06, 0.12, 0.18].map((sy, i) => (
              <mesh key={i} position={[0, sy - 0.06, 0]}>
                <boxGeometry args={[0.24 - i * 0.02, 0.035, 0.18]} />
                <meshStandardMaterial
                  color={i === 3 ? '#f59e0b' : '#60a5fa'}
                  transparent
                  opacity={0.75}
                />
              </mesh>
            ))}
          </group>
        );
      case 'mindmesh':
        // EEG headform with electrode dots
        return (
          <group>
            <mesh position={[0, 0.03, 0]}>
              <sphereGeometry args={[0.11, 16, 16]} />
              <meshStandardMaterial color="#334155" roughness={0.6} />
            </mesh>
            {[
              [0, 0.14, 0],
              [0.08, 0.09, 0.05],
              [-0.08, 0.09, 0.05],
              [0.08, 0.09, -0.05],
              [-0.08, 0.09, -0.05],
              [0, 0.1, 0.08],
            ].map((ep, i) => (
              <mesh key={i} position={ep as [number, number, number]}>
                <sphereGeometry args={[0.015, 8, 8]} />
                <meshBasicMaterial color="#38bdf8" />
              </mesh>
            ))}
          </group>
        );
      case 'lumina':
        // Camera on rig facing presenter silhouette card
        return (
          <group>
            <mesh position={[-0.09, 0.02, 0]}>
              <boxGeometry args={[0.08, 0.07, 0.09]} />
              <meshStandardMaterial color="#1e293b" metalness={0.5} />
            </mesh>
            <mesh position={[-0.04, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.025, 0.025, 0.03, 12]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
            <mesh position={[0.1, 0.03, 0]}>
              <boxGeometry args={[0.02, 0.16, 0.14]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.8} />
            </mesh>
          </group>
        );
      case 'lobsim':
        // Order book bid/ask columns
        return (
          <group>
            {[0.08, 0.13, 0.18].map((h, i) => (
              <mesh key={`b${i}`} position={[-0.06, h / 2 - 0.06, (i - 1) * 0.07]}>
                <boxGeometry args={[0.06, h, 0.045]} />
                <meshStandardMaterial color="#10b981" />
              </mesh>
            ))}
            {[0.16, 0.11, 0.07].map((h, i) => (
              <mesh key={`a${i}`} position={[0.06, h / 2 - 0.06, (i - 1) * 0.07]}>
                <boxGeometry args={[0.06, h, 0.045]} />
                <meshStandardMaterial color="#ef4444" />
              </mesh>
            ))}
          </group>
        );
      case 'nanoinfer':
        // Exposed chip/board with heat-spreader
        return (
          <group>
            <mesh position={[0, -0.02, 0]}>
              <boxGeometry args={[0.26, 0.03, 0.22]} />
              <meshStandardMaterial color="#14532d" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[0.13, 0.05, 0.13]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
        );
      case 'bitcheckers':
        // Checkers board + bitmask readout card
        return (
          <group>
            <mesh position={[0, -0.02, 0]}>
              <boxGeometry args={[0.24, 0.03, 0.24]} />
              <meshStandardMaterial color="#27272a" roughness={0.7} />
            </mesh>
            <mesh position={[-0.05, 0.01, -0.05]}>
              <cylinderGeometry args={[0.03, 0.03, 0.02, 12]} />
              <meshStandardMaterial color="#dc2626" />
            </mesh>
            <mesh position={[0.05, 0.01, 0.05]}>
              <cylinderGeometry args={[0.03, 0.03, 0.02, 12]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
          </group>
        );
      case 'defensive-predictor':
      default:
        // Miniature football field with player dots
        return (
          <group>
            <mesh position={[0, -0.02, 0]}>
              <boxGeometry args={[0.28, 0.025, 0.18]} />
              <meshStandardMaterial color="#166534" roughness={0.85} />
            </mesh>
            {[[-0.06, -0.04], [-0.06, 0.04], [0.05, -0.03], [0.05, 0.03]].map(([px, pz], i) => (
              <mesh key={i} position={[px, 0.01, pz]}>
                <sphereGeometry args={[0.018, 8, 8]} />
                <meshBasicMaterial color={i < 2 ? '#f59e0b' : '#38bdf8'} />
              </mesh>
            ))}
          </group>
        );
    }
  };

  return (
    <group
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        selectProject(project.id);
      }}
    >
      <group ref={modelRef}>{renderMetaphor()}</group>
      {/* Placard */}
      <mesh position={[0, -0.09, 0.2]}>
        <boxGeometry args={[0.26, 0.035, 0.09]} />
        <meshStandardMaterial color={isSelected ? '#f59e0b' : '#d4d0c5'} roughness={0.75} />
      </mesh>
    </group>
  );
}

export function PrototypeModels({ projects }: { projects: Project[] }) {
  const activeObject = useLabStore((s) => s.activeObject);
  const activeProjectId = useLabStore((s) => s.activeProjectId);

  const projCols = Math.ceil(projects.length / 2);

  return (
    <group>
      {projects.map((p, i) => {
        const row = i < projCols ? 0 : 1;
        const col = i % projCols;
        const xStart = -1.25;
        const xSpan = 2.5;
        const px = projCols > 1 ? xStart + (col / (projCols - 1)) * xSpan : 0;
        const isSelected = activeObject === 'projects-table' && activeProjectId === p.id;
        return (
          <PrototypeMesh
            key={p.id}
            project={p}
            position={[px, 0.94, -0.35 + row * 0.7]}
            isSelected={isSelected}
          />
        );
      })}
    </group>
  );
}
