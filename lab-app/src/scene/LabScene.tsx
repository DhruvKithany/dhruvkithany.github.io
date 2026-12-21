import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Html, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useLabStore } from '../store/useLabStore';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { SKILLS } from '../content/about';
import { SITE, VIEWPOINTS } from '../content/site';
import { ViewpointId } from '../content/types';
import { renderResumeLaptopCanvas } from '../utils/resumePdf';
import { CameraRig } from './CameraRig';
import { HotspotLabels } from './HotspotLabels';
import { TerminalScreen } from './TerminalScreen';
import { PrototypeModels } from './PrototypeModels';
import { NormalizedGLB } from './NormalizedGLB';
import {
  clearTypographyTextures,
  makeArchiveBoxLabelTexture,
  makeBrushedSteelTexture,
  makeChalkboardTexture,
  makeClockFaceTexture,
  makeDesktopKeyboardTexture,
  makeDrakePosterTexture,
  makeExperienceWorkLogTexture,
  makeFrameTexture,
  makeJerseyTexture,
  makeLaptopDeckTexture,
  makeNotebookSpineTexture,
  makePlacardTexture,
  makeRackPlateTexture,
  makeResearchArtifactTexture,
  makeResearchBoardTexture,
  makeResumeFallbackScreenTexture,
  makeRockyPosterTexture,
  makeShaiJerseyTexture,
  makeSpineLabelTexture,
  makeStatsPlotTexture,
  makeVinylDiscTexture,
  makeVinylLabelTexture,
  makeVinylSleeveTexture,
  makeWallPlasterTexture,
  makeWalnutFloorTexture,
  makeWindowExteriorTexture,
  makeWoodTexture,
} from './textures';
import { EDUCATION } from '../content/education';

const SPINE_PALETTE = [
  '#2c3a55', '#5c2e35', '#2e4a3a', '#33363b', '#4a5560',
];

function NotebookMesh({
  indexNum,
  roleId,
  orgShort,
  roleTitle,
  color,
  zPos,
  thickness,
  selected,
  fontRev,
  onSelect,
}: {
  indexNum: number;
  roleId: string;
  orgShort: string;
  roleTitle: string;
  color: string;
  zPos: number;
  thickness: number;
  selected: boolean;
  fontRev: number;
  onSelect: () => void;
}) {
  const ref = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const activeObject = useLabStore((s) => s.activeObject);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const spineTex = useMemo(
    () => makeNotebookSpineTexture(indexNum, orgShort, roleTitle, color),
    [indexNum, orgShort, roleTitle, color, fontRev]
  );

  useEffect(() => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  }, [activeObject, cameraPreset, panelOpen]);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Pull forward along +X cleanly within deeper shelf plane (never overhanging front edge)
    const tx = selected ? 0.055 : hovered ? 0.025 : 0;
    if (reduced) {
      g.position.x = -0.075 + tx;
    } else {
      g.position.x = THREE.MathUtils.lerp(g.position.x, -0.075 + tx, Math.min(1, delta * 9));
    }
  });

  return (
    <group
      ref={ref}
      key={roleId}
      position={[-0.075, 1.4175, zPos]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        useLabStore.getState().setHoveredTooltip({ text: orgShort });
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        useLabStore.getState().setHoveredTooltip(null);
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
      {selected && (
        <mesh position={[0.107, 0.128, 0]}>
          <boxGeometry args={[0.01, 0.014, thickness * 0.92]} />
          <meshStandardMaterial color="#d8a24a" emissive="#d8a24a" emissiveIntensity={0.65} />
        </mesh>
      )}
    </group>
  );
}

