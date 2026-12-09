import { Suspense, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useLabStore } from '../store/useLabStore';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { SKILLS } from '../content/about';
import { ACCENTS } from '../content/site';
import { CameraRig } from './CameraRig';
import { HotspotLabels } from './HotspotLabels';
import { TerminalScreen } from './TerminalScreen';
import { PrototypeModels } from './PrototypeModels';
import { NormalizedGLB } from './NormalizedGLB';
import {
  makeBrushedSteelTexture,
  makeChalkboardTexture,
  makeClockFaceTexture,
  makeFrameTexture,
  makePlacardTexture,
  makeRackTexture,
  makeResumeClipboardTexture,
  makeSpineLabelTexture,
  makeStatsPlotTexture,
  makeWallPlasterTexture,
  makeWalnutFloorTexture,
  makeWindowExteriorTexture,
  makeWoodTexture,
} from './textures';

const SPINE_PALETTE = [
  '#2c3a55', '#5c2e35', '#2e4a3a', '#a68a64', '#33363b', '#4a5560',
];

function NotebookMesh({
  roleId,
  orgShort,
  color,
  zPos,
  thickness,
  selected,
  onSelect,
}: {
  roleId: string;
  orgShort: string;
  color: string;
  zPos: number;
  thickness: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const spineTex = useMemo(() => makeSpineLabelTexture(orgShort, color), [orgShort, color]);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tx = selected ? 0.14 : hovered ? 0.05 : 0;
    const tr = selected ? 0.14 : 0;
    if (reduced) {
      g.position.x = tx;
      g.rotation.z = tr;
    } else {
      g.position.x = THREE.MathUtils.lerp(g.position.x, tx, Math.min(1, delta * 9));
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, tr, Math.min(1, delta * 9));
    }
  });

  return (
    <group
      ref={ref}
      key={roleId}
      position={[0, 1.42, zPos]}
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
        onSelect();
      }}
    >
      <RoundedBox args={[0.21, 0.28, thickness]} radius={0.005} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.92} />
      </RoundedBox>
      <mesh position={[0.106, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[thickness * 0.9, 0.27]} />
        <meshStandardMaterial map={spineTex} roughness={0.9} />
      </mesh>
      {hovered && (
        <Html position={[0.18, 0.18, 0]} center>
          <div className="hover-tooltip">{orgShort}</div>
        </Html>
      )}
    </group>
  );
}

function SpineMesh({
  slug,
  label,
  color,
  position,
  dims,
  tilt,
  selected,
  onSelect,
}: {
  slug: string;
  label: string;
  color: string;
  position: [number, number, number];
  dims: [number, number, number];
  tilt: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const spineTex = useMemo(() => makeSpineLabelTexture(label, color), [label, color]);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tx = selected ? 0.12 : hovered ? 0.04 : 0;
    if (reduced) g.position.x = position[0] + tx;
    else g.position.x = THREE.MathUtils.lerp(g.position.x, position[0] + tx, Math.min(1, delta * 9));
  });

  return (
    <group
      ref={ref}
      key={slug}
      position={position}
      rotation={[tilt, 0, 0]}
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
        onSelect();
      }}
    >
      <RoundedBox args={dims} radius={0.004} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.95} />
      </RoundedBox>
      <mesh position={[dims[0] / 2 + 0.001, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[dims[2] * 0.9, dims[1] * 0.94]} />
        <meshStandardMaterial map={spineTex} roughness={0.92} />
      </mesh>
      {hovered && (
        <Html position={[0.15, dims[1] / 2 + 0.06, 0]} center>
          <div className="hover-tooltip">{label}</div>
        </Html>
      )}
    </group>
  );
}

function DirectedSpot({
  lightRef,
  target,
  position,
  color,
  intensity,
  distance,
  decay = 2,
  angle = 0.8,
  penumbra = 0.7,
  castShadow = false,
  shadowMapSize = 512,
  shadowBias = -0.0003,
}: {
  lightRef?: React.Ref<THREE.SpotLight>;
  target: [number, number, number];
  position: [number, number, number];
  color: string;
  intensity: number;
  distance: number;
  decay?: number;
  angle?: number;
  penumbra?: number;
  castShadow?: boolean;
  shadowMapSize?: number;
  shadowBias?: number;
}) {
  const targetObj = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(target[0], target[1], target[2]);
    return o;
  }, [target[0], target[1], target[2]]);

  return (
    <>
      <primitive object={targetObj} />
      <spotLight
        ref={lightRef}
        position={position}
        target={targetObj}
        color={color}
        intensity={intensity}
        distance={distance}
        decay={decay}
        angle={angle}
        penumbra={penumbra}
        castShadow={castShadow}
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-bias={shadowBias}
        shadow-normalBias={0.02}
      />
    </>
  );
}

