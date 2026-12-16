import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../content/types';
import { useLabStore } from '../store/useLabStore';
import { makeCheckerboardTexture, makeFootballFieldTexture, makePlacardTexture } from './textures';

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
  const activeObject = useLabStore((s) => s.activeObject);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const panelOpen = useLabStore((s) => s.panelOpen);

  const [hovered, setHovered] = useState(false);
  const modelRef = useRef<THREE.Group | null>(null);

  // N8: Always clear lingering hover tooltips on route/panel changes
  useEffect(() => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  }, [activeObject, cameraPreset, panelOpen]);

  const shortName = project.name.split(':')[0];
  const placardTex = useMemo(
    () => makePlacardTexture(shortName, project.placardMetric, Boolean(project.inDevelopment)),
    [shortName, project.placardMetric, project.inDevelopment]
  );
  const checkerTex = useMemo(() => makeCheckerboardTexture(), []);
  const fieldTex = useMemo(() => makeFootballFieldTexture(), []);

  useFrame((_, delta) => {
    const g = modelRef.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      g.position.y = isSelected ? 0.032 : 0.02;
      g.rotation.y = 0;
      return;
    }
    const targetY = hovered || isSelected ? 0.048 : 0.02;
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, Math.min(1, delta * 10));
    if (hovered || isSelected) {
      g.rotation.y += delta * 0.5;
    } else {
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0, Math.min(1, delta * 6));
    }
  });

  const renderMetaphor = () => {
    switch (project.prototype) {
      case 'siris':
        // Brass central router hub with 6 brushed steel waveguides & matte slate specialist nodes on PCB base
        return (
          <group position={[0, 0.01, 0]}>
            <RoundedBox args={[0.19, 0.01, 0.19]} radius={0.003} castShadow receiveShadow>
              <meshStandardMaterial color="#1e293b" roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0.032, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.034, 0.038, 0.05, 8]} />
              <meshStandardMaterial color="#b3883b" metalness={0.78} roughness={0.32} />
            </mesh>
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <group key={i} rotation={[0, a, 0]} position={[0, 0.032, 0]}>
                  <mesh position={[0.048, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                    <cylinderGeometry args={[0.004, 0.004, 0.075, 8]} />
                    <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.35} />
                  </mesh>
                  <mesh position={[0.082, -0.015, 0]} castShadow>
                    <cylinderGeometry args={[0.004, 0.004, 0.024, 8]} />
                    <meshStandardMaterial color="#b3883b" metalness={0.78} roughness={0.32} />
                  </mesh>
                  <RoundedBox args={[0.032, 0.03, 0.032]} radius={0.004} position={[0.082, 0, 0]} castShadow>
                    <meshStandardMaterial color="#2c3a55" roughness={0.5} metalness={0.22} />
                  </RoundedBox>
                </group>
              );
            })}
          </group>
        );
      case 'stackscope':
        // Precision Call Stack Apparatus: steel base + 2 brass guide rods + stacked call-frame plates + PC pointer arm
        return (
          <group position={[0, 0.008, 0]}>
            <RoundedBox args={[0.18, 0.014, 0.14]} radius={0.004} castShadow receiveShadow>
              <meshStandardMaterial color="#22262e" roughness={0.48} metalness={0.5} />
            </RoundedBox>
            {[-0.07, 0.07].map((rx, i) => (
              <mesh key={i} position={[rx, 0.07, 0]} castShadow>
                <cylinderGeometry args={[0.004, 0.004, 0.135, 10]} />
                <meshStandardMaterial color="#b3883b" metalness={0.82} roughness={0.3} />
              </mesh>
            ))}
            {[0.025, 0.056, 0.087, 0.118].map((sy, i) => (
              <RoundedBox
                key={i}
                args={[0.135 - i * 0.008, 0.018, 0.1]}
                radius={0.003}
                position={[0, sy, 0]}
                castShadow
                receiveShadow
              >
                <meshStandardMaterial
                  color={i === 3 ? '#c98836' : '#536d8a'}
                  roughness={0.34}
                  metalness={0.28}
                />
              </RoundedBox>
            ))}
            {/* PC pointer collar on left rod */}
            <RoundedBox args={[0.032, 0.01, 0.018]} radius={0.002} position={[-0.078, 0.118, 0]} castShadow>
              <meshStandardMaterial color="#d8a24a" roughness={0.35} />
            </RoundedBox>
          </group>
        );
      case 'mindmesh':
        // Sculpted EEG bust/headform + neck + matte copper electrode band + recessed silver pins (no glowing balls)
        return (
          <group position={[0, 0.008, 0]}>
            <mesh position={[0, 0.012, 0]} castShadow>
              <cylinderGeometry args={[0.032, 0.044, 0.024, 16]} />
              <meshStandardMaterial color="#1f2329" roughness={0.45} metalness={0.3} />
            </mesh>
            <mesh position={[0, 0.068, 0]} scale={[0.92, 1.08, 1.02]} castShadow receiveShadow>
              <sphereGeometry args={[0.064, 22, 22]} />
              <meshStandardMaterial color="#cfc6b2" roughness={0.58} />
            </mesh>
            {/* Copper EEG net band */}
            <mesh position={[0, 0.072, 0]} rotation={[0.18, 0, 0]} castShadow>
              <torusGeometry args={[0.064, 0.003, 8, 28]} />
              <meshStandardMaterial color="#8f5d38" metalness={0.75} roughness={0.35} />
            </mesh>
            {[
              [0, 0.135, 0],
              [0.046, 0.108, 0.026],
              [-0.046, 0.108, 0.026],
              [0.046, 0.108, -0.026],
              [-0.046, 0.108, -0.026],
              [0, 0.112, 0.046],
              [0, 0.112, -0.046],
            ].map((ep, i) => (
              <mesh key={i} position={ep as [number, number, number]}>
                <cylinderGeometry args={[0.006, 0.006, 0.005, 10]} />
                <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.3} />
              </mesh>
            ))}
          </group>
        );
      case 'lumina':
        // Splayed 3-leg tripod + rangefinder camera + telephoto lens facing presenter calibration frame
        return (
          <group position={[0, 0.008, 0]}>
            {[0, 2.09, 4.18].map((a, i) => (
              <mesh
                key={i}
                position={[-0.052 + Math.cos(a) * 0.015, 0.032, Math.sin(a) * 0.015]}
                rotation={[Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35]}
                castShadow
              >
                <cylinderGeometry args={[0.004, 0.004, 0.072, 8]} />
                <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.35} />
              </mesh>
            ))}
            <RoundedBox args={[0.052, 0.038, 0.062]} radius={0.005} position={[-0.052, 0.072, 0]} castShadow>
              <meshStandardMaterial color="#1b1d22" roughness={0.38} metalness={0.25} />
            </RoundedBox>
            <mesh position={[-0.016, 0.072, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.013, 0.016, 0.028, 14]} />
              <meshStandardMaterial color="#b3883b" metalness={0.8} roughness={0.3} />
            </mesh>
            <RoundedBox args={[0.016, 0.115, 0.095]} radius={0.003} position={[0.065, 0.058, 0]} castShadow>
              <meshStandardMaterial color="#3c332c" roughness={0.75} />
            </RoundedBox>
            <mesh position={[0.056, 0.058, 0]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[0.078, 0.098]} />
              <meshStandardMaterial color="#e8e0cc" roughness={0.85} />
            </mesh>
          </group>
        );
      case 'lobsim':
        // Precision Order-Book Depth Stair Sculpture on steel plate
        return (
          <group position={[0, 0.008, 0]}>
            <RoundedBox args={[0.17, 0.012, 0.14]} radius={0.004} castShadow>
              <meshStandardMaterial color="#1a1d22" roughness={0.45} metalness={0.4} />
            </RoundedBox>
            {[0.04, 0.075, 0.11].map((h, i) => (
              <RoundedBox
                key={`b${i}`}
                args={[0.036, h, 0.03]}
                radius={0.003}
                position={[-0.04, h / 2 + 0.006, (i - 1) * 0.038]}
                castShadow
              >
                <meshStandardMaterial color="#2e5a44" roughness={0.55} />
              </RoundedBox>
            ))}
            {[0.1, 0.068, 0.036].map((h, i) => (
              <RoundedBox
                key={`a${i}`}
                args={[0.036, h, 0.03]}
                radius={0.003}
                position={[0.04, h / 2 + 0.006, (i - 1) * 0.038]}
                castShadow
              >
                <meshStandardMaterial color="#6e3238" roughness={0.55} />
              </RoundedBox>
            ))}
            <mesh position={[0, 0.008, 0]}>
              <boxGeometry args={[0.003, 0.004, 0.125]} />
              <meshStandardMaterial color="#b3883b" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        );
      case 'nanoinfer':
        // Detailed PCB + gold edge fingers + silicon die + copper heatpipe + 6 machined aluminum fins
        return (
          <group position={[0, 0.008, 0]}>
            <RoundedBox args={[0.18, 0.012, 0.14]} radius={0.003} castShadow receiveShadow>
              <meshStandardMaterial color="#20382b" roughness={0.62} />
            </RoundedBox>
            <mesh position={[0, 0.007, 0.065]}>
              <boxGeometry args={[0.11, 0.003, 0.01]} />
              <meshStandardMaterial color="#c99a3e" metalness={0.85} roughness={0.3} />
            </mesh>
            <RoundedBox args={[0.088, 0.022, 0.082]} radius={0.003} position={[0, 0.016, 0]} castShadow>
              <meshStandardMaterial color="#8f969d" metalness={0.9} roughness={0.32} />
            </RoundedBox>
            {[-0.03, -0.018, -0.006, 0.006, 0.018, 0.03].map((fz, i) => (
              <mesh key={i} position={[0, 0.035, fz]} castShadow>
                <boxGeometry args={[0.084, 0.016, 0.004]} />
                <meshStandardMaterial color="#b8bec4" metalness={0.9} roughness={0.28} />
              </mesh>
            ))}
          </group>
        );
      case 'bitcheckers':
        // 8x8 real checkerboard texture framed in walnut tray + stacked turned wooden pieces
        return (
          <group position={[0, 0.008, 0]}>
            <RoundedBox args={[0.175, 0.018, 0.175]} radius={0.004} castShadow receiveShadow>
              <meshStandardMaterial color="#4a3426" roughness={0.68} />
            </RoundedBox>
            <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[0.155, 0.155]} />
              <meshStandardMaterial map={checkerTex} roughness={0.55} />
            </mesh>
            {[
              [-0.03, 0.016, -0.03, '#6e3238'],
              [0.01, 0.016, -0.05, '#6e3238'],
              [0.03, 0.016, 0.03, '#e8e0cc'],
              [0.03, 0.025, 0.03, '#e8e0cc'],
              [-0.01, 0.016, 0.05, '#e8e0cc'],
            ].map(([cx, cy, cz, col], i) => (
              <mesh key={i} position={[cx as number, cy as number, cz as number]} castShadow>
                <cylinderGeometry args={[0.012, 0.013, 0.008, 16]} />
                <meshStandardMaterial color={col as string} roughness={0.45} />
              </mesh>
            ))}
          </group>
        );
      case 'defensive-predictor':
      default:
        // Striped football turf with yard lines & endzones + offensive/defensive alignment pegs
        return (
          <group position={[0, 0.008, 0]}>
            <RoundedBox args={[0.19, 0.016, 0.13]} radius={0.004} castShadow receiveShadow>
              <meshStandardMaterial color="#1f2328" roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0.009, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[0.176, 0.116]} />
              <meshStandardMaterial map={fieldTex} roughness={0.85} />
            </mesh>
            {[
              [-0.035, -0.028, '#c98836'],
              [-0.035, 0.0, '#c98836'],
              [-0.035, 0.028, '#c98836'],
              [0.025, -0.022, '#4a7ea8'],
              [0.025, 0.022, '#4a7ea8'],
              [0.048, 0.0, '#4a7ea8'],
            ].map(([px, pz, col], i) => (
              <mesh key={i} position={[px as number, 0.018, pz as number]} castShadow>
                <cylinderGeometry args={[0.007, 0.008, 0.016, 12]} />
                <meshStandardMaterial color={col as string} roughness={0.45} />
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
      {/* 0.22 x 0.22 x 0.02 m beveled plinth resting flush on y=0.85 table */}
      <RoundedBox args={[0.22, 0.02, 0.22]} radius={0.005} position={[0, 0.01, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={isSelected || hovered ? '#2b303a' : '#17181a'} roughness={0.45} metalness={0.14} />
      </RoundedBox>

      {/* N7 + P1: Unmistakable subtle amber accent trim ring on selected prototype plinth */}
      {isSelected && (
        <RoundedBox args={[0.232, 0.006, 0.232]} radius={0.003} position={[0, 0.003, 0]}>
          <meshStandardMaterial color="#d8a24a" emissive="#d8a24a" emissiveIntensity={0.65} roughness={0.35} />
        </RoundedBox>
      )}

      {/* Prototype model */}
      <group ref={modelRef}>{renderMetaphor()}</group>

      {/* Grounded angled cream placard (0.165 x 0.10 m) with kickstand touching y=0 */}
      <group position={[0, 0.044, 0.145]} rotation={[-Math.PI / 3, 0, 0]}>
        <RoundedBox args={[0.165, 0.1, 0.01]} radius={0.003} castShadow receiveShadow>
          <meshStandardMaterial color="#f2ecdc" roughness={0.9} />
        </RoundedBox>
        <mesh position={[0, 0, 0.006]}>
          <planeGeometry args={[0.155, 0.092]} />
          <meshStandardMaterial map={placardTex} roughness={0.9} />
        </mesh>
      </group>
      {/* Kickstand base cleat connecting placard to table surface y=0 */}
      <RoundedBox args={[0.12, 0.018, 0.02]} radius={0.002} position={[0, 0.009, 0.18]} castShadow>
        <meshStandardMaterial color="#2b241d" roughness={0.7} />
      </RoundedBox>

      {/* Hover name tooltip */}
      {hovered && (
        <Html position={[0, 0.22, 0]} center style={{ pointerEvents: 'none' }}>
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
