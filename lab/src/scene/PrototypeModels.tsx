import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../content/types';
import { useLabStore } from '../store/useLabStore';
import { makePlacardTexture } from './textures';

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

  const shortName = project.name.split(':')[0];
  const placardTex = useMemo(
    () => makePlacardTexture(shortName, project.placardMetric, Boolean(project.inDevelopment)),
    [shortName, project.placardMetric, project.inDevelopment]
  );

  useFrame((_, delta) => {
    const g = modelRef.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      g.position.y = 0.02;
      g.rotation.y = 0;
      return;
    }
    const targetY = hovered || isSelected ? 0.055 : 0.02;
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, Math.min(1, delta * 10));
    if (hovered || isSelected) {
      g.rotation.y += delta * 0.55;
    } else {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0, Math.min(1, delta * 6));
    }
  });

  const renderMetaphor = () => {
    switch (project.prototype) {
      case 'siris':
        // Brass central hub with 6 spokes to 6 small Bakelite/steel agent nodes
        return (
          <group position={[0, 0.04, 0]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.038, 0.042, 0.055, 16]} />
              <meshStandardMaterial color="#b3883b" metalness={0.78} roughness={0.32} />
            </mesh>
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <group key={i} rotation={[0, a, 0]}>
                  <mesh position={[0.052, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.004, 0.004, 0.085, 8]} />
                    <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.35} />
                  </mesh>
                  <RoundedBox args={[0.034, 0.034, 0.034]} radius={0.005} position={[0.095, 0, 0]} castShadow>
                    <meshStandardMaterial color="#2c3a55" roughness={0.5} metalness={0.2} />
                  </RoundedBox>
                </group>
              );
            })}
          </group>
        );
      case 'stackscope':
        // Vertical stack of beveled translucent frames + steel base
        return (
          <group position={[0, 0.015, 0]}>
            {[0, 0.036, 0.072, 0.108].map((sy, i) => (
              <RoundedBox
                key={i}
                args={[0.16 - i * 0.012, 0.022, 0.12]}
                radius={0.004}
                position={[0, sy, 0]}
                castShadow
                receiveShadow
              >
                <meshStandardMaterial
                  color={i === 3 ? '#c98836' : '#6c85a0'}
                  transparent
                  opacity={0.78}
                  roughness={0.22}
                  metalness={0.18}
                />
              </RoundedBox>
            ))}
          </group>
        );
      case 'mindmesh':
        // Matte cream headform with muted electrode array
        return (
          <group position={[0, 0.065, 0]}>
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.068, 20, 20]} />
              <meshStandardMaterial color="#cfc6b2" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.052, 0]} castShadow>
              <cylinderGeometry args={[0.035, 0.048, 0.03, 14]} />
              <meshStandardMaterial color="#17181a" roughness={0.4} />
            </mesh>
            {[
              [0, 0.068, 0],
              [0.052, 0.04, 0.03],
              [-0.052, 0.04, 0.03],
              [0.052, 0.04, -0.03],
              [-0.052, 0.04, -0.03],
              [0, 0.048, 0.05],
              [0, 0.048, -0.05],
            ].map((ep, i) => (
              <mesh key={i} position={ep as [number, number, number]}>
                <sphereGeometry args={[0.008, 10, 10]} />
                <meshStandardMaterial color="#5d87a8" emissive="#5d87a8" emissiveIntensity={0.25} roughness={0.45} />
              </mesh>
            ))}
          </group>
        );
      case 'lumina':
        // Camera on miniature tripod facing matte cream presenter silhouette card
        return (
          <group position={[0, 0.045, 0]}>
            <RoundedBox args={[0.055, 0.042, 0.06]} radius={0.006} position={[-0.055, 0.02, 0]} castShadow>
              <meshStandardMaterial color="#17181a" roughness={0.35} metalness={0.2} />
            </RoundedBox>
            <mesh position={[-0.02, 0.02, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.014, 0.016, 0.022, 12]} />
              <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.3} />
            </mesh>
            <mesh position={[-0.055, -0.015, 0]} castShadow>
              <cylinderGeometry args={[0.006, 0.03, 0.04, 8]} />
              <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.4} />
            </mesh>
            <RoundedBox args={[0.014, 0.11, 0.09]} radius={0.003} position={[0.065, 0.015, 0]} castShadow>
              <meshStandardMaterial color="#e8e0cc" roughness={0.85} />
            </RoundedBox>
          </group>
        );
      case 'lobsim':
        // Order-book depth bars in restrained forest/burgundy on steel base
        return (
          <group position={[0, 0.012, 0]}>
            <RoundedBox args={[0.16, 0.016, 0.14]} radius={0.004} castShadow>
              <meshStandardMaterial color="#17181a" roughness={0.4} />
            </RoundedBox>
            {[0.04, 0.075, 0.105].map((h, i) => (
              <RoundedBox
                key={`b${i}`}
                args={[0.038, h, 0.028]}
                radius={0.004}
                position={[-0.038, h / 2 + 0.006, (i - 1) * 0.04]}
                castShadow
              >
                <meshStandardMaterial color="#2e5a44" roughness={0.6} />
              </RoundedBox>
            ))}
            {[0.095, 0.065, 0.035].map((h, i) => (
              <RoundedBox
                key={`a${i}`}
                args={[0.038, h, 0.028]}
                radius={0.004}
                position={[0.038, h / 2 + 0.006, (i - 1) * 0.04]}
                castShadow
              >
                <meshStandardMaterial color="#6e3238" roughness={0.6} />
              </RoundedBox>
            ))}
          </group>
        );
      case 'nanoinfer':
        // PCB board + finned aluminum heatsink
        return (
          <group position={[0, 0.014, 0]}>
            <RoundedBox args={[0.17, 0.018, 0.14]} radius={0.004} castShadow receiveShadow>
              <meshStandardMaterial color="#233a2c" roughness={0.65} />
            </RoundedBox>
            <RoundedBox args={[0.085, 0.028, 0.085]} radius={0.004} position={[0, 0.02, 0]} castShadow>
              <meshStandardMaterial color="#9aa0a6" metalness={0.9} roughness={0.32} />
            </RoundedBox>
            {[-0.024, 0, 0.024].map((fz, i) => (
              <mesh key={i} position={[0, 0.04, fz]} castShadow>
                <boxGeometry args={[0.08, 0.014, 0.006]} />
                <meshStandardMaterial color="#b4bac0" metalness={0.9} roughness={0.3} />
              </mesh>
            ))}
          </group>
        );
      case 'bitcheckers':
        // Walnut/cream board with checkers discs
        return (
          <group position={[0, 0.012, 0]}>
            <RoundedBox args={[0.16, 0.02, 0.16]} radius={0.004} castShadow receiveShadow>
              <meshStandardMaterial color="#4a3426" roughness={0.7} />
            </RoundedBox>
            <mesh position={[-0.035, 0.018, -0.035]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, 0.012, 16]} />
              <meshStandardMaterial color="#6e3238" roughness={0.5} />
            </mesh>
            <mesh position={[0.035, 0.018, 0.035]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, 0.012, 16]} />
              <meshStandardMaterial color="#e8e0cc" roughness={0.5} />
            </mesh>
          </group>
        );
      case 'defensive-predictor':
      default:
        // Miniature turf pitch with yard lines and player dots
        return (
          <group position={[0, 0.012, 0]}>
            <RoundedBox args={[0.18, 0.018, 0.12]} radius={0.004} castShadow receiveShadow>
              <meshStandardMaterial color="#274732" roughness={0.9} />
            </RoundedBox>
            {[-0.05, 0, 0.05].map((lx, i) => (
              <mesh key={i} position={[lx, 0.01, 0]}>
                <boxGeometry args={[0.004, 0.002, 0.105]} />
                <meshBasicMaterial color="#e8e0cc" />
              </mesh>
            ))}
            {[[-0.035, -0.028], [-0.035, 0.028], [0.035, -0.02], [0.035, 0.02]].map(([px, pz], i) => (
              <mesh key={i} position={[px, 0.016, pz]} castShadow>
                <sphereGeometry args={[0.01, 10, 10]} />
                <meshStandardMaterial color={i < 2 ? '#c98836' : '#4a7ea8'} roughness={0.5} />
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
      {/* 0.22 x 0.22 x 0.02 m beveled matte plinth (Section 5) */}
      <RoundedBox args={[0.22, 0.02, 0.22]} radius={0.005} position={[0, 0.01, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={isSelected || hovered ? '#2c303a' : '#17181a'} roughness={0.45} metalness={0.1} />
      </RoundedBox>

      {/* Prototype model */}
      <group ref={modelRef}>{renderMetaphor()}</group>

      {/* Angled 30deg matte paper museum placard (0.16 x 0.10 m) */}
      <group position={[0, 0.024, 0.145]} rotation={[-Math.PI / 3, 0, 0]}>
        <RoundedBox args={[0.16, 0.1, 0.01]} radius={0.003} castShadow receiveShadow>
          <meshStandardMaterial color="#f2ecdc" roughness={0.9} />
        </RoundedBox>
        <mesh position={[0, 0, 0.006]}>
          <planeGeometry args={[0.15, 0.09]} />
          <meshStandardMaterial map={placardTex} roughness={0.9} />
        </mesh>
      </group>

      {/* Hover name tooltip (QA #14: tells user what a click opens) */}
      {hovered && (
        <Html position={[0, 0.22, 0]} center>
          <div className="hover-tooltip">{shortName}</div>
        </Html>
      )}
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
        // 2.4 m wide table -> spacing ~0.55 m across 4 cols
        const xSpan = 1.72;
        const px = projCols > 1 ? -xSpan / 2 + (col / (projCols - 1)) * xSpan : 0;
        const pz = -0.22 + row * 0.44;
        const isSelected = activeObject === 'projects-table' && activeProjectId === p.id;
        return (
          <PrototypeMesh
            key={p.id}
            project={p}
            position={[px, 0.85, pz]}
            isSelected={isSelected}
          />
        );
      })}
    </group>
  );
}
