import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useLabStore } from '../store/useLabStore';
import { CAMERA_PRESETS, OBJECT_MAP } from '../content/site';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Fit whole 7.2x4.8m room in view even on portrait viewports (390x844)
function getAspectAdaptedPos(
  basePos: [number, number, number],
  target: [number, number, number],
  aspect: number,
  isOverview: boolean
): THREE.Vector3 {
  const vPos = new THREE.Vector3(...basePos);
  const vTarget = new THREE.Vector3(...target);
  if (aspect >= 1.15) return vPos;

  const dir = vPos.clone().sub(vTarget);
  const factor = isOverview
    ? THREE.MathUtils.clamp(1.25 / Math.max(aspect, 0.44), 1.1, 2.45)
    : THREE.MathUtils.clamp(1.02 / Math.max(aspect, 0.45), 1.0, 1.5);
  return vTarget.clone().add(dir.multiplyScalar(factor));
}

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, size } = useThree();

  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const seated = useLabStore((s) => s.seated);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const zoomDelta = useLabStore((s) => s.zoomDelta);
  const resetCounter = useLabStore((s) => s.resetCounter);
  const flyNonce = useLabStore((s) => s.flyNonce);

  const isOverview = cameraPreset === 'lab' && !activeObject && !seated;
  const aspect = size.width / Math.max(1, size.height);

  const animRef = useRef<{
    active: boolean;
    elapsed: number;
    duration: number;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
  }>({
    active: false,
    elapsed: 0,
    duration: 0.95,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
  });

  const seatedOffsetRef = useRef({ yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 });
  const baseTargetRef = useRef(new THREE.Vector3(2.35, 1.12, -1.15));
  const lastZoomRef = useRef(0);
  const firstMountRef = useRef(true);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    let rawPos: [number, number, number];
    let rawTarget: [number, number, number];

    if (activeObject && OBJECT_MAP[activeObject]) {
      rawPos = [...OBJECT_MAP[activeObject].position];
      rawTarget = [...OBJECT_MAP[activeObject].target];

      // P1: Subtle per-item camera tracking inside Experience and Projects
      if (activeObject === 'experience-shelf') {
        const ri = Math.max(0, ROLES.findIndex((r) => r.id === activeRoleId));
        const dz = (ri - (ROLES.length - 1) / 2) * 0.08;
        rawPos[2] += dz * 0.5;
        rawTarget[2] += dz;
      } else if (activeObject === 'projects-table') {
        const pi = Math.max(0, PROJECTS.findIndex((p) => p.id === activeProjectId));
        const cols = Math.ceil(PROJECTS.length / 2);
        const row = pi < cols ? 0 : 1;
        const col = pi % cols;
        const dx = ((col / Math.max(1, cols - 1)) - 0.5) * 0.45;
        const dz = (row - 0.5) * 0.14;
        rawPos[0] += dx * 0.55;
        rawPos[2] += dz * 0.55;
        rawTarget[0] += dx;
        rawTarget[2] += dz;
      }
    } else {
      const preset = CAMERA_PRESETS.find((p) => p.key === cameraPreset) || CAMERA_PRESETS[0];
      rawPos = [...preset.position];
      rawTarget = [...preset.target];
    }

    // Center narrow portrait overview
    const adaptedTarget: [number, number, number] =
      isOverview && aspect < 0.85 ? [rawTarget[0] - 0.15, rawTarget[1], rawTarget[2] - 0.05] : rawTarget;

    // Gentle FOV widening on narrow viewports keeps the 7.2m room inside margins
    const nextFov = aspect < 1 ? THREE.MathUtils.clamp(42 + (1 - aspect) * 24, 42, 56) : 42;
    if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
      const pCam = camera as THREE.PerspectiveCamera;
      if (Math.abs(pCam.fov - nextFov) > 0.1) {
        pCam.fov = nextFov;
        pCam.updateProjectionMatrix();
      }
    }

    const endPos = getAspectAdaptedPos(rawPos, adaptedTarget, aspect, isOverview);
    const endTarget = new THREE.Vector3(...adaptedTarget);

    // P1 + N7 + Previous-16 #1: Shift camera lateral plane cleanly into the visible gap between Contents (left) and DetailPanel (right)
    if (!seated && size.width >= 900) {
      const leftBlocked = contentsOpen ? 264 : 0;
      const rightBlocked = panelOpen
        ? (activeObject === 'resume-clipboard' ? Math.min(size.width * 0.5, 680) + 16 : Math.min(size.width * 0.35, 460) + 16)
        : 0;
      const offsetRatio = (rightBlocked - leftBlocked) / (2 * size.width);
      if (Math.abs(offsetRatio) > 0.005) {
        const viewDir = endTarget.clone().sub(endPos);
        const dist = viewDir.length();
        viewDir.normalize();
        const rightVec = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0, 1, 0)).normalize();
        const halfH = Math.tan(THREE.MathUtils.degToRad(nextFov) * 0.5) * dist;
        const halfW = halfH * aspect;
        const shiftMeters = offsetRatio * halfW * 1.92;
        endPos.addScaledVector(rightVec, shiftMeters);
        endTarget.addScaledVector(rightVec, shiftMeters);
      }
    }

    baseTargetRef.current.copy(endTarget);
    seatedOffsetRef.current = { yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (firstMountRef.current || reducedMotion) {
      firstMountRef.current = false;
      camera.position.copy(endPos);
      controls.target.copy(endTarget);
      const prevDamp = controls.enableDamping;
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = prevDamp;
      animRef.current.active = false;
      return;
    }

    animRef.current = {
      active: true,
      elapsed: 0,
      duration: 0.85,
      startPos: camera.position.clone(),
      endPos,
      startTarget: controls.target.clone(),
      endTarget,
    };
  }, [
    cameraPreset,
    activeObject,
    activeRoleId,
    activeProjectId,
    resetCounter,
    flyNonce,
    contentsOpen,
    panelOpen,
    seated,
    camera,
    aspect,
    size.width,
    isOverview,
  ]);

  // Seated limited-cone look
  useEffect(() => {
    if (!seated) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(nx * 0.25, -0.3, 0.3);
      seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(-ny * 0.16, -0.2, 0.2);
    };
    const onKey = (e: KeyboardEvent) => {
      const step = 0.06;
      if (e.key === 'ArrowLeft') seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(seatedOffsetRef.current.targetYaw - step, -0.32, 0.32);
      else if (e.key === 'ArrowRight') seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(seatedOffsetRef.current.targetYaw + step, -0.32, 0.32);
      else if (e.key === 'ArrowUp') seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(seatedOffsetRef.current.targetPitch + step, -0.22, 0.22);
      else if (e.key === 'ArrowDown') seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(seatedOffsetRef.current.targetPitch - step, -0.22, 0.22);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [seated]);

  // Handle + / - zoom buttons
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || zoomDelta === lastZoomRef.current) return;
    const diff = zoomDelta - lastZoomRef.current;
    lastZoomRef.current = zoomDelta;

    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const dist = dir.length();
    const minD = isOverview ? 4.2 : 1.0;
    const maxD = isOverview ? (aspect < 0.9 ? 26.0 : 15.5) : 9.0;
    const nextDist = THREE.MathUtils.clamp(dist + diff * 1.0, minD, maxD);
    dir.normalize().multiplyScalar(nextDist);
    camera.position.copy(controls.target).add(dir);
    controls.update();
  }, [zoomDelta, camera, isOverview, aspect]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (animRef.current.active) {
      animRef.current.elapsed += delta;
      const t = Math.min(1, animRef.current.elapsed / animRef.current.duration);
      const k = easeInOutCubic(t);

      camera.position.lerpVectors(animRef.current.startPos, animRef.current.endPos, k);
      controls.target.lerpVectors(animRef.current.startTarget, animRef.current.endTarget, k);
      controls.update();

      if (t >= 1) {
        animRef.current.active = false;
      }
    } else if (seated) {
      const s = seatedOffsetRef.current;
      s.yaw = THREE.MathUtils.lerp(s.yaw, s.targetYaw, Math.min(1, delta * 8));
      s.pitch = THREE.MathUtils.lerp(s.pitch, s.targetPitch, Math.min(1, delta * 8));
      controls.target.set(
        baseTargetRef.current.x,
        baseTargetRef.current.y + s.pitch,
        baseTargetRef.current.z + s.yaw
      );
      controls.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      enableRotate={!seated}
      enableZoom={!seated}
      minDistance={isOverview ? 4.2 : 1.0}
      maxDistance={isOverview ? (aspect < 0.9 ? 26.0 : 15.5) : 9.0}
      minAzimuthAngle={isOverview ? 0.18 : -Infinity}
      maxAzimuthAngle={isOverview ? 1.36 : Infinity}
      minPolarAngle={isOverview ? 0.42 : 0.2}
      maxPolarAngle={isOverview ? 1.22 : 1.45}
      onStart={() => {
        animRef.current.active = false;
      }}
    />
  );
}