function SpineMesh({
  indexNum,
  slug,
  label,
  color,
  position,
  dims,
  tilt,
  selected,
  fontRev,
  onSelect,
}: {
  indexNum: number;
  slug: string;
  label: string;
  color: string;
  position: [number, number, number];
  dims: [number, number, number];
  tilt: number;
  selected: boolean;
  fontRev: number;
  onSelect: () => void;
}) {
  const ref = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const activeObject = useLabStore((s) => s.activeObject);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const spineTex = useMemo(
    () => makeSpineLabelTexture(indexNum, label, color),
    [indexNum, label, color, fontRev]
  );

  useEffect(() => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  }, [activeObject, cameraPreset, panelOpen]);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Pull forward cleanly onto front lip of shelf ONLY (stays resting solidly on board)
    const tx = selected ? 0.062 : hovered ? 0.028 : 0;
    if (reduced) g.position.x = position[0] + tx;
    else g.position.x = THREE.MathUtils.lerp(g.position.x, position[0] + tx, Math.min(1, delta * 9));
  });

  return (
    <group
      ref={ref}
      key={slug}
      position={position}
      rotation={[tilt * 0.4, 0, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        useLabStore.getState().setHoveredTooltip({ text: `${String(indexNum).padStart(2, '0')} ${label.toUpperCase()}` });
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        useLabStore.getState().setHoveredTooltip(null);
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
      {selected && (
        <mesh position={[dims[0] / 2 + 0.002, dims[1] / 2 - 0.012, 0]}>
          <boxGeometry args={[0.01, 0.014, dims[2] * 0.92]} />
          <meshStandardMaterial color="#d8a24a" emissive="#d8a24a" emissiveIntensity={0.65} />
        </mesh>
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
  const selectLab = useLabStore((s) => s.selectLab);
  const selectSkillGroup = useLabStore((s) => s.selectSkillGroup);
  const selectReflection = useLabStore((s) => s.selectReflection);
  const enterViewpoint = useLabStore((s) => s.enterViewpoint);
  const setHoveredTooltip = useLabStore((s) => s.setHoveredTooltip);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeViewpoint = useLabStore((s) => s.activeViewpoint);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeLabId = useLabStore((s) => s.activeLabId);
  const activeSkillGroupId = useLabStore((s) => s.activeSkillGroupId);
  const activeReflectionSlug = useLabStore((s) => s.activeReflectionSlug);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const seated = useLabStore((s) => s.seated);
  const lightingPreset = useLabStore((s) => s.lightingPreset);

  const [laptopHovered, setLaptopHovered] = useState(false);
  const [laptopFocused, setLaptopFocused] = useState(false);
  const [hoveredVp, setHoveredVp] = useState<ViewpointId | null>(null);
  const [laptopPdfTex, setLaptopPdfTex] = useState<THREE.CanvasTexture | null>(null);
  const [clockTick, setClockTick] = useState(() => new Date());
  const [fontRev, setFontRev] = useState(0);

  const hoverShowRef = useRef<number | null>(null);
  const activeHoverKeyRef = useRef<string | null>(null);
  const clearDwellHover = () => {
    if (hoverShowRef.current !== null) {
      window.clearTimeout(hoverShowRef.current);
      hoverShowRef.current = null;
    }
    activeHoverKeyRef.current = null;
    setHoveredTooltip(null);
    document.body.style.cursor = 'auto';
  };
  const startDwellHover = (key: string, apply: () => void) => {
    if (activeHoverKeyRef.current === key && hoverShowRef.current === null) {
      document.body.style.cursor = 'pointer';
      return;
    }
    if (hoverShowRef.current !== null) {
      window.clearTimeout(hoverShowRef.current);
      hoverShowRef.current = null;
    }
    activeHoverKeyRef.current = key;
    document.body.style.cursor = 'pointer';
    hoverShowRef.current = window.setTimeout(() => {
      hoverShowRef.current = null;
      if (activeHoverKeyRef.current === key) {
        apply();
      }
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (hoverShowRef.current !== null) window.clearTimeout(hoverShowRef.current);
    };
  }, []);

  useEffect(() => {
    clearDwellHover();
    setLaptopHovered(false);
    setHoveredVp(null);
  }, [activeObject, activeViewpoint, cameraPreset, panelOpen]);

  // Single source of truth: render live Resume PDF page 1 directly onto the laptop texture
  useEffect(() => {
    let alive = true;
    let createdTex: THREE.CanvasTexture | null = null;
    renderResumeLaptopCanvas(SITE.resumeLocalUrl)
      .then((canvas) => {
        if (!alive) return;
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 16;
        tex.needsUpdate = true;
        createdTex = tex;
        setLaptopPdfTex(tex);
      })
      .catch(() => {
        // Fallback screen texture ("DHRUV KITHANY — RESUME") stays active automatically
      });
    return () => {
      alive = false;
      createdTex?.dispose();
    };
  }, []);

  useEffect(() => {
    let alive = true;
    if (typeof document !== 'undefined' && document.fonts) {
      Promise.all([
        document.fonts.ready,
        document.fonts.load('400 32px "Instrument Serif"'),
        document.fonts.load('500 24px "Chivo Mono"'),
      ])
        .then(() => {
          if (!alive) return;
          clearTypographyTextures();
          setFontRev((v) => v + 1);
        })
        .catch(() => {});
    }
    const id = window.setInterval(() => setClockTick(new Date()), 1000);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  const isDay = lightingPreset === 'day';

  // Cached procedural textures refreshed cleanly after JetBrains Mono + Instrument Serif font load
  const floorTex = useMemo(() => makeWalnutFloorTexture(), []);
  const wallTex = useMemo(() => makeWallPlasterTexture(), []);
  const woodTex = useMemo(() => makeWoodTexture('#5e4332'), []);
  const steelTex = useMemo(() => makeBrushedSteelTexture(), []);
  const chalkboardTex = useMemo(() => makeChalkboardTexture(), [fontRev]);
  const statsTex = useMemo(() => makeStatsPlotTexture('drafting'), [fontRev]);
  const plotterTex = useMemo(() => makeStatsPlotTexture('plotter'), [fontRev]);
  const statsPlacardTex = useMemo(() => makePlacardTexture('WISCURDS', '133,000+ cells · 66+ datasets'), [fontRev]);
  const rackPlateTextures = useMemo(
    () =>
      SKILLS.groups.map((grp) =>
        makeRackPlateTexture(grp, activeObject === 'cs-rack' && activeSkillGroupId === grp.id)
      ),
    [activeObject, activeSkillGroupId, fontRev]
  );
  const clockTex = useMemo(() => makeClockFaceTexture(clockTick, isDay), [clockTick, isDay, fontRev]);
  useEffect(() => {
    return () => clockTex.dispose();
  }, [clockTex]);
  const resumeFallbackTex = useMemo(() => makeResumeFallbackScreenTexture(), [fontRev]);
  const laptopDeckTex = useMemo(() => makeLaptopDeckTexture(), []);
  const desktopKbdTex = useMemo(() => makeDesktopKeyboardTexture(), []);
  const contactCardTex = useMemo(() => makePlacardTexture('CONTACT', 'kithany@wisc.edu'), [fontRev]);
  const researchBoardTex = useMemo(() => makeResearchBoardTexture(), [fontRev]);
  const experienceLogTex = useMemo(() => makeExperienceWorkLogTexture(), [fontRev]);
  const researchArtifacts = useMemo(
    () => [
      {
        kind: 'idia' as const,
        labId: 'idia-lab',
        tooltip: 'IDiA Lab — Stroke MRI Slices',
        tex: makeResearchArtifactTexture('idia'),
        pos: [-0.30, 0.822, -0.13] as [number, number, number],
        rotY: 0.14,
        size: [0.22, 0.008, 0.24] as [number, number, number],
        isSheet: true,
      },
      {
        kind: 'aepo' as const,
        labId: 'aepo-lab',
        tooltip: 'AEPO Lab — Masking Waveforms',
        tex: makeResearchArtifactTexture('aepo'),
        pos: [-0.01, 0.822, -0.12] as [number, number, number],
        rotY: -0.05,
        size: [0.22, 0.008, 0.24] as [number, number, number],
        isSheet: true,
      },
      {
        kind: 'wiscurds' as const,
        labId: 'wiscurds',
        tooltip: 'WISCURDS — Survey Census Stack',
        tex: makeResearchArtifactTexture('wiscurds'),
        pos: [0.28, 0.834, -0.12] as [number, number, number],
        rotY: -0.14,
        size: [0.21, 0.032, 0.23] as [number, number, number],
        isSheet: false,
        stackColor: '#dfd7c5',
      },
      {
        kind: 'f2f' as const,
        labId: 'farm-2-facts',
        tooltip: 'Farm 2 Facts — Mesonet Readout',
        tex: makeResearchArtifactTexture('f2f'),
        pos: [-0.15, 0.824, 0.14] as [number, number, number],
        rotY: 0.08,
        size: [0.22, 0.014, 0.20] as [number, number, number],
        isSheet: false,
        stackColor: '#ebe3cf',
      },
      {
        kind: 'siris' as const,
        labId: 'siris',
        tooltip: 'SIRIS — Compliance Audit Binder',
        tex: makeResearchArtifactTexture('siris'),
        pos: [0.16, 0.833, 0.14] as [number, number, number],
        rotY: -0.08,
        size: [0.25, 0.030, 0.18] as [number, number, number],
        isSheet: false,
        stackColor: '#25272d',
      },
    ],
    [fontRev]
  );
  const jerseyTex = useMemo(() => makeJerseyTexture(), [fontRev]);
  const shaiJerseyTex = useMemo(() => makeShaiJerseyTexture(), [fontRev]);
  const rockyPosterTex = useMemo(() => makeRockyPosterTexture(), [fontRev]);
  const drakePosterTex = useMemo(() => makeDrakePosterTexture(), [fontRev]);
  const vinylDiscTex = useMemo(() => makeVinylDiscTexture(), []);
  const vinylLabelTex = useMemo(() => makeVinylLabelTexture(), [fontRev]);
  const jColeSleeves = useMemo(
    () => [
      {
        title: 'KOD',
        tex: makeVinylSleeveTexture('KOD', 'Dreamville · 2018', '#9e2e26', '#1b1a18', '#efe8d8', 502),
        isFront: false,
      },
      {
        title: 'The Off-Season',
        tex: makeVinylSleeveTexture('The Off-Season', 'Dreamville · 2021', '#d8a24a', '#242320', '#ece4d2', 503),
        isFront: false,
      },
      {
        title: 'Might Delete Later',
        tex: makeVinylSleeveTexture('Might Delete Later', 'Dreamville · 2024', '#6b8599', '#1e2228', '#e8e2d4', 504),
        isFront: false,
      },
      {
        title: '2014 Forest Hills Drive',
        tex: makeVinylSleeveTexture('2014 Forest Hills Drive', 'Dreamville · 2014', '#b88b43', '#ece4d2', '#171614', 501),
        isFront: true,
      },
    ],
    [fontRev]
  );

  // Sculpted extruded jersey torso + sleeves + neck cutout with normalized UVs and subtle gravity drape folds
  const jerseyGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.08, 0.3);
    s.quadraticCurveTo(0, 0.24, 0.08, 0.3);
    s.lineTo(0.18, 0.28);
    s.lineTo(0.29, 0.16);
    s.lineTo(0.25, 0.04);
    s.lineTo(0.185, 0.09);
    s.lineTo(0.175, -0.1);
    s.lineTo(0.19, -0.31);
    s.quadraticCurveTo(0.1, -0.315, 0, -0.308);
    s.quadraticCurveTo(-0.1, -0.315, -0.19, -0.31);
    s.lineTo(-0.175, -0.1);
    s.lineTo(-0.185, 0.09);
    s.lineTo(-0.25, 0.04);
    s.lineTo(-0.29, 0.16);
    s.lineTo(-0.18, 0.28);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.022,
      bevelEnabled: true,
      bevelSize: 0.006,
      bevelThickness: 0.008,
      bevelSegments: 2,
      curveSegments: 10,
    });
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      let vz = pos.getZ(i);
      if (vy < 0.14) {
        const weight = (0.14 - vy) / 0.45;
        vz += 0.022 * Math.pow(weight, 1.45) + Math.sin(vx * 26) * 0.008 * weight;
        pos.setZ(i, vz);
      }
      const u = THREE.MathUtils.clamp((vx + 0.29) / 0.58, 0, 1);
      const v = THREE.MathUtils.clamp((vy + 0.315) / 0.615, 0, 1);
      uv.setXY(i, u, v);
    }
    pos.needsUpdate = true;
    uv.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, []);
  useEffect(() => () => jerseyGeo.dispose(), [jerseyGeo]);

  // Sleeveless NBA basketball jersey mesh for Shai Gilgeous-Alexander #2 OKC Thunder
  const basketballJerseyGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.072, 0.305);
    s.quadraticCurveTo(0, 0.215, 0.072, 0.305);
    s.lineTo(0.155, 0.295);
    s.quadraticCurveTo(0.132, 0.165, 0.175, 0.085);
    s.lineTo(0.168, -0.10);
    s.lineTo(0.182, -0.31);
    s.quadraticCurveTo(0.09, -0.316, 0, -0.309);
    s.quadraticCurveTo(-0.09, -0.316, -0.182, -0.31);
    s.lineTo(-0.168, -0.10);
    s.lineTo(-0.175, 0.085);
    s.quadraticCurveTo(-0.132, 0.165, -0.155, 0.295);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.022,
      bevelEnabled: true,
      bevelSize: 0.006,
      bevelThickness: 0.008,
      bevelSegments: 2,
      curveSegments: 12,
    });
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      let vz = pos.getZ(i);
      if (vy < 0.14) {
        const weight = (0.14 - vy) / 0.45;
        vz += 0.02 * Math.pow(weight, 1.4) + Math.sin(vx * 24) * 0.007 * weight;
        pos.setZ(i, vz);
      }
      const u = THREE.MathUtils.clamp((vx + 0.188) / 0.376, 0, 1);
      const v = THREE.MathUtils.clamp((vy + 0.316) / 0.621, 0, 1);
      uv.setXY(i, u, v);
    }
    pos.needsUpdate = true;
    uv.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, []);
  useEffect(() => () => basketballJerseyGeo.dispose(), [basketballJerseyGeo]);
  const archiveNotesTex = useMemo(() => makeArchiveBoxLabelTexture('FIELD NOTES', '#2c3a55'), [fontRev]);
  const archiveLogsTex = useMemo(() => makeArchiveBoxLabelTexture('LAB ARCHIVE', '#3a362e'), [fontRev]);
  const archiveFoliosTex = useMemo(() => makeArchiveBoxLabelTexture('FOLIO PRINTS', '#2a2d33'), [fontRev]);
  const extNightTex = useMemo(() => makeWindowExteriorTexture(false), [fontRev]);
  const extDayTex = useMemo(() => makeWindowExteriorTexture(true), [fontRev]);

  const frameTextures = useMemo(
    () => [
      makeFrameTexture(
        'UW–Madison',
        ['B.S. Computer Science', 'B.S. Statistics', 'B.S. Mathematics', 'Prog & Computing', 'Cert: Data Science', 'Aug 2025 – Dec 2027'],
        '#d8a24a'
      ),
      makeFrameTexture(
        'Eagle Scout',
        ['Boy Scouts of America', '165 service hours', '11-person team', '10 wildlife shelters', 'May 2020 – Feb 2025'],
        '#d8a24a'
      ),
      makeFrameTexture(
        `Certifications (${EDUCATION.certifications.length})`,
        [
          'GCP Clinical (CITI)',
          'AI Literacy (IBM)',
          'Google Cloud (Google)',
          'Cybersecurity (IBM)',
          'Design Thinking (IBM)',
          'Internet/Records (CITI)',
          'Human Subjects (CITI)',
        ],
        '#d8a24a'
      ),
    ],
    [fontRev]
  );

  // Power cables from rotated CS bench/rack to wall outlet
  const cableGeo1 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(3.02, 0.24, -1.86),
      new THREE.Vector3(2.8, 0.04, -2.18),
      new THREE.Vector3(2.55, 0.14, -2.34),
      new THREE.Vector3(2.32, 0.34, -2.38),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.008, 8, false);
  }, []);

  const cableGeo2 = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.86, 0.88, -1.68),
      new THREE.Vector3(2.14, 0.36, -1.98),
      new THREE.Vector3(2.28, 0.06, -2.22),
      new THREE.Vector3(2.36, 0.34, -2.38),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.008, 8, false);
  }, []);

  // Connectome delicate spinal arc connecting flush into pedestal base disc (y=-0.08 -> top=-0.07)
  const spineTubeGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.042, 0.004),
      new THREE.Vector3(0, 0.01, 0.014),
      new THREE.Vector3(0, -0.03, 0.008),
      new THREE.Vector3(0, -0.075, 0),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.01, 8, false);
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

  const dayCeilingFillRef = useRef<THREE.DirectionalLight>(null);
  const dayBouncePointRef = useRef<THREE.PointLight>(null);

  // B2: Guarantee single-source-of-truth immediate light sync whenever lightingPreset or seated changes
  useEffect(() => {
    if (hemiRef.current) {
      hemiRef.current.intensity = isDay ? 1.42 : 0.2;
      hemiRef.current.color.set(isDay ? '#e2eeff' : '#3a465e');
    }
    if (windowLightRef.current) {
      windowLightRef.current.intensity = isDay ? 4.0 : 0.58;
      windowLightRef.current.color.set(isDay ? '#fff6e5' : '#7fa8d9');
    }
    if (dayCeilingFillRef.current) {
      dayCeilingFillRef.current.intensity = isDay ? 1.25 : 0.12;
    }
    if (dayBouncePointRef.current) {
      dayBouncePointRef.current.intensity = isDay ? 3.6 : 0.42;
    }
  }, [isDay]);

  useFrame((state, delta) => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = reduced ? 1 : Math.min(1, delta * 3.8);

    // Night shift: deep shadow contrast so warm desk/floor/table pools carve the lab instead of flat wash
    state.gl.toneMappingExposure = THREE.MathUtils.lerp(
      state.gl.toneMappingExposure,
      isDay ? 1.26 : 1.05,
      step
    );

    if (hemiRef.current) {
      hemiRef.current.intensity = THREE.MathUtils.lerp(hemiRef.current.intensity, isDay ? 1.42 : 0.2, step);
      hemiRef.current.color.lerp(new THREE.Color(isDay ? '#e2eeff' : '#3a465e'), step);
    }
    if (windowLightRef.current) {
      windowLightRef.current.intensity = THREE.MathUtils.lerp(windowLightRef.current.intensity, isDay ? 4.4 : 0.58, step);
      windowLightRef.current.color.lerp(new THREE.Color(isDay ? '#f2f6fb' : '#7fa8d9'), step);
    }
    if (dayCeilingFillRef.current) {
      dayCeilingFillRef.current.intensity = THREE.MathUtils.lerp(dayCeilingFillRef.current.intensity, isDay ? 1.15 : 0.12, step);
    }
    if (dayBouncePointRef.current) {
      dayBouncePointRef.current.intensity = THREE.MathUtils.lerp(dayBouncePointRef.current.intensity, isDay ? 2.4 : 0.42, step);
    }
    if (deskLampLightRef.current) {
      deskLampLightRef.current.intensity = isDay ? 0 : THREE.MathUtils.lerp(deskLampLightRef.current.intensity, 12.5, step);
    }
    if (floorLampLightRef.current) {
      floorLampLightRef.current.intensity = isDay ? 0 : THREE.MathUtils.lerp(floorLampLightRef.current.intensity, 10.5, step);
    }
    if (statsSpotRef.current) {
      statsSpotRef.current.intensity = THREE.MathUtils.lerp(statsSpotRef.current.intensity, isDay ? 2.5 : 8.5, step);
    }
    if (protoSpotRef.current) {
      protoSpotRef.current.intensity = THREE.MathUtils.lerp(protoSpotRef.current.intensity, isDay ? 5.5 : 14.5, step);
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

  // 20 varied book spines sized cleanly for Bookshelf.glb opening (0.249m clearance)
  const bookSpecs = useMemo(() => {
    return REFLECTIONS.map((r, i) => {
      const h = 0.186 + ((i * 37) % 6) * 0.008;
      const t = 0.028 + ((i * 19) % 4) * 0.004;
      const d = 0.16 + ((i * 29) % 5) * 0.009;
      const tilt = i % 5 === 0 ? 0.02 : i % 7 === 0 ? -0.018 : 0;
      const color = SPINE_PALETTE[i % SPINE_PALETTE.length];
      return { r, h, t, d, tilt, color };
    });
  }, []);

  return (
    <>
      <CameraRig />
      <HotspotLabels />

      {/* Procedural studio/window environment re-baked per lighting shift (zero external HDRI fetch) */}
      <Environment key={lightingPreset} resolution={128} frames={1} environmentIntensity={isDay ? 0.72 : 0.42}>
        <Lightformer form="rect" intensity={1.8} color="#7fa8d9" position={[0.45, 2.2, -3.5]} scale={[2.5, 2.0, 1]} />
        <Lightformer form="circle" intensity={2.2} color="#ffb454" position={[3.0, 2.5, 1.0]} scale={2} />
        <Lightformer form="rect" intensity={0.8} color="#f4f3ef" position={[-3.0, 4.0, 2.0]} rotation={[Math.PI / 2, 0, 0]} scale={[4, 4, 1]} />
      </Environment>

      {/* Section 6 + Section 7 + Night Identity Lighting Rig */}
      <hemisphereLight ref={hemiRef} args={['#3a465e', '#1a140e', isDay ? 1.42 : 0.2]} />
      <directionalLight
        ref={dayCeilingFillRef}
        position={[1.8, 5.2, 3.2]}
        intensity={isDay ? 1.15 : 0.12}
        color={isDay ? '#f4f7fb' : '#fff8ee'}
      />
      <pointLight ref={dayBouncePointRef} position={[0, 2.4, 0.4]} intensity={isDay ? 2.4 : 0.42} color={isDay ? '#e8eef5' : '#f5ede0'} distance={10} decay={2} />
      {/* Grounded architectural laboratory floorplate frame & dark slate reveal */}
      <RoundedBox args={[7.26, 0.036, 4.86]} radius={0.008} position={[0, -0.17, 0]} receiveShadow>
        <meshStandardMaterial color="#161b22" roughness={0.85} metalness={0.18} />
      </RoundedBox>
      <RoundedBox args={[8.2, 0.05, 5.8]} radius={0.012} position={[0, -0.205, 0]} receiveShadow>
        <meshStandardMaterial color="#0b0d10" roughness={0.96} metalness={0.04} envMapIntensity={0.15} />
      </RoundedBox>

      {/* Restrained plaster wash along Back Wall so silhouettes stay legible without washing Night shadows */}
      <pointLight position={[0.45, 1.75, -2.08]} intensity={isDay ? 1.9 : 0.28} color={isDay ? '#eef4fa' : '#c8bfb0'} distance={5.0} decay={2} />
      <pointLight position={[-1.8, 2.15, -1.25]} intensity={isDay ? 1.4 : 0.32} color={isDay ? '#edf2f7' : '#f0dfc6'} distance={5.5} decay={2} />
      <pointLight position={[1.95, 2.15, -1.25]} intensity={isDay ? 1.4 : 0.32} color={isDay ? '#edf2f7' : '#f0dfc6'} distance={5.5} decay={2} />

      {/* Window exterior light casting shadows through open window + blinds */}
      <primitive object={windowTargetObj} />
      <directionalLight
        ref={windowLightRef}
        position={[0.45, 2.3, -4.4]}
        target={windowTargetObj}
        intensity={isDay ? 4.4 : 0.58}
        color={isDay ? '#f2f6fb' : '#7fa8d9'}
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

      {/* Soft picture-wash fill on Math chalkboard, Experience notebooks, and Education frames (Night practicals) */}
      <DirectedSpot
        position={[-1.55, 2.75, -0.7]}
        target={[-1.62, 1.48, -2.2]}
        color="#ffe2ba"
        intensity={isDay ? 0 : 2.6}
        distance={4.8}
        angle={0.95}
        penumbra={0.85}
      />
      <DirectedSpot
        position={[-2.15, 2.45, -0.6]}
        target={[-3.38, 1.25, -1.0]}
        color="#ffe2ba"
        intensity={isDay ? 0 : 2.4}
        distance={4.0}
        angle={0.85}
        penumbra={0.85}
      />
      <DirectedSpot
        position={[1.98, 2.65, -0.8]}
        target={[1.98, 1.85, -2.38]}
        color="#ffe7c2"
        intensity={isDay ? 0 : 2.6}
        distance={4.0}
        angle={0.9}
        penumbra={0.85}
      />

      {/* CS Desk Lamp practical — strictly 0 in Day shift across ALL presets/stool */}
      <DirectedSpot
        lightRef={deskLampLightRef}
        position={[2.12, 1.38, -1.36]}
        target={[1.84, 0.9, -1.6]}
        color="#ffb454"
        intensity={isDay ? 0 : 12.5}
        distance={4.2}
        angle={0.95}
        penumbra={0.8}
        castShadow
        shadowMapSize={512}
      />
      <pointLight position={[2.12, 1.35, -1.36]} color="#ffb454" intensity={isDay ? 0 : 1.6} distance={2.2} decay={2} />

      {/* Floor Lamp practical (Reading corner) — strictly 0 in Day shift */}
      <DirectedSpot
        lightRef={floorLampLightRef}
        position={[-2.95, 1.5, 2.05]}
        target={[-2.65, 0.35, 1.7]}
        color="#ffc27a"
        intensity={isDay ? 0 : 10.5}
        distance={5.0}
        angle={1.05}
        penumbra={0.85}
        castShadow
        shadowMapSize={512}
      />
      <pointLight position={[-2.95, 1.48, 2.05]} color="#ffc27a" intensity={isDay ? 0 : 1.5} distance={2.6} decay={2} />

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

      {/* Subtle rack, terminal & stool Night accent fill (strictly 0 in Day) */}
      <pointLight position={[2.75, 1.18, -1.65]} color="#d8a24a" intensity={isDay ? 0 : 0.7} distance={2.0} decay={2} />
      <pointLight position={[1.84, 1.18, -1.25]} color="#ffe6c4" intensity={isDay ? 0 : 0.55} distance={1.6} decay={2} />
      <pointLight position={[1.74, 1.05, -0.8]} color="#f5dfc0" intensity={isDay ? 0 : 1.1} distance={1.8} decay={2} />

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
        {/* N11: Finished dark walnut wall end caps & floor trim so side orbit never shows hollow edges */}
        <RoundedBox args={[0.025, 3.0, 0.14]} radius={0.004} position={[3.61, 1.5, -2.46]} castShadow>
          <meshStandardMaterial color="#2a221c" roughness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.14, 3.0, 0.025]} radius={0.004} position={[-3.66, 1.5, 2.41]} castShadow>
          <meshStandardMaterial color="#2a221c" roughness={0.8} />
        </RoundedBox>
        <RoundedBox args={[7.22, 0.03, 0.14]} radius={0.004} position={[0, 3.01, -2.46]} castShadow>
          <meshStandardMaterial color="#2a221c" roughness={0.8} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.03, 4.82]} radius={0.004} position={[-3.66, 3.01, 0]} castShadow>
          <meshStandardMaterial color="#2a221c" roughness={0.8} />
        </RoundedBox>

        {/* Wall Clock (0.32 m diameter, live local time + shift indicator, clear of window trim & frames) */}
        <group position={[1.44, 2.54, -2.385]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.16, 0.03, 28]} />
            <meshStandardMaterial color="#17181a" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0, 0.017]}>
            <circleGeometry args={[0.145, 28]} />
            <meshStandardMaterial
              map={clockTex}
              roughness={0.5}
              emissive="#f2dfb8"
              emissiveMap={clockTex}
              emissiveIntensity={isDay ? 0 : 0.24}
            />
          </mesh>
        </group>

        {/* Wall Outlet Plate + Plugged Molded Connectors + Power Cables */}
        <RoundedBox args={[0.08, 0.12, 0.015]} radius={0.003} position={[2.34, 0.34, -2.39]}>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        {[2.32, 2.36].map((px, pi) => (
          <RoundedBox key={pi} args={[0.022, 0.026, 0.022]} radius={0.003} position={[px, 0.34, -2.376]} castShadow>
            <meshStandardMaterial color="#17181a" roughness={0.5} />
          </RoundedBox>
        ))}
        <mesh geometry={cableGeo1} castShadow>
          <meshStandardMaterial color="#17181a" roughness={0.8} />
        </mesh>
        <mesh geometry={cableGeo2} castShadow>
          <meshStandardMaterial color="#17181a" roughness={0.8} />
        </mesh>
      </group>

      {/* =================== MATH CHALKBOARD (shifted clear of left wall & Experience shelf) =================== */}
      <group
        position={[-1.62, 1.65, -2.385]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('math-chalkboard');
        }}
      >
        <RoundedBox args={[2.56, 1.44, 0.04]} radius={0.01} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        <mesh position={[0, 0, 0.022]} receiveShadow>
          <planeGeometry args={[2.44, 1.32]} />
          <meshStandardMaterial map={chalkboardTex} roughness={0.95} />
        </mesh>
        {/* Chalk tray + 2 chalk sticks + eraser */}
        <RoundedBox args={[2.52, 0.03, 0.065]} radius={0.005} position={[0, -0.69, 0.045]} castShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        <mesh position={[-0.4, -0.665, 0.055]} rotation={[0, 0.2, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.006, 0.006, 0.06, 8]} />
          <meshStandardMaterial color="#f2ecdc" roughness={0.95} />
        </mesh>
        <mesh position={[-0.28, -0.665, 0.052]} rotation={[0, -0.1, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.006, 0.006, 0.055, 8]} />
          <meshStandardMaterial color="#f2ecdc" roughness={0.95} />
        </mesh>
        <RoundedBox args={[0.12, 0.025, 0.04]} radius={0.004} position={[0.35, -0.66, 0.05]} castShadow>
          <meshStandardMaterial color="#3a332a" roughness={0.9} />
        </RoundedBox>
      </group>

      {/* Mathematics Bench Proof Lectern (clear of Research Bench [-2.38] & Chalkboard, visually anchors Math in Overview) */}
      <group
        position={[-1.22, 0, -2.04]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('math-chalkboard');
        }}
      >
        {[
          [-0.24, -0.16],
          [0.24, -0.16],
          [-0.24, 0.16],
          [0.24, 0.16],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.37, lz]} castShadow>
            <boxGeometry args={[0.028, 0.74, 0.028]} />
            <meshStandardMaterial map={steelTex} metalness={0.82} roughness={0.38} />
          </mesh>
        ))}
        <RoundedBox args={[0.56, 0.028, 0.38]} radius={0.006} position={[0, 0.75, 0]} rotation={[0.12, 0, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </RoundedBox>
        {/* Lower shelf of proof ledgers */}
        <RoundedBox args={[0.5, 0.02, 0.34]} radius={0.004} position={[0, 0.22, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={steelTex} metalness={0.78} roughness={0.42} />
        </RoundedBox>
        <RoundedBox args={[0.24, 0.028, 0.28]} radius={0.004} position={[-0.08, 0.245, 0]} castShadow>
          <meshStandardMaterial color="#2c3a55" roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[0.24, 0.028, 0.28]} radius={0.004} position={[0.06, 0.275, 0.01]} rotation={[0, 0.08, 0]} castShadow>
          <meshStandardMaterial color="#2e4a3a" roughness={0.88} />
        </RoundedBox>
        {/* Open bound theorem ledger + brass divider compass on top */}
        <RoundedBox args={[0.32, 0.016, 0.23]} radius={0.003} position={[-0.06, 0.774, 0]} rotation={[0.12, 0.04, 0]} castShadow>
          <meshStandardMaterial color="#f2ecdc" roughness={0.92} />
        </RoundedBox>
        <mesh position={[-0.06, 0.784, 0]} rotation={[0.12, 0.04, 0]}>
          <boxGeometry args={[0.006, 0.004, 0.22]} />
          <meshStandardMaterial color="#2b241d" roughness={0.8} />
        </mesh>
        <mesh position={[0.17, 0.78, 0.04]} rotation={[0.12, 0.35, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.005, 0.005, 0.14, 10]} />
          <meshStandardMaterial color="#d8a24a" metalness={0.88} roughness={0.28} />
        </mesh>
      </group>

      {/* =================== WINDOW + MULLIONS + VENETIAN BLINDS + PARALLAX EXTERIOR =================== */}
      <group
        position={[0.45, 1.65, -2.4]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredTooltip({ text: 'UW–Madison Campus · Night Shift' });
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHoveredTooltip(null);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Sealed 4-wall interior exterior cavity (no floating wide planes peeking on L/R orbit) */}
        <group position={[0, 0, -0.06]}>
          <mesh position={[0, 0, -0.22]}>
            <planeGeometry args={[1.18, 1.46]} />
            <meshBasicMaterial map={isDay ? extDayTex : extNightTex} />
          </mesh>
          {/* Side, top, bottom & rear light-tight reveal box */}
          <mesh position={[-0.59, 0, -0.11]}>
            <boxGeometry args={[0.03, 1.5, 0.24]} />
            <meshStandardMaterial color={isDay ? '#b8b0a2' : '#1b1916'} roughness={0.9} />
          </mesh>
          <mesh position={[0.59, 0, -0.11]}>
            <boxGeometry args={[0.03, 1.5, 0.24]} />
            <meshStandardMaterial color={isDay ? '#b8b0a2' : '#1b1916'} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.74, -0.11]}>
            <boxGeometry args={[1.21, 0.03, 0.24]} />
            <meshStandardMaterial color={isDay ? '#b8b0a2' : '#1b1916'} roughness={0.9} />
          </mesh>
          <mesh position={[0, -0.74, -0.11]}>
            <boxGeometry args={[1.21, 0.03, 0.24]} />
            <meshStandardMaterial color={isDay ? '#b8b0a2' : '#1b1916'} roughness={0.9} />
          </mesh>
          <mesh position={[0, 0, -0.24]}>
            <boxGeometry args={[1.22, 1.5, 0.03]} />
            <meshStandardMaterial color="#141311" roughness={0.9} />
          </mesh>
        </group>
        {/* Deep window reveal casing + mullions */}
        <RoundedBox args={[1.28, 0.05, 0.16]} radius={0.006} position={[0, -0.75, 0.03]} castShadow receiveShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} metalness={0.05} />
        </RoundedBox>
        <RoundedBox args={[1.28, 0.05, 0.14]} radius={0.006} position={[0, 0.75, 0.02]} castShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.05, 1.5, 0.14]} radius={0.006} position={[-0.615, 0, 0.02]} castShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.05, 1.5, 0.14]} radius={0.006} position={[0.615, 0, 0.02]} castShadow>
          <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
        </RoundedBox>
        {/* Center vertical & mid horizontal sash mullions */}
        <RoundedBox args={[0.028, 1.46, 0.04]} radius={0.003} position={[0, 0, -0.01]} castShadow>
          <meshStandardMaterial color="#dcd4c0" roughness={0.5} />
        </RoundedBox>
        <RoundedBox args={[1.18, 0.024, 0.04]} radius={0.003} position={[0, 0.12, -0.01]} castShadow>
          <meshStandardMaterial color="#dcd4c0" roughness={0.5} />
        </RoundedBox>
        {/* Warm desaturated window glass */}
        <mesh position={[0, 0, -0.02]}>
          <planeGeometry args={[1.18, 1.44]} />
          <meshStandardMaterial color="#e8e3da" transparent opacity={0.09} roughness={0.08} metalness={0.35} />
        </mesh>
        {/* Animated venetian slats in muted warm grey-brown gradient */}
        <group ref={blindsGroupRef}>
          {Array.from({ length: 16 }).map((_, idx) => (
            <mesh key={idx} position={[0, 0.64 - idx * 0.085, 0.035]} rotation={[0.52, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.16, 0.048, 0.006]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? '#787064' : idx % 3 === 1 ? '#82796c' : '#6d655a'}
                roughness={0.62}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* =================== WALL FRAMES (Education, Eagle Scout, Certs — unobstructed by cabinet) =================== */}
      <group
        position={[1.98, 1.85, -2.385]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('wall-frames');
        }}
      >
        {[-0.6, 0, 0.6].map((fx, i) => (
          <group key={i} position={[fx, i === 1 ? 0.05 : 0, 0]}>
            <RoundedBox args={[0.48, 0.62, 0.03]} radius={0.005} castShadow receiveShadow>
              <meshStandardMaterial map={woodTex} roughness={0.6} />
            </RoundedBox>
            <mesh position={[0, 0, 0.017]}>
              <planeGeometry args={[0.4, 0.54]} />
              <meshStandardMaterial map={frameTextures[i]} roughness={0.85} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[0.42, 0.56]} />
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
        {/* Wall-mounted walnut shelf above cabinet + steel wall L-brackets */}
        <RoundedBox args={[0.28, 0.035, 1.35]} radius={0.006} position={[-0.08, 1.26, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        {[-0.46, 0.46].map((bz, bi) => (
          <group key={bi} position={[-0.17, 1.19, bz]}>
            <RoundedBox args={[0.09, 0.018, 0.025]} radius={0.003} position={[0.04, 0.045, 0]} castShadow>
              <meshStandardMaterial map={steelTex} metalness={0.85} roughness={0.38} />
            </RoundedBox>
            <RoundedBox args={[0.022, 0.12, 0.025]} radius={0.003} position={[-0.03, 0, 0]} castShadow>
              <meshStandardMaterial map={steelTex} metalness={0.85} roughness={0.38} />
            </RoundedBox>
            <mesh position={[0.01, 0, 0]} rotation={[0, 0, -0.78]} castShadow>
              <boxGeometry args={[0.11, 0.014, 0.018]} />
              <meshStandardMaterial map={steelTex} metalness={0.85} roughness={0.38} />
            </mesh>
          </group>
        ))}
        {ROLES.map((nb, i) => (
          <NotebookMesh
            key={nb.id}
            indexNum={i + 1}
            roleId={nb.id}
            orgShort={nb.orgShort}
            roleTitle={nb.title}
            color={nb.spineColor}
            zPos={0.375 - i * 0.15}
            thickness={0.044 + (i % 2) * 0.008}
            selected={activeObject === 'experience-shelf' && activeRoleId === nb.id}
            fontRev={fontRev}
            onSelect={() => selectRole(nb.id)}
          />
        ))}
        {/* Work-only schedule plaque centered cleanly under Experience binders (clear of open Lab Index) */}
        <group position={[-0.2, 1.04, 0.24]} rotation={[0, Math.PI / 2, 0]}>
          <RoundedBox args={[0.38, 0.26, 0.014]} radius={0.003} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} roughness={0.62} />
          </RoundedBox>
          <mesh position={[0, 0, 0.0085]}>
            <planeGeometry args={[0.34, 0.22]} />
            <meshStandardMaterial map={experienceLogTex} roughness={0.88} />
          </mesh>
        </group>
        {/* Set dressing on credenza top (horizontal folio stack + ceramic mug + instrument tray, grounded at y=0.88) */}
        <group position={[0.04, 0.88, 0.25]}>
          <RoundedBox args={[0.24, 0.024, 0.32]} radius={0.004} position={[0, 0.012, -0.35]} castShadow>
            <meshStandardMaterial color="#2c3a55" roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.22, 0.022, 0.28]} radius={0.004} position={[0.01, 0.035, -0.34]} rotation={[0, 0.14, 0]} castShadow>
            <meshStandardMaterial color="#5c2e35" roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.2, 0.018, 0.26]} radius={0.003} position={[0.04, 0.01, 0.44]} rotation={[0, -0.1, 0]} castShadow>
            <meshStandardMaterial color="#22352c" roughness={0.86} />
          </RoundedBox>
          <mesh position={[-0.02, 0.045, 0.28]} castShadow>
            <cylinderGeometry args={[0.04, 0.036, 0.09, 16]} />
            <meshStandardMaterial color="#e8e0cc" roughness={0.45} />
          </mesh>
          <RoundedBox args={[0.18, 0.014, 0.24]} radius={0.003} position={[0.02, 0.007, 0.02]} castShadow>
            <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.35} />
          </RoundedBox>
        </group>
      </group>

        {/* =================== RESEARCH BENCH & MEMO PINBOARD (NW corner cleanly clear of Experience Drawer_2 & Chalkboard) =================== */}
      <group
        position={[-2.38, 0, -2.02]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('research-bench');
        }}
      >
        <pointLight position={[0, 0.72, 0.16]} color="#ffe2ba" intensity={isDay ? 0 : 1.45} distance={2.4} decay={2} />
        {/* Brushed steel legs grounded at y=0..0.78 */}
        {[
          [-0.4, -0.21],
          [0.4, -0.21],
          [-0.4, 0.21],
          [0.4, 0.21],
        ].map(([lx, lz], i) => (
          <mesh key={i} position={[lx, 0.39, lz]} castShadow>
            <boxGeometry args={[0.032, 0.78, 0.032]} />
            <meshStandardMaterial map={steelTex} metalness={0.82} roughness={0.38} />
          </mesh>
        ))}
        {/* Lower steel shelf holding flat lab field notebooks */}
        <RoundedBox args={[0.84, 0.025, 0.44]} radius={0.004} position={[0, 0.24, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={steelTex} metalness={0.78} roughness={0.42} />
        </RoundedBox>
        {[
          { y: 0.268, c: '#2c3a55', rot: 0.04 },
          { y: 0.296, c: '#5c2e35', rot: -0.05 },
          { y: 0.324, c: '#2e4a3a', rot: 0.02 },
          { y: 0.352, c: '#8f7958', rot: -0.03 },
        ].map((nb, idx) => (
          <RoundedBox
            key={idx}
            args={[0.26, 0.026, 0.32]}
            radius={0.004}
            position={[-0.14, nb.y, 0]}
            rotation={[0, nb.rot, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={nb.c} roughness={0.88} />
          </RoundedBox>
        ))}
        {/* Solid walnut bench top y=0.78..0.816 */}
        <RoundedBox args={[0.94, 0.036, 0.54]} radius={0.008} position={[0, 0.798, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        {/* 5 Clickable Lab Artifacts spread cleanly across y=0.816 tabletop */}
        {researchArtifacts.map((art) => {
          const isSelected = activeObject === 'research-bench' && activeLabId === art.labId;
          return (
            <group
              key={art.labId}
              position={art.pos}
              rotation={[0, art.rotY, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                startDwellHover(`research-${art.labId}`, () => setHoveredTooltip({ text: art.tooltip }));
              }}
              onPointerOut={() => {
                clearDwellHover();
              }}
              onClick={(e) => {
                e.stopPropagation();
                selectLab(art.labId);
              }}
            >
              {art.isSheet ? (
                <mesh castShadow receiveShadow>
                  <boxGeometry args={art.size} />
                  <meshStandardMaterial map={art.tex} roughness={0.88} />
                </mesh>
              ) : (
                <>
                  <RoundedBox args={art.size} radius={0.003} castShadow receiveShadow>
                    <meshStandardMaterial color={art.stackColor ?? '#25272d'} roughness={0.84} />
                  </RoundedBox>
                  <mesh position={[0, art.size[1] / 2 + 0.0008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry args={[art.size[0] * 0.94, art.size[2] * 0.94]} />
                    <meshStandardMaterial map={art.tex} roughness={0.86} />
                  </mesh>
                </>
              )}
              {isSelected && (
                <mesh position={[0, art.size[1] / 2 + 0.002, art.size[2] / 2 - 0.008]}>
                  <boxGeometry args={[art.size[0] * 0.86, 0.003, 0.008]} />
                  <meshStandardMaterial color="#d8a24a" emissive="#d8a24a" emissiveIntensity={0.75} />
                </mesh>
              )}
              <mesh position={[0, art.size[1] / 2 + 0.01, 0]}>
                <boxGeometry args={[art.size[0] + 0.03, Math.max(0.03, art.size[1] + 0.02), art.size[2] + 0.03]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>
              <Html position={[0, art.size[1] / 2 + 0.018, 0]} center style={{ pointerEvents: 'none' }}>
                <button
                  type="button"
                  className="scene-focus-target"
                  aria-label={art.tooltip}
                  onFocus={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setHoveredTooltip({ text: art.tooltip, x: r.left, y: r.top });
                  }}
                  onBlur={() => setHoveredTooltip(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectLab(art.labId);
                  }}
                />
              </Html>
            </group>
          );
        })}
      </group>
      {/* Framed Pinned Research Memo Board mounted flush on left wall (worldX=-3.58) + slim steel pointer on ledge */}
      <group
        position={[-3.58, 1.38, -2.02]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('research-bench');
        }}
      >
        <RoundedBox args={[0.03, 0.54, 0.7]} radius={0.005} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </RoundedBox>
        <mesh position={[0.017, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[0.64, 0.48]} />
          <meshStandardMaterial map={researchBoardTex} roughness={0.9} />
        </mesh>
        <RoundedBox args={[0.032, 0.018, 0.68]} radius={0.003} position={[0.024, -0.265, 0]} castShadow>
          <meshStandardMaterial map={woodTex} roughness={0.62} />
        </RoundedBox>
        <mesh position={[0.031, -0.251, 0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.0038, 0.0038, 0.36, 10]} />
          <meshStandardMaterial map={steelTex} metalness={0.86} roughness={0.3} />
        </mesh>
      </group>

      {/* =================== READING CORNER (Bookshelf + solid back panel + 3-tier books + labeled lower slipcases) =================== */}
      <group position={[-3.4, 0, 1.15]}>
        {/* Solid walnut bookcase back panel so side walls never bleed through gaps */}
        <RoundedBox args={[0.022, 1.82, 0.88]} radius={0.004} position={[-0.145, 0.91, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#3c2a1e" roughness={0.78} />
        </RoundedBox>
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
            position={[1.12, 0, 0.98]}
            rotation={[0, 2.45, 0]}
            overrides={[
              { match: 'wood', color: '#4f3828', roughness: 0.65 },
              { match: 'cushin', color: '#2c3a55', roughness: 0.95 },
            ]}
          />
          <NormalizedGLB
            url="./models/Light_Floor1.glb"
            targetHeight={1.6}
            position={[0.45, 0, 1.02]}
            overrides={[
              { match: 'light', color: '#fff3d6', emissive: '#ffc27a', emissiveIntensity: isDay ? 0 : 1.0 },
              { match: 'metal', color: '#9aa0a6', metalness: 0.85, roughness: 0.38 },
              { match: 'grey', color: '#17181a', roughness: 0.4 },
            ]}
          />
        </Suspense>

        {/* Grounded horizontal archival slipcases with catalog labels & brass bookends (zero blank blocks) */}
        <group position={[0.02, 0, 0]}>
          {/* Shelf 3 (y=0.790): horizontal labeled monograph stack + brass paperweight */}
          <RoundedBox args={[0.18, 0.044, 0.25]} radius={0.004} position={[0, 0.812, 0.14]} castShadow receiveShadow>
            <meshStandardMaterial color="#2c3a55" roughness={0.86} />
          </RoundedBox>
          <mesh position={[0.092, 0.812, 0.14]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.21, 0.036]} />
            <meshStandardMaterial map={archiveNotesTex} roughness={0.88} />
          </mesh>
          <RoundedBox args={[0.16, 0.028, 0.21]} radius={0.004} position={[0, 0.848, 0.14]} rotation={[0, 0.06, 0]} castShadow>
            <meshStandardMaterial color="#5c2e35" roughness={0.86} />
          </RoundedBox>
          <mesh position={[0, 0.812, -0.18]} castShadow>
            <cylinderGeometry args={[0.032, 0.036, 0.044, 16]} />
            <meshStandardMaterial color="#b3883b" metalness={0.78} roughness={0.32} />
          </mesh>
          {/* Shelf 4 (y=0.528): labeled archival storage slipcases */}
          <RoundedBox args={[0.19, 0.056, 0.27]} radius={0.005} position={[0, 0.556, -0.14]} castShadow receiveShadow>
            <meshStandardMaterial color="#3a362e" roughness={0.85} />
          </RoundedBox>
          <mesh position={[0.096, 0.556, -0.14]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.23, 0.044]} />
            <meshStandardMaterial map={archiveLogsTex} roughness={0.88} />
          </mesh>
          <RoundedBox args={[0.18, 0.046, 0.24]} radius={0.005} position={[0, 0.607, -0.14]} castShadow>
            <meshStandardMaterial color="#4a3f34" roughness={0.85} />
          </RoundedBox>
          <RoundedBox args={[0.16, 0.032, 0.22]} radius={0.004} position={[0, 0.544, 0.18]} castShadow>
            <meshStandardMaterial color="#4a5560" roughness={0.88} />
          </RoundedBox>
          {/* Shelf 5 (y=0.266): labeled heavy folio cases */}
          <RoundedBox args={[0.19, 0.072, 0.30]} radius={0.006} position={[0, 0.302, 0.12]} castShadow receiveShadow>
            <meshStandardMaterial color="#2a2d33" roughness={0.88} />
          </RoundedBox>
          <mesh position={[0.096, 0.302, 0.12]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.25, 0.054]} />
            <meshStandardMaterial map={archiveFoliosTex} roughness={0.88} />
          </mesh>
          <RoundedBox args={[0.18, 0.068, 0.28]} radius={0.006} position={[0, 0.300, -0.20]} castShadow receiveShadow>
            <meshStandardMaterial color="#3c2f28" roughness={0.88} />
          </RoundedBox>
        </group>

        {/* Books #01 -> #20 clustered organically left-to-right + right-shelf horizontal book stacks & leaning volumes */}
        {bookSpecs.map(({ r, h, t, d, tilt, color }, i) => {
          const row = i < 7 ? 0 : i < 14 ? 1 : 2;
          const col = row === 0 ? i : row === 1 ? i - 7 : i - 14;
          const shelfTopY = row === 0 ? 1.576 : row === 1 ? 1.314 : 1.052;
          const clusterGap = col >= 4 ? -0.04 : 0;
          const sz = (row === 2 ? 0.32 - col * 0.058 : 0.33 - col * 0.055) + clusterGap;
          return (
            <SpineMesh
              key={r.slug}
              indexNum={i + 1}
              slug={r.slug}
              label={r.spineLabel}
              color={color}
              position={[0.02, shelfTopY + h / 2, sz]}
              dims={[d, h, t]}
              tilt={col === 6 ? 0.14 : tilt * 0.42}
              selected={activeObject === 'reading-shelf' && activeReflectionSlug === r.slug}
              fontRev={fontRev}
              onSelect={() => selectReflection(r.slug)}
            />
          );
        })}
        {/* Horizontal stacks filling right halves of Shelves 0 & 1 cleanly */}
        <RoundedBox args={[0.15, 0.026, 0.2]} radius={0.004} position={[0.02, 1.589, -0.24]} rotation={[0, 0.05, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#3c4654" roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[0.14, 0.024, 0.18]} radius={0.004} position={[0.02, 1.614, -0.24]} rotation={[0, -0.08, 0]} castShadow>
          <meshStandardMaterial color="#5c2e35" roughness={0.88} />
        </RoundedBox>
        <RoundedBox args={[0.15, 0.028, 0.21]} radius={0.004} position={[0.02, 1.328, -0.25]} rotation={[0, -0.04, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#2e4a3a" roughness={0.88} />
        </RoundedBox>
        {[
          { y: 1.576, z: -0.09 },
          { y: 1.314, z: -0.09 },
          { y: 1.052, z: -0.05 },
        ].map((be, bi) => (
          <RoundedBox
            key={bi}
            args={[0.13, 0.14, 0.014]}
            radius={0.002}
            position={[0.02, be.y + 0.07, be.z]}
            castShadow
          >
            <meshStandardMaterial map={steelTex} metalness={0.85} roughness={0.35} />
          </RoundedBox>
        ))}
      </group>

      {/* =================== PERSONAL WALL ZONE (Carr #4 & Shai #2 Jerseys, 2 Taped Posters, J. Cole Vinyls) =================== */}
      <group>
        {/* 3.3–3.4 Pinned typographic studio posters with translucent masking-tape corners and natural rotations */}
        {[
          {
            id: 'poster-rocky',
            tooltip: 'A$AP Rocky — Custom print · Personal wall',
            tex: rockyPosterTex,
            pos: [-3.588, 1.96, -0.74] as [number, number, number],
            rotX: 0.03,
            size: [0.35, 0.46] as [number, number],
          },
          {
            id: 'poster-drake',
            tooltip: 'Drake — Custom print · Personal wall',
            tex: drakePosterTex,
            pos: [-3.588, 1.94, 0.44] as [number, number, number],
            rotX: -0.024,
            size: [0.37, 0.49] as [number, number],
          },
        ].map((p) => {
          return (
            <group key={p.id} position={p.pos} rotation={[p.rotX, Math.PI / 2, 0]}>
              {/* Off-white archival print sheet casting subtle wall shadow */}
              <mesh position={[0, 0, 0.004]} castShadow receiveShadow>
                <boxGeometry args={[p.size[0], p.size[1], 0.002]} />
                <meshStandardMaterial map={p.tex} roughness={0.9} metalness={0} />
              </mesh>
              {/* Tactile masking-tape tabs on top corners */}
              {[-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * (p.size[0] / 2 - 0.026), p.size[1] / 2 - 0.005, 0.008]}
                  rotation={[0, 0, side * 0.44]}
                  castShadow
                >
                  <planeGeometry args={[0.056, 0.02]} />
                  <meshStandardMaterial color="#e6dab8" transparent opacity={0.92} roughness={0.82} />
                </mesh>
              ))}
              {/* Single front raycast shield prevents tape-to-poster flicker and fires cursor tooltip at 150ms */}
              <mesh
                position={[0, 0, 0.012]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  startDwellHover(`personal-${p.id}`, () => setHoveredTooltip({ text: p.tooltip }));
                }}
                onPointerOut={() => {
                  clearDwellHover();
                }}
              >
                <planeGeometry args={[p.size[0] + 0.04, p.size[1] + 0.04]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>
              <Html position={[0, 0, 0.02]} center style={{ pointerEvents: 'none' }}>
                <button
                  type="button"
                  className="scene-focus-target"
                  aria-label={p.tooltip}
                  onFocus={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    setHoveredTooltip({ text: p.tooltip, x: r.left, y: r.top });
                  }}
                  onBlur={() => setHoveredTooltip(null)}
                />
              </Html>
            </group>
          );
        })}

        {/* 3.2 Shai Gilgeous-Alexander #2 OKC Thunder Sleeveless NBA Jersey on Wooden Hanger + Brass Peg */}
        <group position={[-3.555, 1.92, -1.16]} rotation={[0, Math.PI / 2, 0]}>
          <mesh position={[0, 0.36, -0.016]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.008, 0.011, 0.048, 12]} />
            <meshStandardMaterial color="#b3883b" metalness={0.82} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.328, 0.008]} rotation={[0, 0, -Math.PI * 0.1]} castShadow>
            <torusGeometry args={[0.02, 0.0035, 10, 20, Math.PI * 1.4]} />
            <meshStandardMaterial color="#a6acb3" metalness={0.88} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.3, 0.012]} castShadow>
            <cylinderGeometry args={[0.0032, 0.0032, 0.026, 8]} />
            <meshStandardMaterial color="#a6acb3" metalness={0.88} roughness={0.28} />
          </mesh>
          <RoundedBox args={[0.16, 0.016, 0.014]} radius={0.004} position={[-0.072, 0.28, 0.014]} rotation={[0, 0, 0.2]} castShadow>
            <meshStandardMaterial map={woodTex} roughness={0.62} />
          </RoundedBox>
          <RoundedBox args={[0.16, 0.016, 0.014]} radius={0.004} position={[0.072, 0.28, 0.014]} rotation={[0, 0, -0.2]} castShadow>
            <meshStandardMaterial map={woodTex} roughness={0.62} />
          </RoundedBox>
          <mesh geometry={basketballJerseyGeo} position={[0, 0, 0.006]} castShadow receiveShadow>
            <meshStandardMaterial map={shaiJerseyTex} roughness={0.82} metalness={0.05} />
          </mesh>
          <mesh
            position={[0, 0.02, 0.036]}
            onPointerOver={(e) => {
              e.stopPropagation();
              startDwellHover('personal-jersey-shai', () =>
                setHoveredTooltip({ text: 'Shai Gilgeous-Alexander — OKC #2 Jersey · Outside lab hours' })
              );
            }}
            onPointerOut={() => {
              clearDwellHover();
            }}
          >
            <planeGeometry args={[0.42, 0.72]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          <Html position={[0, 0, 0.04]} center style={{ pointerEvents: 'none' }}>
            <button
              type="button"
              className="scene-focus-target"
              aria-label="Shai Gilgeous-Alexander — OKC #2 Jersey · Outside lab hours"
              onFocus={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setHoveredTooltip({
                  text: 'Shai Gilgeous-Alexander — OKC #2 Jersey · Outside lab hours',
                  x: r.left,
                  y: r.top,
                });
              }}
              onBlur={() => setHoveredTooltip(null)}
            />
          </Html>
        </group>

        {/* 3.1 Derek Carr #4 Raiders Black/Silver Jersey standing proud off wall on Wooden Hanger + Steel Hook */}
        <group position={[-3.555, 1.92, -0.1]} rotation={[0, Math.PI / 2, 0]}>
          {/* Brass wall peg anchored through to plaster + brushed-steel hook arch */}
          <mesh position={[0, 0.36, -0.016]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.008, 0.011, 0.048, 12]} />
            <meshStandardMaterial color="#b3883b" metalness={0.82} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.328, 0.008]} rotation={[0, 0, -Math.PI * 0.1]} castShadow>
            <torusGeometry args={[0.02, 0.0035, 10, 20, Math.PI * 1.4]} />
            <meshStandardMaterial color="#a6acb3" metalness={0.88} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.3, 0.012]} castShadow>
            <cylinderGeometry args={[0.0032, 0.0032, 0.026, 8]} />
            <meshStandardMaterial color="#a6acb3" metalness={0.88} roughness={0.28} />
          </mesh>
          {/* Walnut wooden hanger arms protruding neatly at jersey collar */}
          <RoundedBox args={[0.21, 0.018, 0.014]} radius={0.004} position={[-0.088, 0.278, 0.014]} rotation={[0, 0, 0.22]} castShadow>
            <meshStandardMaterial map={woodTex} roughness={0.62} />
          </RoundedBox>
          <RoundedBox args={[0.21, 0.018, 0.014]} radius={0.004} position={[0.088, 0.278, 0.014]} rotation={[0, 0, -0.22]} castShadow>
            <meshStandardMaterial map={woodTex} roughness={0.62} />
          </RoundedBox>
          {/* Sculpted jersey silhouette with outward bottom-hem shadow gap & CARR 4 typography */}
          <mesh geometry={jerseyGeo} position={[0, 0, 0.006]} castShadow receiveShadow>
            <meshStandardMaterial map={jerseyTex} roughness={0.84} metalness={0.05} />
          </mesh>
          <mesh
            position={[0, 0.02, 0.036]}
              onPointerOver={(e) => {
              e.stopPropagation();
              startDwellHover('personal-jersey-carr', () => setHoveredTooltip({ text: 'Derek Carr — Raiders #4 · Outside lab hours' }));
            }}
            onPointerOut={() => {
              clearDwellHover();
            }}
          >
            <planeGeometry args={[0.58, 0.72]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          <Html position={[0, 0, 0.04]} center style={{ pointerEvents: 'none' }}>
            <button
              type="button"
              className="scene-focus-target"
              aria-label="Derek Carr — Raiders #4 · Outside lab hours"
              onFocus={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setHoveredTooltip({ text: 'Derek Carr — Raiders #4 · Outside lab hours', x: r.left, y: r.top });
              }}
              onBlur={() => setHoveredTooltip(null)}
            />
          </Html>
        </group>

        {/* 3.5 J. Cole Vinyl Wall Shelf (4 typographic sleeves + partially protruding grooved disc) */}
        <group position={[-3.53, 1.2, 0.26]}>
          {/* Walnut shelf ledge + brass retaining lip + steel mounting brackets */}
          <RoundedBox args={[0.13, 0.024, 0.6]} radius={0.004} position={[0, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} roughness={0.65} />
          </RoundedBox>
          <mesh position={[0.056, 0.026, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.003, 0.003, 0.59, 8]} />
            <meshStandardMaterial color="#b3883b" metalness={0.82} roughness={0.32} />
          </mesh>
          {[-0.2, 0.2].map((bz, bi) => (
            <RoundedBox key={bi} args={[0.09, 0.04, 0.018]} radius={0.002} position={[-0.02, -0.032, bz]} castShadow>
              <meshStandardMaterial map={steelTex} metalness={0.85} roughness={0.36} />
            </RoundedBox>
          ))}

          {/* 4 leaning matte typographic vinyl sleeves angled back flush against left wall + protruding grooved disc */}
          <group position={[-0.015, 0.012, 0]} rotation={[0, Math.PI / 2, 0]}>
            {jColeSleeves.map((sl, si) => (
              <group
                key={sl.title}
                position={[-0.14 + si * 0.095, 0.155, 0.002 + si * 0.012]}
                rotation={[-0.15, (si - 1.5) * 0.025, 0]}
              >
                <RoundedBox args={[0.31, 0.31, 0.006]} radius={0.002} castShadow receiveShadow>
                  <meshStandardMaterial color={sl.isFront ? '#ebe2cf' : '#262420'} roughness={0.9} />
                </RoundedBox>
                <mesh position={[0, 0, 0.0036]}>
                  <planeGeometry args={[0.306, 0.306]} />
                  <meshStandardMaterial map={sl.tex} roughness={0.88} />
                </mesh>
              </group>
            ))}

            {/* Partially pulled 12" vinyl LP disc emerging cleanly up-right from front 2014 Forest Hills Drive sleeve */}
            <group position={[0.21, 0.21, 0.032]} rotation={[-0.15, 0.03, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.144, 0.144, 0.0022, 48]} />
                <meshPhysicalMaterial
                  map={vinylDiscTex}
                  color="#141519"
                  roughness={0.22}
                  metalness={0.36}
                  clearcoat={0.65}
                  clearcoatRoughness={0.24}
                />
              </mesh>
              <mesh position={[0, 0, 0.0014]}>
                <circleGeometry args={[0.052, 32]} />
                <meshStandardMaterial map={vinylLabelTex} roughness={0.8} />
              </mesh>
            </group>
          </group>

          {/* Unified raycast volume over sleeves & protruding disc */}
          <mesh
            position={[0.04, 0.18, 0.02]}
            onPointerOver={(e) => {
              e.stopPropagation();
              startDwellHover('personal-vinyl-jcole', () => setHoveredTooltip({ text: 'J. Cole — 4 LP records · Outside lab hours' }));
            }}
            onPointerOut={() => {
              clearDwellHover();
            }}
          >
            <boxGeometry args={[0.18, 0.44, 0.68]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          <Html position={[0.04, 0.16, 0]} center style={{ pointerEvents: 'none' }}>
            <button
              type="button"
              className="scene-focus-target"
              aria-label="J. Cole — 4 LP records · Outside lab hours"
              onFocus={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setHoveredTooltip({ text: 'J. Cole — 4 LP records · Outside lab hours', x: r.left, y: r.top });
              }}
              onBlur={() => setHoveredTooltip(null)}
            />
          </Html>
        </group>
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

      {/* =================== CS BENCH rotated South toward Back Plaster Wall (zero void on CS / Stool) =================== */}
      <group position={[1.78, 0, -1.58]} rotation={[0, 1.42, 0]}>
        {/* Standing walnut bench top (1.5 x 0.75 m, top at 0.90m) */}
        <RoundedBox args={[0.75, 0.04, 1.5]} radius={0.01} position={[0, 0.88, 0]} castShadow receiveShadow>
          <meshStandardMaterial map={woodTex} roughness={0.65} />
        </RoundedBox>
        {/* Drawer pedestal grounded flush y=0..0.86m (0.45m wide, 3 drawers with steel pulls) */}
        <RoundedBox args={[0.65, 0.86, 0.45]} radius={0.008} position={[0, 0.43, -0.48]} castShadow receiveShadow>
          <meshStandardMaterial color="#3c3128" roughness={0.7} />
        </RoundedBox>
        {[0.68, 0.45, 0.22].map((dy, i) => (
          <group key={i} position={[-0.33, dy, -0.48]}>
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

        {/* Precision Retro Bakelite CRT Terminal: symmetric bezel around centered screen (P2) */}
        <group
          position={[0.1, 0.9, 0.05]}
          rotation={[0, 0.42, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-terminal');
          }}
        >
          {/* Weighted swivel base grounded at y=0.90 + solid neck collar into CRT cowl */}
          <RoundedBox args={[0.18, 0.022, 0.22]} radius={0.005} position={[0.02, 0.011, 0]} castShadow>
            <meshStandardMaterial color="#1a1c20" roughness={0.42} metalness={0.2} />
          </RoundedBox>
          <mesh position={[0.03, 0.062, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.048, 0.09, 16]} />
            <meshStandardMaterial color="#9aa0a6" metalness={0.8} roughness={0.35} />
          </mesh>
          {/* Rear CRT cowl + dark Bakelite bezel surround flush on neck */}
          <RoundedBox args={[0.24, 0.28, 0.36]} radius={0.014} position={[0.1, 0.21, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#21242b" roughness={0.48} metalness={0.14} />
          </RoundedBox>
          <RoundedBox args={[0.042, 0.33, 0.42]} radius={0.01} position={[-0.022, 0.22, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#14161a" roughness={0.38} metalness={0.12} />
          </RoundedBox>
          <mesh position={[-0.045, 0.078, 0.165]}>
            <boxGeometry args={[0.006, 0.008, 0.012]} />
            <meshStandardMaterial color="#d8a24a" emissive="#d8a24a" emissiveIntensity={0.9} />
          </mesh>
          <TerminalScreen position={[-0.045, 0.22, 0]} rotation={[0, -Math.PI / 2, 0]} size={[0.355, 0.265]} />
        </group>

        {/* Full-Size 0.39x0.15m Sculpted Mechanical Keyboard (high-res keycap legends, Esc at upper-left facing CRT + amber Esc key) */}
        <group
          position={[-0.18, 0.9, 0.05]}
          rotation={[0, 0.08, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-terminal');
          }}
        >
          <RoundedBox args={[0.148, 0.018, 0.39]} radius={0.004} position={[0, 0.009, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#17181c" roughness={0.4} metalness={0.18} />
          </RoundedBox>
          <group position={[0, 0.019, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[0.368, 0.132]} />
              <meshStandardMaterial map={desktopKbdTex} roughness={0.55} />
            </mesh>
          </group>
          {/* Tactile Esc keycap + thin coiled USB cable routed toward CRT */}
          <RoundedBox args={[0.02, 0.006, 0.022]} radius={0.002} position={[0.049, 0.021, -0.163]} castShadow>
            <meshStandardMaterial color="#d8a24a" roughness={0.45} />
          </RoundedBox>
          <mesh position={[0.125, 0.006, -0.09]} rotation={[0, 0.25, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.003, 0.003, 0.12, 8]} />
            <meshStandardMaterial color="#18191d" roughness={0.75} />
          </mesh>
        </group>

        {/* Sculpted anodized charcoal ergonomic mouse (replaces plain white GLB blob) + Desk Lamp + Trashcan + Stool */}
        <group position={[-0.18, 0.9, 0.34]}>
          {/* Lower grip skirt */}
          <RoundedBox args={[0.104, 0.012, 0.064]} radius={0.004} position={[0, 0.006, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#181a1f" roughness={0.58} metalness={0.22} />
          </RoundedBox>
          {/* Curved upper palm arch */}
          <RoundedBox args={[0.098, 0.016, 0.058]} radius={0.007} position={[-0.002, 0.016, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#2b2f38" roughness={0.42} metalness={0.26} />
          </RoundedBox>
          {/* Left/Right click split paddles separated by dark center seam */}
          <RoundedBox args={[0.044, 0.006, 0.025]} radius={0.002} position={[0.024, 0.024, -0.015]} castShadow>
            <meshStandardMaterial color="#363b46" roughness={0.38} metalness={0.2} />
          </RoundedBox>
          <RoundedBox args={[0.044, 0.006, 0.025]} radius={0.002} position={[0.024, 0.024, 0.015]} castShadow>
            <meshStandardMaterial color="#363b46" roughness={0.38} metalness={0.2} />
          </RoundedBox>
          {/* Machined steel scroll wheel */}
          <mesh position={[0.028, 0.025, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.0055, 0.0055, 0.006, 14]} />
            <meshStandardMaterial color="#a6acb4" metalness={0.85} roughness={0.3} />
          </mesh>
          {/* Braided USB cord routed neatly to rear desk edge */}
          <mesh position={[0.1, 0.003, -0.01]} rotation={[0, -0.12, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.0022, 0.0022, 0.16, 8]} />
            <meshStandardMaterial color="#18191d" roughness={0.75} />
          </mesh>
        </group>
        <Suspense fallback={null}>
          <NormalizedGLB
            url="./models/Light_Desk.glb"
            targetHeight={0.44}
            position={[0.04, 0.9, 0.62]}
            rotation={[0, -2.55, 0]}
            overrides={[
              { match: 'white', color: isDay ? '#d8d2c6' : '#fff3d6', emissive: isDay ? '#000000' : '#ffb454', emissiveIntensity: isDay ? 0 : 1.0 },
              { match: 'light', color: isDay ? '#d8d2c6' : '#fff3d6', emissive: isDay ? '#000000' : '#ffb454', emissiveIntensity: isDay ? 0 : 1.0 },
              { match: 'metal', color: '#9aa0a6', metalness: 0.85, roughness: 0.35 },
              { match: 'black', color: '#e8e0cc', roughness: 0.45 },
            ]}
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

        {/* N12: Visible high-contrast Lab Stool with brushed steel footring, seat rim, hitbox & tooltip */}
        <group
          position={[-0.78, 0, 0.08]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredTooltip({ text: 'SIT AT TERMINAL' });
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredTooltip(null);
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('cs-stool');
          }}
        >
          <Suspense fallback={null}>
            <NormalizedGLB
              url="./models/Stool.glb"
              targetHeight={0.65}
              overrides={[
                { match: 'wood', color: '#8a664c', roughness: 0.56 },
                { match: 'cushin', color: '#475e80', roughness: 0.85 },
              ]}
            />
          </Suspense>
          <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.16, 0.011, 10, 24]} />
            <meshStandardMaterial color="#b4bac2" metalness={0.88} roughness={0.3} />
          </mesh>
          {/* Subtle seat edge piping so stool reads distinctly in Night shift (B12) */}
          <mesh position={[0, 0.628, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.165, 0.006, 8, 24]} />
            <meshStandardMaterial color="#d4c7af" roughness={0.5} />
          </mesh>
          {/* Generous invisible hit cylinder so clicking any part of stool enters seated mode reliably */}
          <mesh position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.68, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
      </group>

      {/* =================== MACHINE RACK (4 Clickable Category Plates matching 32/32 Skills, aimed SW for full back-wall backing) =================== */}
      <group
        position={[3.02, 0.82, -1.86]}
        rotation={[0, 1.62, 0]}
        onClick={(e) => {
          e.stopPropagation();
          selectObject('cs-rack');
        }}
      >
        <RoundedBox args={[0.62, 1.64, 0.54]} radius={0.012} castShadow receiveShadow>
          <meshStandardMaterial color="#313640" metalness={0.55} roughness={0.48} />
        </RoundedBox>
        <RoundedBox args={[0.65, 0.04, 0.56]} radius={0.006} position={[0, 0.82, 0]} castShadow>
          <meshStandardMaterial map={steelTex} color="#8b929c" metalness={0.78} roughness={0.38} />
        </RoundedBox>
        <RoundedBox args={[0.04, 1.62, 0.56]} radius={0.005} position={[-0.3, 0, 0]} castShadow>
          <meshStandardMaterial map={steelTex} color="#767d87" metalness={0.75} roughness={0.4} />
        </RoundedBox>
        {SKILLS.groups.map((grp, gi) => {
          const py = 0.52 - gi * 0.34;
          const isGroupSelected = activeObject === 'cs-rack' && activeSkillGroupId === grp.id;
          return (
            <group
              key={grp.id}
              position={[-0.322, py, 0]}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredTooltip({ text: grp.rackLabel });
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                setHoveredTooltip(null);
                document.body.style.cursor = 'auto';
              }}
              onClick={(e) => {
                e.stopPropagation();
                selectSkillGroup(grp.id);
              }}
            >
              <mesh rotation={[0, -Math.PI / 2, 0]}>
                <planeGeometry args={[0.48, 0.24]} />
                <meshStandardMaterial map={rackPlateTextures[gi]} roughness={0.45} metalness={0.4} />
              </mesh>
              <RoundedBox args={[0.018, 0.012, 0.11]} radius={0.002} position={[0.002, 0.078, 0.07]} castShadow>
                <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.32} />
              </RoundedBox>
              <mesh position={[-0.002, 0, 0.2]}>
                <boxGeometry args={[0.004, 0.012, 0.022]} />
                <meshStandardMaterial
                  ref={(el) => {
                    rackLedsRef.current[gi] = el;
                  }}
                  color={isGroupSelected ? '#d8d2c4' : '#6f6a60'}
                  emissive={isGroupSelected ? '#d8d2c4' : '#6f6a60'}
                  emissiveIntensity={isGroupSelected ? 0.95 : 0.25}
                />
              </mesh>
            </group>
          );
        })}
        {[-0.45, 0.05, 0.48].map((vy, li) => (
          <RoundedBox key={li} args={[0.38, 0.035, 0.012]} radius={0.002} position={[0.04, vy, 0.272]}>
            <meshStandardMaterial color="#7d848e" metalness={0.78} roughness={0.38} />
          </RoundedBox>
        ))}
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
        {/* Tilted walnut drafting top dressed with twin regression plots, brass paperweights, set-square, and drafting instruments */}
        <group position={[0, 0.95, 0]} rotation={[0, 0, 0.24]}>
          <RoundedBox args={[0.85, 0.04, 1.2]} radius={0.01} castShadow receiveShadow>
            <meshStandardMaterial map={woodTex} roughness={0.65} />
          </RoundedBox>
          {/* Primary EFA statistical plot sheet */}
          <mesh position={[0.04, 0.021, -0.18]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]} receiveShadow>
            <planeGeometry args={[0.56, 0.56]} />
            <meshStandardMaterial map={statsTex} roughness={0.9} />
          </mesh>
          {/* Secondary reference distribution plot sheet angled right */}
          <mesh position={[0.08, 0.022, 0.3]} rotation={[-Math.PI / 2, 0, -Math.PI / 2 + 0.09]} receiveShadow>
            <planeGeometry args={[0.36, 0.42]} />
            <meshStandardMaterial map={plotterTex} roughness={0.9} />
          </mesh>
          {/* Brass paperweights holding chart corners flush */}
          <mesh position={[-0.18, 0.027, -0.4]} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.012, 16]} />
            <meshStandardMaterial color="#b3883b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0.26, 0.027, 0.44]} castShadow>
            <cylinderGeometry args={[0.016, 0.016, 0.012, 16]} />
            <meshStandardMaterial color="#b3883b" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Parallel rule bar cleanly resting on board + brushed-steel drafting triangle */}
          <RoundedBox args={[0.036, 0.018, 1.18]} radius={0.003} position={[-0.3, 0.029, 0]} castShadow>
            <meshStandardMaterial color="#9aa0a6" metalness={0.85} roughness={0.35} />
          </RoundedBox>
          <RoundedBox args={[0.18, 0.008, 0.018]} radius={0.002} position={[-0.16, 0.025, 0.14]} rotation={[0, 0.78, 0]} castShadow>
            <meshStandardMaterial color="#c4c8ce" metalness={0.82} roughness={0.32} />
          </RoundedBox>
          {/* Walnut pencil trough + 3 drafting pencils & scale rule */}
          <RoundedBox args={[0.06, 0.016, 0.24]} radius={0.003} position={[0.34, 0.028, -0.26]} castShadow>
            <meshStandardMaterial color="#3c2b20" roughness={0.72} />
          </RoundedBox>
          {[-0.31, -0.26, -0.21].map((pz, pi) => (
            <mesh key={pi} position={[0.34, 0.038, pz]} rotation={[0, 0.06 * (pi - 1), Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.0035, 0.0035, 0.16, 8]} />
              <meshStandardMaterial color={pi === 1 ? '#d8a24a' : '#26282e'} roughness={0.5} />
            </mesh>
          ))}
          {/* Grounded Stats placard with wood kickstand */}
          <group position={[-0.25, 0.066, 0.42]} rotation={[0, -Math.PI / 2, 0]}>
            <RoundedBox args={[0.24, 0.11, 0.01]} radius={0.003} rotation={[-0.45, 0, 0]} castShadow>
              <meshStandardMaterial color="#f2ecdc" roughness={0.9} />
            </RoundedBox>
            <mesh position={[0, 0.004, 0.007]} rotation={[-0.45, 0, 0]}>
              <planeGeometry args={[0.22, 0.092]} />
              <meshStandardMaterial map={statsPlacardTex} roughness={0.9} />
            </mesh>
          </group>
          <RoundedBox args={[0.022, 0.016, 0.16]} radius={0.002} position={[-0.23, 0.028, 0.42]} castShadow>
            <meshStandardMaterial color="#3c3128" roughness={0.7} />
          </RoundedBox>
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
              <meshStandardMaterial color="#d8a24a" emissive="#d8a24a" emissiveIntensity={0.85} />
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

        {/* N9: Contact card placard grounded flush with kickstand onto y=1.050 desk top */}
        <group
          position={[0.02, 1.094, 0.06]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredTooltip({ text: 'Contact' });
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHoveredTooltip(null);
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('front-desk');
          }}
        >
          <RoundedBox args={[0.24, 0.11, 0.01]} radius={0.003} rotation={[-0.42, 0, 0]} castShadow>
            <meshStandardMaterial color="#f2ecdc" roughness={0.9} />
          </RoundedBox>
          <mesh position={[0, 0.004, 0.007]} rotation={[-0.42, 0, 0]}>
            <planeGeometry args={[0.22, 0.092]} />
            <meshStandardMaterial map={contactCardTex} roughness={0.9} />
          </mesh>
          <RoundedBox args={[0.18, 0.018, 0.026]} radius={0.002} position={[0, -0.036, -0.018]} castShadow>
            <meshStandardMaterial color="#3c3128" roughness={0.7} />
          </RoundedBox>
        </group>

        {/* Section 1: Diegetic Open Laptop on Front Desk showing live single-source Resume PDF */}
        <group
          position={[-0.38, 1.05, 0.02]}
          rotation={[0, 0.56, 0]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('resume-clipboard');
          }}
        >
          {/* Enlarged (>= 48x48px screen footprint) single-mesh hit proxy; inner visual meshes skip raycast so seams never drop hover */}
          <mesh
            position={[0, 0.15, -0.02]}
            onPointerOver={(e) => {
              e.stopPropagation();
              clearDwellHover();
              setLaptopHovered(true);
              setHoveredTooltip({ text: 'Resume — PDF' });
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              clearDwellHover();
              setLaptopHovered(false);
              setHoveredTooltip(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <boxGeometry args={[0.56, 0.42, 0.44]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
          {/* Anodized aluminum base chassis resting flush on y=1.050 */}
          <RoundedBox args={[0.36, 0.014, 0.245]} radius={0.004} position={[0, 0.007, 0]} castShadow receiveShadow raycast={() => null}>
            <meshStandardMaterial color="#2b2f37" metalness={0.74} roughness={0.36} />
          </RoundedBox>
          <mesh position={[0, 0.0145, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
            <planeGeometry args={[0.344, 0.228]} />
            <meshStandardMaterial map={laptopDeckTex} roughness={0.52} metalness={0.25} />
          </mesh>
          {/* Aluminum hinge barrel along rear edge */}
          <mesh position={[0, 0.015, -0.118]} rotation={[0, 0, Math.PI / 2]} castShadow raycast={() => null}>
            <cylinderGeometry args={[0.006, 0.006, 0.24, 14]} />
            <meshStandardMaterial color="#181a1f" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Hinged Display Lid angled ~105 deg */}
          <group position={[0, 0.016, -0.118]} rotation={[-0.26, 0, 0]}>
            <RoundedBox args={[0.36, 0.255, 0.008]} radius={0.003} position={[0, 0.128, -0.004]} castShadow receiveShadow raycast={() => null}>
              <meshStandardMaterial color="#2b2f37" metalness={0.74} roughness={0.36} />
            </RoundedBox>
            <RoundedBox args={[0.348, 0.243, 0.002]} radius={0.002} position={[0, 0.128, 0.001]} raycast={() => null}>
              <meshStandardMaterial color="#111215" roughness={0.45} />
            </RoundedBox>
            <mesh position={[0, 0.244, 0.0025]} raycast={() => null}>
              <circleGeometry args={[0.0022, 10]} />
              <meshStandardMaterial color="#1d2228" metalness={0.5} roughness={0.2} />
            </mesh>
            {/* Live Page-1 PDF Texture with restrained Night emissive & subtle hover/focus brightness lift */}
            <mesh position={[0, 0.128, 0.0026]} raycast={() => null}>
              <planeGeometry args={[0.336, 0.232]} />
              <meshStandardMaterial
                map={laptopPdfTex ?? resumeFallbackTex}
                roughness={0.32}
                metalness={0.04}
                emissive="#f4efe4"
                emissiveMap={laptopPdfTex ?? resumeFallbackTex}
                emissiveIntensity={
                  laptopHovered || laptopFocused ? (isDay ? 0.34 : 0.65) : isDay ? 0.12 : 0.36
                }
              />
            </mesh>
          </group>
          <Html position={[0, 0.16, -0.06]} center style={{ pointerEvents: 'none' }}>
            <button
              type="button"
              className="scene-focus-target"
              aria-label="Open resume"
              onFocus={(e) => {
                setLaptopFocused(true);
                const r = e.currentTarget.getBoundingClientRect();
                setHoveredTooltip({ text: 'Resume — PDF', x: r.left, y: r.top });
              }}
              onBlur={() => {
                setLaptopFocused(false);
                setHoveredTooltip(null);
              }}
              onClick={(e) => {
                e.stopPropagation();
                selectObject('resume-clipboard');
              }}
            />
          </Html>
        </group>

        {/* N9 + B9: Connectome hemispheres resting on brass cup + spinal stem flush to desk y=1.050 */}
        <group
          position={[0.48, 1.14, -0.05]}
          onClick={(e) => {
            e.stopPropagation();
            selectObject('connectome-easter-egg');
          }}
        >
          <mesh position={[-0.033, 0.044, 0]} scale={[0.9, 1.0, 1.18]} castShadow>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial color="#e8e0cc" roughness={0.65} />
          </mesh>
          <mesh position={[0.033, 0.044, 0]} scale={[0.9, 1.0, 1.18]} castShadow>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial color="#e8e0cc" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.012, 0]} castShadow>
            <cylinderGeometry args={[0.036, 0.014, 0.022, 16]} />
            <meshStandardMaterial color="#b3883b" metalness={0.78} roughness={0.32} />
          </mesh>
          <mesh geometry={spineTubeGeo} castShadow>
            <meshStandardMaterial color="#b3883b" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.08, 0]} castShadow>
            <cylinderGeometry args={[0.034, 0.05, 0.02, 16]} />
            <meshStandardMaterial color="#17181a" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* =================== STANDING VIEWPOINT FLOOR RINGS (subtle architectural brass/stone inlay) =================== */}
      {!seated && !panelOpen && (
        <group>
          {VIEWPOINTS.map((vp) => {
            if (activeViewpoint === vp.id) return null;
            const facingYaw = Math.atan2(
              vp.facingTarget[0] - vp.eye[0],
              vp.facingTarget[2] - vp.eye[2]
            );
            const isHovered = hoveredVp === vp.id;
            return (
              <group key={vp.id} position={vp.floorSpot} rotation={[0, facingYaw, 0]}>
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
                  <ringGeometry args={[0.165, 0.192, 36]} />
                  <meshStandardMaterial
                    color={isHovered ? '#d8a24a' : '#d8d2c4'}
                    roughness={0.48}
                    metalness={0.45}
                    transparent
                    opacity={isHovered ? 0.92 : 0.44}
                  />
                </mesh>
                {[-0.044, 0.044].map((fx, fi) => (
                  <mesh
                    key={fi}
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[fx, 0.0025, fi === 0 ? 0.008 : -0.008]}
                    scale={[0.62, 1.5, 1]}
                  >
                    <circleGeometry args={[0.036, 18]} />
                    <meshStandardMaterial
                      color={isHovered ? '#d8a24a' : '#c9c6c0'}
                      roughness={0.62}
                      transparent
                      opacity={isHovered ? 0.72 : 0.34}
                    />
                  </mesh>
                ))}
                <mesh
                  position={[0, 0.02, 0]}
                  onPointerOver={(e) => {
                    e.stopPropagation();
                    setHoveredVp(vp.id);
                    setHoveredTooltip({ text: `Viewpoint — ${vp.label}` });
                    document.body.style.cursor = 'pointer';
                  }}
                  onPointerOut={() => {
                    setHoveredVp((cur) => (cur === vp.id ? null : cur));
                    setHoveredTooltip(null);
                    document.body.style.cursor = 'auto';
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setHoveredTooltip(null);
                    enterViewpoint(vp.id);
                  }}
                >
                  <cylinderGeometry args={[0.24, 0.24, 0.05, 24]} />
                  <meshBasicMaterial transparent opacity={0} depthWrite={false} />
                </mesh>
                <Html position={[0, 0.03, 0]} center style={{ pointerEvents: 'none' }}>
                  <button
                    type="button"
                    className="scene-focus-target"
                    aria-label={`Stand at ${vp.label} viewpoint`}
                    onFocus={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      setHoveredTooltip({ text: `Viewpoint — ${vp.label}`, x: r.left, y: r.top });
                    }}
                    onBlur={() => setHoveredTooltip(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      enterViewpoint(vp.id);
                    }}
                  />
                </Html>
              </group>
            );
          })}
        </group>
      )}

    </>
  );
}