export function LabScene() {
  const selectObject = useLabStore((s) => s.selectObject);
  const selectRole = useLabStore((s) => s.selectRole);
  const selectReflection = useLabStore((s) => s.selectReflection);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const toggleLighting = useLabStore((s) => s.toggleLighting);

  const isDay = lightingPreset === 'day';

  // Cached procedural textures (Section 7)
  const floorTex = useMemo(() => makeWalnutFloorTexture(), []);
  const wallTex = useMemo(() => makeWallPlasterTexture(), []);
  const woodTex = useMemo(() => makeWoodTexture('#5e4332'), []);
  const steelTex = useMemo(() => makeBrushedSteelTexture(), []);
  const chalkboardTex = useMemo(() => makeChalkboardTexture(), []);
  const statsTex = useMemo(() => makeStatsPlotTexture('drafting'), []);
  const plotterTex = useMemo(() => makeStatsPlotTexture('plotter'), []);
  const statsPlacardTex = useMemo(() => makePlacardTexture('WISCURDS', '133,000+ cells · 66+ datasets'), []);
  const rackTex = useMemo(() => makeRackTexture([...SKILLS.rackLabels, 'SIRIS', 'StackScope']), []);
  const clockTex = useMemo(() => makeClockFaceTexture(new Date()), []);
  const resumeTex = useMemo(() => makeResumeClipboardTexture(), []);
  const contactCardTex = useMemo(() => makePlacardTexture('CONTACT', 'kithany@wisc.edu'), []);
  const extNightTex = useMemo(() => makeWindowExteriorTexture(false), []);
  const extDayTex = useMemo(() => makeWindowExteriorTexture(true), []);

  const frameTextures = useMemo(
    () => [
      makeFrameTexture(
        'UW–Madison',
        ['B.S. Computer Science', 'B.S. Statistics', 'B.S. Mathematics', 'Prog & Computing', 'Cert: Data Science', 'Aug 2025 – Dec 2027'],
        ACCENTS.education
      ),
      makeFrameTexture(
        'Eagle Scout',
        ['Boy Scouts of America', '165 service hours', '11-person team', '10 wildlife shelters', 'May 2020 – Feb 2025'],
        ACCENTS.education
      ),
      makeFrameTexture(
        'Certifications',
        ['GCP Research (CITI)', 'AI Literacy (IBM)', 'Google Cloud', 'Cybersecurity (IBM)', 'Design Thinking (IBM)', 'UW CITI (2x)'],
        ACCENTS.education
      ),
    ],
    []
  );

  // Power cables from CS bench/rack to wall outlet (Section 5: TubeGeometry r=0.008m)
  const cableGeo1 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.45, 0.28, -2.0),
      new THREE.Vector3(2.55, 0.06, -2.2),
      new THREE.Vector3(2.38, 0.14, -2.35),
      new THREE.Vector3(2.32, 0.34, -2.38),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.008, 8, false);
  }, []);

  const cableGeo2 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.38, 0.88, -1.15),
      new THREE.Vector3(2.58, 0.32, -1.45),
      new THREE.Vector3(2.52, 0.04, -2.0),
      new THREE.Vector3(2.36, 0.34, -2.38),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.008, 8, false);
  }, []);

  // Connectome delicate spinal arc
  const spineTubeGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.09, 0.02),
      new THREE.Vector3(0, 0.04, 0.05),
      new THREE.Vector3(0, -0.02, 0.03),
    ]);
    return new THREE.TubeGeometry(curve, 12, 0.009, 8, false);
  }, []);

  // Refs for animated lights & blinds (800ms shift transition)
  const hemiRef = useRef<THREE.HemisphereLight | null>(null);
  const windowLightRef = useRef<THREE.DirectionalLight | null>(null);
  const deskLampLightRef = useRef<THREE.SpotLight>(null);
  const floorLampLightRef = useRef<THREE.SpotLight>(null);
  const statsSpotRef = useRef<THREE.SpotLight>(null);
  const protoSpotRef = useRef<THREE.SpotLight>(null);
  const blindsGroupRef = useRef<THREE.Group | null>(null);
  const plotterHeadRef = useRef<THREE.Group>(null);
  const rackLedsRef = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const windowTargetObj = useMemo(() => {
    const o = new THREE.Object3D();
    o.position.set(0.45, 0.2, 0.6);
    return o;
  }, []);

  useFrame((state, delta) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = reduced ? 1 : Math.min(1, delta * 3.8);

    // Animate renderer exposure cleanly between Night (1.12) and Day (1.0)
    state.gl.toneMappingExposure = THREE.MathUtils.lerp(
      state.gl.toneMappingExposure,
      isDay ? 1.0 : 1.14,
      step
    );

    if (hemiRef.current) {
      hemiRef.current.intensity = THREE.MathUtils.lerp(hemiRef.current.intensity, isDay ? 0.62 : 0.24, step);
      hemiRef.current.color.lerp(new THREE.Color(isDay ? '#cfe4ff' : '#2a3448'), step);
    }
    if (windowLightRef.current) {
      windowLightRef.current.intensity = THREE.MathUtils.lerp(windowLightRef.current.intensity, isDay ? 2.4 : 1.35, step);
      windowLightRef.current.color.lerp(new THREE.Color(isDay ? '#fff3e0' : '#7fa8d9'), step);
    }
    if (deskLampLightRef.current) {
      deskLampLightRef.current.intensity = THREE.MathUtils.lerp(deskLampLightRef.current.intensity, isDay ? 3.2 : 12.5, step);
    }
    if (floorLampLightRef.current) {
      floorLampLightRef.current.intensity = THREE.MathUtils.lerp(floorLampLightRef.current.intensity, isDay ? 2.5 : 10.5, step);
    }
    if (statsSpotRef.current) {
      statsSpotRef.current.intensity = THREE.MathUtils.lerp(statsSpotRef.current.intensity, isDay ? 2.2 : 8.5, step);
    }
    if (protoSpotRef.current) {
      protoSpotRef.current.intensity = THREE.MathUtils.lerp(protoSpotRef.current.intensity, isDay ? 4.5 : 14.5, step);
    }

    // Venetian blinds tilt + lift for Day shift
    if (blindsGroupRef.current) {
      const targetScaleY = isDay ? 0.22 : 1.0;
      const targetY = isDay ? 0.54 : 0;
      blindsGroupRef.current.scale.y = THREE.MathUtils.lerp(blindsGroupRef.current.scale.y, targetScaleY, step);
      blindsGroupRef.current.position.y = THREE.MathUtils.lerp(blindsGroupRef.current.position.y, targetY, step);
      blindsGroupRef.current.children.forEach((slat) => {
        slat.rotation.x = THREE.MathUtils.lerp(slat.rotation.x, isDay ? 0.05 : 0.52, step);
      });
    }

    if (!reduced) {
      if (plotterHeadRef.current) {
        plotterHeadRef.current.position.z = Math.sin(state.clock.elapsedTime * 1.4) * 0.18;
      }
      rackLedsRef.current.forEach((mat, idx) => {
        if (!mat) return;
        const on = Math.sin(state.clock.elapsedTime * (2.4 + idx * 0.85)) > 0.1;
        mat.emissiveIntensity = on ? 0.9 : 0.15;
      });
    }
  });

  // 20 varied book spines (Section 5: height 0.22-0.30m, thickness 0.025-0.042m, depth 0.16-0.21m, tilt +/-1.5deg)
  const bookSpecs = useMemo(() => {
    return REFLECTIONS.map((r, i) => {
      const h = 0.22 + ((i * 37) % 8) * 0.01;
      const t = 0.028 + ((i * 19) % 4) * 0.004;
      const d = 0.16 + ((i * 29) % 5) * 0.01;
      const tilt = i % 5 === 0 ? 0.022 : i % 7 === 0 ? -0.02 : 0;
      const color = SPINE_PALETTE[i % SPINE_PALETTE.length];
      return { r, h, t, d, tilt, color };
    });
  }, []);

  return (
    <>
      <color attach="background" args={['#070709']} />
      <CameraRig />
      <HotspotLabels />

      {/* Procedural studio/window environment (zero external HDRI fetch; gives metals/Bakelite real specular edge highlights) */}
      <Environment resolution={128} frames={1} environmentIntensity={isDay ? 0.52 : 0.36}>
        <Lightformer form="rect" intensity={1.8} color="#7fa8d9" position={[0.45, 2.2, -3.5]} scale={[2.5, 2.0, 1]} />
        <Lightformer form="circle" intensity={2.2} color="#ffb454" position={[3.0, 2.5, 1.0]} scale={2} />
        <Lightformer form="rect" intensity={0.8} color="#f4f3ef" position={[-3.0, 4.0, 2.0]} rotation={[Math.PI / 2, 0, 0]} scale={[4, 4, 1]} />
      </Environment>

      {/* Section 6 Lighting Rig */}
      <hemisphereLight ref={hemiRef} args={['#2a3448', '#1a140e', isDay ? 0.62 : 0.24]} />

      {/* Window moonlight / daylight casting shadows through open window + blinds */}
      <primitive object={windowTargetObj} />
      <directionalLight
        ref={windowLightRef}
        position={[0.45, 2.3, -4.4]}
        target={windowTargetObj}
        intensity={isDay ? 2.4 : 1.35}
        color={isDay ? '#fff3e0' : '#7fa8d9'}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.02}
        shadow-camera-left={-4.8}
        shadow-camera-right={4.6}
        shadow-camera-top={3.8}
        shadow-camera-bottom={-3.6}
        shadow-camera-near={0.5}
        shadow-camera-far={14}
      />

      {/* Soft picture-wash fill on Math chalkboard & Experience notebooks */}
      <DirectedSpot
        position={[-1.85, 2.75, -0.7]}
        target={[-2.1, 1.48, -2.2]}
        color="#ffe2ba"
        intensity={isDay ? 1.0 : 2.6}
        distance={4.8}
        angle={0.95}
        penumbra={0.85}
      />
      <DirectedSpot
        position={[-2.15, 2.45, -0.6]}
        target={[-3.38, 1.25, -1.0]}
        color="#ffe2ba"
        intensity={isDay ? 0.8 : 2.1}
        distance={4.0}
        angle={0.85}
        penumbra={0.85}
      />

      {/* CS Desk Lamp practical */}
      <DirectedSpot
        lightRef={deskLampLightRef}
        position={[2.0, 1.38, -0.78]}
        target={[2.3, 0.9, -1.15]}
        color="#ffb454"
        intensity={12.5}
        distance={4.2}
        angle={0.95}
        penumbra={0.8}
        castShadow
        shadowMapSize={512}
      />
      <pointLight position={[2.0, 1.35, -0.82]} color="#ffb454" intensity={isDay ? 0.5 : 1.6} distance={2.2} decay={2} />

      {/* Floor Lamp practical (Reading corner) */}
      <DirectedSpot
        lightRef={floorLampLightRef}
        position={[-2.95, 1.5, 2.05]}
        target={[-2.65, 0.35, 1.7]}
        color="#ffc27a"
        intensity={10.5}
        distance={5.0}
        angle={1.05}
        penumbra={0.85}
        castShadow
        shadowMapSize={512}
      />
      <pointLight position={[-2.95, 1.48, 2.05]} color="#ffc27a" intensity={isDay ? 0.4 : 1.5} distance={2.6} decay={2} />

      {/* Stats Bench spot */}
      <DirectedSpot
        lightRef={statsSpotRef}
        position={[1.7, 2.2, 0.85]}
        target={[2.35, 0.92, 0.95]}
        color="#ffd9a0"
        intensity={8.5}
        distance={4.5}
        angle={0.68}
        penumbra={0.65}
      />

      {/* Prototype Table overhead museum spot */}
      <DirectedSpot
        lightRef={protoSpotRef}
        position={[-0.35, 2.9, 0.25]}
        target={[-0.35, 0.85, 0.25]}
        color="#fff1d6"
        intensity={14.5}
        distance={6.0}
        angle={0.72}
        penumbra={0.68}
        castShadow
        shadowMapSize={1024}
        shadowBias={-0.0002}
      />

      {/* Subtle rack & terminal fill */}
      <pointLight position={[2.05, 1.25, -2.0]} color="#38BDF8" intensity={0.7} distance={1.8} decay={2} />
      <pointLight position={[1.95, 1.15, -1.15]} color="#ffe6c4" intensity={0.5} distance={1.4} decay={2} />

      {/* Grounding ContactShadows (baked in first 40 frames so runtime stays 60fps) */}
      <ContactShadows position={[0, 0.003, 0]} opacity={0.5} scale={9} blur={2.2} far={2.2} resolution={512} frames={40} />

      {/* =================== SECTION 5: ROOM SHELL (7.2 x 4.8 m) =================== */}
      <group>
        {/* Floor Slab (7.2 x 4.8 m, thickness 0.18 m, top at y=0) */}
        <RoundedBox args={[7.2, 0.18, 4.8]} radius={0.015} position={[0, -0.09, 0]} receiveShadow>
          <meshStandardMaterial map={floorTex} roughness={0.65} metalness={0} envMapIntensity={0.4} />
        </RoundedBox>

        {/* Back Wall (z=-2.46, height 3.0m) flush around 1.2x1.5m window opening */}
        <RoundedBox args={[3.59, 3.0, 0.12]} radius={0.002} position={[-1.94, 1.5, -2.46]} receiveShadow castShadow>
          <meshStandardMaterial map={wallTex} roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[2.59, 3.0, 0.12]} radius={0.002} position={[2.34, 1.5, -2.46]} receiveShadow castShadow>
          <meshStandardMaterial map={wallTex} roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[1.22, 0.91, 0.118]} radius={0.002} position={[0.45, 0.45, -2.46]} receiveShadow castShadow>
          <meshStandardMaterial map={wallTex} roughness={0.95} />
        </RoundedBox>
        <RoundedBox args={[1.22, 0.61, 0.118]} radius={0.002} position={[0.45, 2.7, -2.46]} receiveShadow castShadow>
          <meshStandardMaterial map={wallTex} roughness={0.95} />
        </RoundedBox>
        {/* Back Baseboard (0.12m tall, 0.02m proud) */}
        <RoundedBox args={[7.22, 0.12, 0.02]} radius={0.004} position={[0, 0.06, -2.39]} receiveShadow>
          <meshStandardMaterial color="#3a332a" roughness={0.8} />
        </RoundedBox>

        {/* Left Wall (x=-3.66, height 3.0m) */}
        <RoundedBox args={[0.12, 3.0, 4.8]} radius={0.01} position={[-3.66, 1.5, 0]} receiveShadow castShadow>
          <meshStandardMaterial map={wallTex} roughness={0.95} />
        </RoundedBox>
        {/* Left Baseboard */}
        <RoundedBox args={[0.02, 0.12, 4.8]} radius={0.004} position={[-3.59, 0.06, 0]} receiveShadow>
          <meshStandardMaterial color="#3a332a" roughness={0.8} />
        </RoundedBox>

        {/* Wall Clock (0.32 m diameter, real local time) */}
        <group position={[1.38, 2.38, -2.385]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.16, 0.03, 28]} />
            <meshStandardMaterial color="#17181a" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.017]}>
            <circleGeometry args={[0.145, 28]} />
            <meshStandardMaterial map={clockTex} roughness={0.5} />
          </mesh>
        </group>

        {/* Wall Outlet Plate + Power Cables (Section 5: TubeGeometry r=0.008m) */}
        <RoundedBox args={[0.08, 0.12, 0.015]} radius={0.003} position={[2.34, 0.34, -2.39]}>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        <mesh geometry={cableGeo1} castShadow>
          <meshStandardMaterial color="#17181a" roughness={0.8} />
        </mesh>
        <mesh geometry={cableGeo2} castShadow>
          <meshStandardMaterial color="#17181a" roughness={0.8} />
        </mesh>
      </group>

      {/* =================== MATH CHALKBOARD (2.6 x 1.4 m, bottom 0.95 m) =================== */}
      <group
        position={[-1.9, 1.65, -2.385]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('math-chalkboard');
        }}
      >
        <RoundedBox args={[2.68, 1.48, 0.04]} radius={0.01} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        <mesh position={[0, 0, 0.022]} receiveShadow>
          <planeGeometry args={[2.56, 1.36]} />
          <meshStandardMaterial map={chalkboardTex} roughness={0.95} />
        </mesh>
        {/* Chalk tray + 2 chalk sticks + eraser */}
        <RoundedBox args={[2.64, 0.03, 0.065]} radius={0.005} position={[0, -0.71, 0.045]} castShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        <mesh position={[-0.4, -0.685, 0.055]} rotation={[0, 0.2, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.006, 0.006, 0.06, 8]} />
          <meshStandardMaterial color="#f2ecdc" roughness={0.95} />
        </mesh>
        <mesh position={[-0.28, -0.685, 0.052]} rotation={[0, -0.1, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.006, 0.006, 0.055, 8]} />
          <meshStandardMaterial color="#f2ecdc" roughness={0.95} />
        </mesh>
        <RoundedBox args={[0.12, 0.025, 0.04]} radius={0.004} position={[0.35, -0.68, 0.05]} castShadow>
          <meshStandardMaterial color="#3a332a" roughness={0.9} />
        </RoundedBox>
      </group>

      {/* =================== WINDOW + ANIMATED VENETIAN BLINDS + EXTERIOR =================== */}
      <group
        position={[0.45, 1.65, -2.4]}
        onClick={(e) => {
          e.stopPropagation();
          toggleLighting();
        }}
      >
        {/* Exterior sky/moon/mountain backdrop placed cleanly outside back wall */}
        <mesh position={[0, 0, -0.32]}>
          <planeGeometry args={[1.6, 1.85]} />
          <meshBasicMaterial map={isDay ? extDayTex : extNightTex} />
        </mesh>
        {/* Cream enamel frame & sill (1.2 x 1.5 m, sill 0.9m) */}
        <RoundedBox args={[1.28, 0.05, 0.14]} radius={0.006} position={[0, -0.75, 0.03]} castShadow receiveShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} metalness={0.05} />
        </RoundedBox>
        <RoundedBox args={[1.28, 0.05, 0.12]} radius={0.006} position={[0, 0.75, 0.02]} castShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.05, 1.5, 0.12]} radius={0.006} position={[-0.615, 0, 0.02]} castShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.05, 1.5, 0.12]} radius={0.006} position={[0.615, 0, 0.02]} castShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        {/* Subtle window glass */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[1.18, 1.44]} />
          <meshStandardMaterial color="#dbeafe" transparent opacity={0.12} roughness={0.08} metalness={0.35} />
        </mesh>
        {/* Animated venetian slats casting striped shadows */}
        <group ref={blindsGroupRef}>
          {Array.from({ length: 16 }).map((_, idx) => (
            <mesh key={idx} position={[0, 0.64 - idx * 0.085, 0.035]} rotation={[0.52, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.16, 0.048, 0.006]} />
              <meshStandardMaterial color="#d8d0be" roughness={0.5} />
            </mesh>
          ))}
        </group>
      </group>

      {/* =================== WALL FRAMES (Education, Eagle Scout, Certs) =================== */}
      <group
        position={[2.25, 1.75, -2.385]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('wall-frames');
        }}
      >
        {[-0.62, 0, 0.62].map((fx, i) => (
          <group key={i} position={[fx, i === 1 ? 0.06 : 0, 0]}>
            <RoundedBox args={[0.5, 0.65, 0.03]} radius={0.005} castShadow receiveShadow>
              <meshStandardMaterial map={woodTex} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0, 0.017]}>
              <planeGeometry args={[0.42, 0.56]} />
              <meshStandardMaterial map={frameTextures[i]} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.44, 0.58]} />
              <meshStandardMaterial color="#ffffff" transparent opacity={0.1} roughness={0.08} metalness={0.3} />
            </mesh>
          </group>
        ))}
      </group>

      {/* =================== NOTEBOOK SHELF (Experience, 6 clothbound notebooks) =================== */}
      <group position={[-3.38, 0, -1.0]}>
        <Suspense fallback={null}>
          <NormalizedGLB
            url="./models/Drawer_2.glb"
            targetHeight={0.88}
            position={[0, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            overrides={[
              { match: 'wood_dark', color: '#3e2c20', roughness: 0.7 },
              { match: 'wood_light', color: '#6b4a33', roughness: 0.65 },
              { match: 'wood', color: '#5a4030', roughness: 0.65 },
            ]}
            onClick={(e) => {
              e.stopPropagation();
              selectObject('experience-shelf');
            }}
          />
        </Suspense>
        {/* Wall-mounted walnut shelf above cabinet */}
        <RoundedBox args={[0.26, 0.035, 1.35]} radius={0.006} position={[-0.08, 1.26, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        {ROLES.map((nb, i) => (
          <NotebookMesh
            key={nb.id}
            roleId={nb.id}
            orgShort={nb.orgShort}
            color={nb.spineColor}
            zPos={-0.45 + i * 0.18}
            thickness={0.044 + (i % 2) * 0.008}
            selected={activeObject === 'experience-shelf' && activeRoleId === nb.id}
            onSelect={() => selectRole(nb.id)}
          />
        ))}
      </group>

      {/* =================== READING CORNER (Bookshelf + 20 varied spines + Chair + Floor Lamp) =================== */}
      <group position={[-3.4, 0, 1.15]}>
        <Suspense fallback={null}>
          <NormalizedGLB
            url="./models/Bookshelf.glb"
            targetHeight={1.85}
            position={[0, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
            defaultColor="#5a4030"
            defaultRoughness={0.68}
            onClick={(e) => {
              e.stopPropagation();
              selectObject('reading-shelf');
            }}
          />
          <NormalizedGLB
            url="./models/Chair_3.glb"
            targetHeight={0.85}
            position={[1.05, 0, 0.35]}
            rotation={[0, 2.25, 0]}
            overrides={[
              { match: 'wood', color: '#4f3828', roughness: 0.65 },
              { match: 'cushin', color: '#2c3a55', roughness: 0.95 },
            ]}
          />
          <NormalizedGLB
            url="./models/Light_Floor1.glb"
            targetHeight={1.6}
            position={[0.45, 0, 0.92]}
            overrides={[
              { match: 'light', color: '#fff3d6', emissive: '#ffc27a', emissiveIntensity: isDay ? 0.25 : 1.0 },
              { match: 'metal', color: '#9aa0a6', metalness: 0.85, roughness: 0.38 },
              { match: 'grey', color: '#17181a', roughness: 0.4 },
            ]}
          />
        </Suspense>

        {/* 20 varied book spines across 2 visible shelf levels */}
        {bookSpecs.map(({ r, h, t, d, tilt, color }, i) => {
          const perRow = Math.ceil(bookSpecs.length / 2);
          const row = i < perRow ? 0 : 1;
          const col = i % perRow;
          const sy = row === 0 ? 1.24 : 0.78;
          const sz = -0.34 + col * 0.072;
          return (
            <SpineMesh
              key={r.slug}
              slug={r.slug}
              label={r.spineLabel}
              color={color}
              position={[0.02, sy + h / 2 - 0.12, sz]}
              dims={[d, h, t]}
              tilt={tilt}
              selected={activeObject === 'reading-shelf' && activeReflectionSlug === r.slug}
              onSelect={() => selectReflection(r.slug)}
            />
          );
        })}
      </group>

      {/* =================== PROTOTYPE DISPLAY TABLE (2.4 x 0.9 m, h=0.85m, museum style) =================== */}
      <group position={[-0.35, 0, 0.25]}>
        {/* Matte rug */}
        <RoundedBox args={[2.8, 0.012, 1.4]} radius={0.005} position={[0, 0.006, 0]} receiveShadow>
          <meshStandardMaterial color="#1d2026" roughness={0.98} />
        </RoundedBox>
        {/* Recessed plinth base */}
        <RoundedBox args={[1.9, 0.8, 0.6]} radius={0.012} position={[0, 0.4, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#1b1d22" roughness={0.75} />
        </RoundedBox>
        {/* Solid beveled walnut top */}
        <RoundedBox
          args={[2.4, 0.05, 0.9]}
          radius={0.012}
          position={[0, 0.825, 0]}
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            selectObject('projects-table');
          }}
        >
          <meshStandardMaterial map={woodTex} roughness={0.62} envMapIntensity={0.45} />
        </RoundedBox>
        <PrototypeModels projects={PROJECTS} />
      </group>

      {/* =================== CS BENCH (Standing desk 0.90m, CRT, keyboard, mouse, lamp, rack, stool) =================== */}
      <group position={[2.25, 0, -1.15]}>
        {/* Standing walnut bench top (1.5 x 0.75 m, top at 0.90m) */}
        <RoundedBox args={[0.75, 0.04, 1.5]} radius={0.01} position={[0, 0.88, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        {/* Drawer pedestal (0.45m wide, 3 drawers with steel pulls) */}
        <RoundedBox args={[0.65, 0.84, 0.45]} radius={0.008} position={[0, 0.43, -0.45]} castShadow receiveShadow>
          <meshStandardMaterial color="#3c3128" roughness={0.7} />
        </RoundedBox>
        {[0.68, 0.45, 0.22].map((dy, i) => (
          <group key={i} position={[-0.33, dy, -0.45]}>
            <RoundedBox args={[0.02, 0.19, 0.4]} radius={0.004} castShadow>
              <meshStandardMaterial color="#4a392d" roughness={0.68} />
            </RoundedBox>
            <mesh position={[-0.018, 0, 0]}>
              <boxGeometry args={[0.012, 0.015, 0.12]} />
              <meshStandardMaterial map={steelTex} metalness={0.9} roughness={0.35} />
            </mesh>
          </group>
        ))}
        {/* Steel frame side panel */}
        <RoundedBox args={[0.65, 0.86, 0.04]} radius={0.006} position={[0, 0.43, 0.68]} castShadow receiveShadow>
          <meshStandardMaterial map={steelTex} metalness={0.85} roughness={0.4} />
        </RoundedBox>

        {/* Terminal Monitor: angled +24deg toward room so live phosphor reads in overview & CS preset */}
        <group
          position={[0.1, 0.9, 0.05]}
          rotation={[0, 0.42, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-terminal');
          }}
        >
          <Suspense fallback={null}>
            <NormalizedGLB
              url="./models/computerScreen.glb"
              targetHeight={0.42}
              rotation={[0, -Math.PI / 2, 0]}
              defaultColor="#17181a"
              defaultRoughness={0.36}
              defaultMetalness={0.12}
            />
          </Suspense>
          <TerminalScreen position={[-0.1, 0.24, 0]} rotation={[0, -Math.PI / 2, 0]} size={[0.35, 0.26]} />
        </group>

        {/* Keyboard & Mouse + Desk Lamp */}
        <Suspense fallback={null}>
          <NormalizedGLB
            url="./models/computerKeyboard.glb"
            targetWidth={0.16}
            position={[-0.18, 0.9, 0.05]}
            rotation={[0, -Math.PI / 2, 0]}
            overrides={[
              { match: 'dark', color: '#3b332c', roughness: 0.5 },
              { match: 'medium', color: '#e8e0cc', roughness: 0.45 },
            ]}
          />
          <NormalizedGLB
            url="./models/computerMouse.glb"
            targetHeight={0.026}
            position={[-0.18, 0.9, 0.34]}
            rotation={[0, -Math.PI / 2, 0]}
            defaultColor="#e8e0cc"
            defaultRoughness={0.42}
          />
          <NormalizedGLB
            url="./models/Light_Desk.glb"
            targetHeight={0.44}
            position={[-0.12, 0.9, 0.52]}
            rotation={[0, -2.3, 0]}
            overrides={[
              { match: 'white', color: '#fff3d6', emissive: '#ffb454', emissiveIntensity: isDay ? 0.3 : 1.0 },
              { match: 'metal', color: '#9aa0a6', metalness: 0.85, roughness: 0.35 },
              { match: 'black', color: '#e8e0cc', roughness: 0.45 },
            ]}
          />
          {/* CS Stool (0.65m seat) */}
          <NormalizedGLB
            url="./models/Stool.glb"
            targetHeight={0.65}
            position={[-0.8, 0, 0.08]}
            overrides={[
              { match: 'wood', color: '#5a4030', roughness: 0.65 },
              { match: 'cushin', color: '#2c3a55', roughness: 0.95 },
            ]}
            onClick={(e) => {
              e.stopPropagation();
              selectObject('cs-stool');
            }}
          />
          {/* Steel trash bin */}
          <NormalizedGLB
            url="./models/Trashcan_Cylindric.glb"
            targetHeight={0.38}
            position={[-0.45, 0, -0.78]}
            defaultColor="#9aa0a6"
            defaultRoughness={0.38}
            defaultMetalness={0.9}
          />
        </Suspense>

        {/* Machine Rack (0.6 w x 1.9 h x 0.8 d m) angled toward viewer with dark gunmetal frame + faceplate */}
        <group
          position={[0.12, 0.95, -1.05]}
          rotation={[0, 0.36, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-rack');
          }}
        >
          <RoundedBox args={[0.72, 1.9, 0.6]} radius={0.014} castShadow receiveShadow>
            <meshStandardMaterial color="#252930" metalness={0.48} roughness={0.52} />
          </RoundedBox>
          <RoundedBox args={[0.74, 0.04, 0.62]} radius={0.008} position={[0, 0.95, 0]} castShadow>
            <meshStandardMaterial color="#3c424d" metalness={0.65} roughness={0.42} />
          </RoundedBox>
          <mesh position={[-0.365, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.56, 1.82]} />
            <meshStandardMaterial map={rackTex} roughness={0.45} metalness={0.5} />
          </mesh>
          {[0.68, 0.4, 0.12, -0.16, -0.44, -0.72].map((ry, i) => (
            <mesh key={i} position={[-0.37, ry, 0.22]}>
              <sphereGeometry args={[0.011, 8, 8]} />
              <meshStandardMaterial
                ref={(el) => {
                  rackLedsRef.current[i] = el;
                }}
                color={i % 2 === 0 ? '#38BDF8' : '#ffb454'}
                emissive={i % 2 === 0 ? '#38BDF8' : '#ffb454'}
                emissiveIntensity={0.85}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* =================== STATS BENCH (Drafting table 1.2x0.85m tilted 15deg + Plotter) =================== */}
      <group
        position={[2.25, 0, 0.75]}
        rotation={[0, -0.22, 0]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('stats-table');
        }}
      >
        {/* Open Steel Trestle Frame (2 end A-legs + footrail) */}
        {[-0.48, 0.48].map((tz, i) => (
          <group key={i} position={[0, 0, tz]}>
            <RoundedBox args={[0.04, 0.88, 0.04]} radius={0.005} position={[-0.26, 0.44, 0]} rotation={[0, 0, -0.14]} castShadow receiveShadow>
              <meshStandardMaterial map={steelTex} metalness={0.78} roughness={0.42} />
            </RoundedBox>
            <RoundedBox args={[0.04, 0.88, 0.04]} radius={0.005} position={[0.26, 0.44, 0]} rotation={[0, 0, 0.14]} castShadow receiveShadow>
              <meshStandardMaterial map={steelTex} metalness={0.78} roughness={0.42} />
            </RoundedBox>
            <RoundedBox args={[0.62, 0.035, 0.04]} radius={0.005} position={[0, 0.18, 0]} castShadow>
              <meshStandardMaterial map={steelTex} metalness={0.78} roughness={0.42} />
            </RoundedBox>
          </group>
        ))}
        <RoundedBox args={[0.04, 0.04, 0.98]} radius={0.005} position={[0, 0.18, 0]} castShadow>
          <meshStandardMaterial map={steelTex} metalness={0.78} roughness={0.42} />
        </RoundedBox>
        {/* Tilted walnut drafting top */}
        <group position={[0, 0.95, 0]} rotation={[0, 0, 0.24]}>
          <RoundedBox args={[0.85, 0.04, 1.2]} radius={0.01} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} roughness={0.65} />
          </RoundedBox>
          {/* Paper plot sheet */}
          <mesh position={[0.04, 0.023, -0.06]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} receiveShadow>
            <planeGeometry args={[0.68, 0.56]} />
            <meshStandardMaterial map={statsTex} roughness={0.9} />
          </mesh>
          {/* Parallel rule bar cleanly at bottom margin */}
          <RoundedBox args={[0.036, 0.018, 1.18]} radius={0.003} position={[-0.3, 0.032, 0]} castShadow>
            <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.35} />
          </RoundedBox>
          {/* Stats placard */}
          <group position={[-0.25, 0.04, 0.42]} rotation={[0, -Math.PI / 2, 0]}>
            <RoundedBox args={[0.24, 0.12, 0.01]} radius={0.003} rotation={[-0.5, 0, 0]} castShadow>
              <meshStandardMaterial color="#f2ecdc" roughness={0.9} />
            </RoundedBox>
            <mesh position={[0, 0.004, 0.007]} rotation={[-0.5, 0, 0]}>
              <planeGeometry args={[0.22, 0.1]} />
              <meshStandardMaterial map={statsPlacardTex} roughness={0.9} />
            </mesh>
          </group>
        </group>

        {/* Large-format Plotter (open tubular stand + roll paper + rail + Bakelite carriage head) */}
        <group position={[0.12, 0, 0.98]}>
          {/* Side legs */}
          {[-0.25, 0.25].map((pz, i) => (
            <RoundedBox key={i} args={[0.42, 0.84, 0.045]} radius={0.006} position={[0, 0.42, pz]} castShadow receiveShadow>
              <meshStandardMaterial color="#272b32" metalness={0.55} roughness={0.48} />
            </RoundedBox>
          ))}
          <RoundedBox args={[0.05, 0.04, 0.54]} radius={0.005} position={[0, 0.18, 0]} castShadow>
            <meshStandardMaterial map={steelTex} metalness={0.8} roughness={0.4} />
          </RoundedBox>
          {/* Plotter chassis bed */}
          <RoundedBox args={[0.48, 0.14, 0.58]} radius={0.012} position={[0, 0.88, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#e8e0cc" roughness={0.45} metalness={0.06} />
          </RoundedBox>
          {/* White paper supply roll */}
          <mesh position={[0.14, 0.96, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.048, 0.46, 20]} />
            <meshStandardMaterial color="#f2ecdc" roughness={0.88} />
          </mesh>
          {/* Chrome gantry carriage rail */}
          <mesh position={[-0.04, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.48, 12]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.88} roughness={0.32} />
          </mesh>
          {/* Printed residual sheet draping from roll */}
          <mesh position={[-0.24, 0.78, 0]} rotation={[0.48, -Math.PI / 2, 0]} castShadow>
            <planeGeometry args={[0.44, 0.36]} />
            <meshStandardMaterial map={plotterTex} roughness={0.9} side={THREE.DoubleSide} />
          </mesh>
          {/* Bakelite carriage head + subtle status LED */}
          <group ref={plotterHeadRef} position={[-0.04, 1.01, 0]}>
            <RoundedBox args={[0.07, 0.055, 0.075]} radius={0.006} castShadow>
              <meshStandardMaterial color="#17181a" roughness={0.38} metalness={0.15} />
            </RoundedBox>
            <mesh position={[-0.036, 0.01, 0]}>
              <sphereGeometry args={[0.007, 8, 8]} />
              <meshStandardMaterial color="#10B981" emissive="#10B981" emissiveIntensity={0.85} />
            </mesh>
          </group>
        </group>

        <Suspense fallback={null}>
          <NormalizedGLB
            url="./models/Stool.glb"
            targetHeight={0.65}
            position={[-0.82, 0, 0]}
            overrides={[
              { match: 'wood', color: '#5a4030', roughness: 0.65 },
              { match: 'cushin', color: '#2e4a3a', roughness: 0.95 },
            ]}
          />
        </Suspense>
      </group>

      {/* =================== FRONT DESK (1.6 x 1.05 x 0.6 m, Contact, Resume, Connectome) =================== */}
      <group position={[0.85, 0, 1.85]} rotation={[0, -0.25, 0]}>
        {/* Kickplate + walnut front panel reveal */}
        <RoundedBox args={[1.54, 0.09, 0.52]} radius={0.006} position={[0, 0.045, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#2c241d" roughness={0.75} />
        </RoundedBox>
        <RoundedBox
          args={[1.6, 0.92, 0.56]}
          radius={0.012}
          position={[0, 0.55, 0]}
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            selectObject('front-desk');
          }}
        >
          <meshStandardMaterial color="#e8e0cc" roughness={0.48} metalness={0.04} />
        </RoundedBox>
        {/* Walnut recessed vertical slats along public front */}
        {[-0.55, -0.28, 0, 0.28, 0.55].map((dx, i) => (
          <RoundedBox key={i} args={[0.025, 0.78, 0.02]} radius={0.003} position={[dx, 0.56, 0.285]} castShadow>
            <meshStandardMaterial map={woodTex} roughness={0.65} />
          </RoundedBox>
        ))}
        {/* Walnut overhanging top (0.03 m overhang) */}
        <RoundedBox
          args={[1.66, 0.04, 0.62]}
          radius={0.01}
          position={[0, 1.03, 0]}
          castShadow
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            selectObject('front-desk');
          }}
        >
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>

        {/* Contact card placard */}
        <group
          position={[0.02, 1.09, 0.06]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('front-desk');
          }}
        >
          <RoundedBox args={[0.24, 0.12, 0.012]} radius={0.003} rotation={[-0.45, 0, 0]} castShadow>
            <meshStandardMaterial color="#f2ecdc" roughness={0.9} />
          </RoundedBox>
          <mesh position={[0, 0.005, 0.008]} rotation={[-0.45, 0, 0]}>
            <planeGeometry args={[0.22, 0.1]} />
            <meshStandardMaterial map={contactCardTex} roughness={0.9} />
          </mesh>
        </group>

        {/* Resume Clipboard */}
        <group
          position={[-0.42, 1.06, -0.02]}
          rotation={[0, 0.15, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('resume-clipboard');
          }}
        >
          <RoundedBox args={[0.24, 0.012, 0.32]} radius={0.004} castShadow>
            <meshStandardMaterial color="#4a3426" roughness={0.7} />
          </RoundedBox>
          <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.21, 0.28]} />
            <meshStandardMaterial map={resumeTex} roughness={0.9} />
          </mesh>
          <RoundedBox args={[0.09, 0.015, 0.025]} radius={0.003} position={[0, 0.014, -0.14]} castShadow>
            <meshStandardMaterial color="#9aa0a6" metalness={0.88} roughness={0.35} />
          </RoundedBox>
        </group>

        {/* Hidden Connectome Easter Egg: matte cream anatomical hemispheres on brass stand (no cyan spheres!) */}
        <group
          position={[0.48, 1.15, -0.05]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('connectome-easter-egg');
          }}
        >
          <mesh position={[-0.036, 0.035, 0]} scale={[0.9, 1.0, 1.2]} castShadow>
            <sphereGeometry args={[0.044, 16, 16]} />
            <meshStandardMaterial color="#e8e0cc" roughness={0.65} />
          </mesh>
          <mesh position={[0.036, 0.035, 0]} scale={[0.9, 1.0, 1.2]} castShadow>
            <sphereGeometry args={[0.044, 16, 16]} />
            <meshStandardMaterial color="#e8e0cc" roughness={0.65} />
          </mesh>
          <mesh geometry={spineTubeGeo} castShadow>
            <meshStandardMaterial color="#b3883b" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.08, 0]} castShadow>
            <cylinderGeometry args={[0.032, 0.048, 0.02, 16]} />
            <meshStandardMaterial color="#17181a" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* Wall Coat Rack */}
      <Suspense fallback={null}>
        <NormalizedGLB
          url="./models/coatRack.glb"
          targetWidth={0.45}
          position={[-3.32, 1.55, -2.35]}
          overrides={[
            { match: 'wood', color: '#5a4030', roughness: 0.65 },
            { match: 'metal', color: '#9aa0a6', metalness: 0.85, roughness: 0.35 },
          ]}
        />
      </Suspense>
    </>
  );
}
