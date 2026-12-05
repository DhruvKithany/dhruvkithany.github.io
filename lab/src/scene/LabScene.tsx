import { useLabStore } from '../store/useLabStore';
import {
  PHASE1_BOOK_SPINES,
  PHASE1_NOTEBOOK_LABELS,
  PHASE1_PROTOTYPE_LABELS,
} from '../content/phase1Data';
import { CameraRig } from './CameraRig';
import { HotspotLabels } from './HotspotLabels';

export function LabScene() {
  const selectObject = useLabStore((s) => s.selectObject);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const toggleLighting = useLabStore((s) => s.toggleLighting);

  const isDay = lightingPreset === 'day';

  return (
    <>
      <color attach="background" args={['#070709']} />
      <CameraRig />
      <HotspotLabels />

      <ambientLight intensity={isDay ? 0.95 : 0.62} color={isDay ? '#dbeafe' : '#cbd5e1'} />
      <directionalLight
        position={[4, 9, 6]}
        intensity={isDay ? 1.5 : 0.95}
        color={isDay ? '#f8fafc' : '#93c5fd'}
      />
      <pointLight position={[0, 3.6, 0]} intensity={isDay ? 0.4 : 1.4} distance={14} color="#e2e8f0" />
      <pointLight position={[3.8, 2.3, -1.2]} intensity={isDay ? 0.5 : 2.2} distance={6} color="#ffcf87" />
      <pointLight position={[3.6, 2.2, 1.5]} intensity={isDay ? 0.4 : 1.8} distance={5} color="#ffd59a" />
      <pointLight position={[-4.5, 2.4, 2.0]} intensity={isDay ? 0.3 : 1.6} distance={5} color="#ffcb80" />

      {/* Dollhouse Cutaway Room: 12 x 8 slab (3:2), back wall (z=-4), left wall (x=-6) */}
      <group>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[12.2, 0.2, 8.2]} />
          <meshStandardMaterial color={isDay ? '#2d3138' : '#1b1d22'} roughness={0.85} />
        </mesh>
        <mesh position={[-0.3, 0.01, 0.4]}>
          <boxGeometry args={[4.4, 0.02, 2.4]} />
          <meshStandardMaterial color="#14171c" roughness={0.95} />
        </mesh>
        <mesh position={[0, 2.2, -4.05]}>
          <boxGeometry args={[12.2, 4.4, 0.14]} />
          <meshStandardMaterial color={isDay ? '#282c34' : '#15171c'} roughness={0.9} />
        </mesh>
        <mesh position={[-6.05, 2.2, 0]}>
          <boxGeometry args={[0.14, 4.4, 8.2]} />
          <meshStandardMaterial color={isDay ? '#262a31' : '#14161b'} roughness={0.9} />
        </mesh>
        <mesh position={[1.7, 3.35, -3.95]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 24]} />
          <meshStandardMaterial color="#2a2e36" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>

      {/* Back Wall: Math Bench Chalkboard */}
      <group
        position={[-3.4, 2.15, -3.92]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('math-chalkboard');
        }}
      >
        <mesh>
          <boxGeometry args={[3.4, 2.2, 0.06]} />
          <meshStandardMaterial color="#16221c" roughness={0.95} />
        </mesh>
        <mesh position={[0, -1.14, 0.06]}>
          <boxGeometry args={[3.5, 0.08, 0.14]} />
          <meshStandardMaterial color="#4a3828" roughness={0.7} />
        </mesh>
      </group>

      {/* Back Wall: Window with Venetian Blinds */}
      <group
        position={[0.15, 2.35, -3.93]}
        onClick={(e) => {
          e.stopPropagation();
          toggleLighting();
        }}
      >
        <mesh>
          <boxGeometry args={[2.0, 1.9, 0.05]} />
          <meshStandardMaterial
            color={isDay ? '#bae6fd' : '#0f172a'}
            emissive={isDay ? '#7dd3fc' : '#1e3a5f'}
            emissiveIntensity={isDay ? 0.65 : 0.4}
          />
        </mesh>
        {Array.from({ length: isDay ? 3 : 8 }).map((_, idx) => (
          <mesh key={idx} position={[0, 0.78 - idx * 0.2, 0.04]}>
            <boxGeometry args={[1.92, 0.05, 0.02]} />
            <meshStandardMaterial color="#333842" roughness={0.6} />
          </mesh>
        ))}
      </group>

      {/* Back Wall: Wall Frames Cluster */}
      <group
        position={[3.2, 2.25, -3.92]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('wall-frames');
        }}
      >
        {[-0.95, 0, 0.95].map((fx, i) => (
          <group key={i} position={[fx, i === 1 ? 0.12 : 0, 0]}>
            <mesh>
              <boxGeometry args={[0.75, 0.95, 0.05]} />
              <meshStandardMaterial color="#252932" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.03]}>
              <boxGeometry args={[0.6, 0.8, 0.01]} />
              <meshStandardMaterial color="#d6d3cb" roughness={0.85} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Left Wall: Notebook Shelf (6 notebooks) */}
      <group
        position={[-5.75, 0, -1.4]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('experience-shelf');
        }}
      >
        <mesh position={[0.25, 0.45, 0]}>
          <boxGeometry args={[0.7, 0.9, 2.6]} />
          <meshStandardMaterial color="#24272e" roughness={0.7} />
        </mesh>
        <mesh position={[0.1, 1.55, 0]}>
          <boxGeometry args={[0.45, 0.06, 2.4]} />
          <meshStandardMaterial color="#423428" roughness={0.75} />
        </mesh>
        {PHASE1_NOTEBOOK_LABELS.map((nb, i) => (
          <mesh key={nb.id} position={[0.12, 1.82, -0.85 + i * 0.34]}>
            <boxGeometry args={[0.3, 0.46, 0.11]} />
            <meshStandardMaterial color={nb.color} roughness={0.8} />
          </mesh>
        ))}
      </group>

      {/* Left Wall: Reading Corner (20 spines) */}
      <group
        position={[-5.7, 0, 1.9]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('reading-shelf');
        }}
      >
        <mesh position={[0.15, 1.15, 0]}>
          <boxGeometry args={[0.48, 2.3, 2.2]} />
          <meshStandardMaterial color="#2c241d" roughness={0.8} />
        </mesh>
        {PHASE1_BOOK_SPINES.map((b, i) => {
          const row = i < 10 ? 0 : 1;
          const col = i % 10;
          return (
            <mesh key={b.title} position={[0.22, 1.65 - row * 0.65, -0.82 + col * 0.18]}>
              <boxGeometry args={[0.26, 0.38, 0.09]} />
              <meshStandardMaterial color={b.color} roughness={0.85} />
            </mesh>
          );
        })}
        <mesh position={[1.15, 0.35, 0.2]}>
          <boxGeometry args={[0.75, 0.32, 0.75]} />
          <meshStandardMaterial color="#2a313a" roughness={0.85} />
        </mesh>
        <mesh position={[0.85, 0.75, 0.2]}>
          <boxGeometry args={[0.16, 0.6, 0.75]} />
          <meshStandardMaterial color="#2a313a" roughness={0.85} />
        </mesh>
      </group>

      {/* Center Floor: Prototype Display Table (8 prototypes) */}
      <group
        position={[-0.3, 0, 0.4]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('projects-table');
        }}
      >
        <mesh position={[0, 0.76, 0]}>
          <boxGeometry args={[3.4, 0.1, 1.6]} />
          <meshStandardMaterial color="#252830" roughness={0.6} />
        </mesh>
        {[
          [-1.5, 0.36, -0.65],
          [1.5, 0.36, -0.65],
          [-1.5, 0.36, 0.65],
          [1.5, 0.36, 0.65],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <boxGeometry args={[0.1, 0.72, 0.1]} />
            <meshStandardMaterial color="#181a20" metalness={0.5} />
          </mesh>
        ))}
        {PHASE1_PROTOTYPE_LABELS.map((p, i) => {
          const row = i < 4 ? 0 : 1;
          const col = i % 4;
          return (
            <group key={p.id} position={[-1.1 + col * 0.73, 0.94, -0.35 + row * 0.7]}>
              <mesh>
                <boxGeometry args={[0.32, 0.24, 0.28]} />
                <meshStandardMaterial color="#3c424f" metalness={0.3} roughness={0.4} />
              </mesh>
              <mesh position={[0, -0.1, 0.22]}>
                <boxGeometry args={[0.26, 0.04, 0.1]} />
                <meshStandardMaterial color="#d4d0c5" roughness={0.8} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Right Side: CS Bench */}
      <group position={[3.8, 0, -1.5]}>
        <mesh position={[0.2, 0.76, 0.2]}>
          <boxGeometry args={[1.6, 0.08, 2.8]} />
          <meshStandardMaterial color="#2a241e" roughness={0.75} />
        </mesh>
        <group
          position={[0.3, 1.32, 0.3]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-terminal');
          }}
        >
          <mesh>
            <boxGeometry args={[0.18, 0.72, 0.95]} />
            <meshStandardMaterial color="#1c1f24" roughness={0.5} />
          </mesh>
          <mesh position={[-0.1, 0, 0]}>
            <boxGeometry args={[0.02, 0.6, 0.84]} />
            <meshStandardMaterial color="#0b151e" emissive="#38bdf8" emissiveIntensity={0.28} />
          </mesh>
        </group>

        <group
          position={[0.4, 1.45, -1.0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-rack');
          }}
        >
          <mesh>
            <boxGeometry args={[0.7, 1.4, 0.85]} />
            <meshStandardMaterial color="#191c22" metalness={0.5} roughness={0.45} />
          </mesh>
          {[0.4, 0.1, -0.2, -0.5].map((ry, i) => (
            <mesh key={i} position={[-0.36, ry, 0.25]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshBasicMaterial color={i % 2 === 0 ? '#38bdf8' : '#10b981'} />
            </mesh>
          ))}
        </group>

        <group
          position={[-1.05, 0, 0.35]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-stool');
          }}
        >
          <mesh position={[0, 0.56, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.08, 20]} />
            <meshStandardMaterial color="#2b303a" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.04, 0.18, 0.54, 12]} />
            <meshStandardMaterial color="#1a1d24" metalness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Right Side: Stats Bench */}
      <group
        position={[3.7, 0, 1.5]}
        rotation={[0, -0.18, 0]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('stats-table');
        }}
      >
        <mesh position={[0, 0.88, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[1.4, 0.07, 1.9]} />
          <meshStandardMaterial color="#312b24" roughness={0.75} />
        </mesh>
        <mesh position={[-0.02, 0.93, 0]} rotation={[0, 0, 0.15]}>
          <boxGeometry args={[0.95, 0.02, 1.35]} />
          <meshStandardMaterial color="#e8e4da" roughness={0.9} />
        </mesh>
        <mesh position={[0.1, 0.55, 1.3]}>
          <boxGeometry args={[0.65, 1.1, 0.6]} />
          <meshStandardMaterial color="#272b33" roughness={0.5} />
        </mesh>
      </group>

      {/* Foreground Right: Front Desk */}
      <group position={[2.6, 0, 2.9]}>
        <mesh
          position={[0, 0.52, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('front-desk');
          }}
        >
          <boxGeometry args={[1.9, 1.04, 0.9]} />
          <meshStandardMaterial color="#23262e" roughness={0.7} />
        </mesh>
        <mesh
          position={[-0.4, 1.06, -0.1]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('resume-clipboard');
          }}
        >
          <boxGeometry args={[0.34, 0.03, 0.44]} />
          <meshStandardMaterial color="#e2ded4" roughness={0.85} />
        </mesh>
        <group
          position={[0.55, 1.18, -0.15]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('connectome-easter-egg');
          }}
        >
          <mesh position={[-0.07, 0.04, 0]}>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color="#60a5fa" roughness={0.4} />
          </mesh>
          <mesh position={[0.07, 0.04, 0]}>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color="#60a5fa" roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.02, 0.08, 0.14, 12]} />
            <meshStandardMaterial color="#374151" metalness={0.5} />
          </mesh>
        </group>
      </group>
    </>
  );
}
