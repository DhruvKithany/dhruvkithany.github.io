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
    : THREE.MathUtils.clamp(1.02 / Math.max(aspect, 0.45), 1.0, 1.48);
  return vTarget.clone().add(dir.multiplyScalar(factor));
}

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, size } = useThree();

  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeObject = useLabStore((s) => s.activeObject);
  const activeRoleId = useLabStore((s) => s.activeRoleId);
  const activeProjectId = useLabStore((s) => s.activeProjectId);
  const projectsFocused = useLabStore((s) => s.projectsFocused);
  const seated = useLabStore((s) => s.seated);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const zoomDelta = useLabStore((s) => s.zoomDelta);
  const resetCounter = useLabStore((s) => s.resetCounter);
  const flyNonce = useLabStore((s) => s.flyNonce);
  const setManualOrbit = useLabStore((s) => s.setManualOrbit);

  const isOverview = (cameraPreset === 'lab' || cameraPreset === 'about') && !seated;
  const aspect = size.width / Math.max(1, size.height);

  const objCfg = activeObject && OBJECT_MAP[activeObject] ? OBJECT_MAP[activeObject] : null;
  const presetCfg = CAMERA_PRESETS.find((p) => p.key === cameraPreset) || CAMERA_PRESETS[0];
  const minDist = objCfg ? objCfg.minDist : presetCfg.minDist;
  const maxDist = isOverview && aspect < 0.9 ? Math.max(20.0, presetCfg.maxDist) : objCfg ? objCfg.maxDist : presetCfg.maxDist;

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
    duration: 0.85,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
  });

  const seatedOffsetRef = useRef({ yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 });
  const baseTargetRef = useRef(new THREE.Vector3(2.04, 1.13, -1.6));
  const lastZoomRef = useRef(0);
  const firstMountRef = useRef(true);
  const mountTimeRef = useRef(typeof performance !== 'undefined' ? performance.now() : 0);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    let rawPos: [number, number, number];
    let rawTarget: [number, number, number];

    if (activeObject && OBJECT_MAP[activeObject]) {
      rawPos = [...OBJECT_MAP[activeObject].position];
      rawTarget = [...OBJECT_MAP[activeObject].target];

      // Section 5 + 6: Experience #01->#06 runs left-to-right (+0.375 -> -0.375)
      if (activeObject === 'experience-shelf') {
        const ri = Math.max(0, ROLES.findIndex((r) => r.id === activeRoleId));
        const dz = 0.375 - ri * 0.15;
        rawPos[2] = -0.35 + dz * 0.35;
        rawTarget[2] = -1.0 + dz * 0.55;
      } else if (activeObject === 'projects-table' && projectsFocused) {
        // Focus directly onto selected prototype plinth; otherwise preset shows all 8 models cleanly
        const pi = Math.max(0, PROJECTS.findIndex((p) => p.id === activeProjectId));
        const cols = Math.ceil(PROJECTS.length / 2);
        const row = pi < cols ? 0 : 1;
        const col = pi % cols;
        const worldX = -0.35 + (cols > 1 ? -0.86 + (col / (cols - 1)) * 1.72 : 0);
        const worldZ = 0.25 + (-0.22 + row * 0.44);
        rawTarget[0] = worldX;
        rawTarget[2] = worldZ;
        rawPos[0] = worldX + 0.58;
        rawPos[1] = 1.72;
        rawPos[2] = worldZ + 1.48;
      }
    } else {
      const preset = CAMERA_PRESETS.find((p) => p.key === cameraPreset) || CAMERA_PRESETS[0];
      rawPos = [...preset.position];
      rawTarget = [...preset.target];
    }

    const adaptedTarget: [number, number, number] =
      isOverview && aspect < 0.85 ? [rawTarget[0] - 0.15, rawTarget[1], rawTarget[2] - 0.05] : rawTarget;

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

    // Center visible workspace between Contents (262px) and right-hand DetailPanel
    if (!seated && size.width >= 900) {
      const leftBlocked = contentsOpen ? 278 : 0;
      const rightBlocked = panelOpen
        ? (activeObject === 'resume-clipboard' ? Math.min(size.width * 0.56, 740) + 16 : Math.min(size.width * 0.35, 464) + 16)
        : 0;
      const offsetRatio = (rightBlocked - leftBlocked) / (2 * size.width);
      if (Math.abs(offsetRatio) > 0.005) {
        const viewDir = endTarget.clone().sub(endPos);
        const dist = viewDir.length();
        viewDir.normalize();
        const rightVec = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0, 1, 0)).normalize();
        const halfH = Math.tan(THREE.MathUtils.degToRad(nextFov) * 0.5) * dist;
        const halfW = halfH * aspect;
        const shiftMeters = offsetRatio * halfW * 1.9;
        endPos.addScaledVector(rightVec, shiftMeters);
        endTarget.addScaledVector(rightVec, shiftMeters);
      }
    }

    baseTargetRef.current.copy(endTarget);
    seatedOffsetRef.current = { yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isInitialHydration =
      typeof performance !== 'undefined' && performance.now() - mountTimeRef.current < 450;

    if (firstMountRef.current || reducedMotion || isInitialHydration) {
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
    projectsFocused,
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

  // Seated limited-cone look across South-facing rotated CRT (x + yaw pan)
  useEffect(() => {
    if (!seated) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(nx * 0.18, -0.22, 0.22);
      seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(-ny * 0.14, -0.16, 0.16);
    };
    const onKey = (e: KeyboardEvent) => {
      const step = 0.05;
      if (e.key === 'ArrowLeft') seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(seatedOffsetRef.current.targetYaw - step, -0.24, 0.24);
      else if (e.key === 'ArrowRight') seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(seatedOffsetRef.current.targetYaw + step, -0.24, 0.24);
      else if (e.key === 'ArrowUp') seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(seatedOffsetRef.current.targetPitch + step, -0.18, 0.18);
      else if (e.key === 'ArrowDown') seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(seatedOffsetRef.current.targetPitch - step, -0.18, 0.18);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [seated]);

  // Smooth multiplicative 0.9x step zoom per button click, clamped strictly per-section & inside walls
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || zoomDelta === lastZoomRef.current) return;
    const diff = zoomDelta - lastZoomRef.current;
    lastZoomRef.current = zoomDelta;

    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const dist = dir.length();
    const factor = diff < 0 ? Math.pow(0.9, -diff) : Math.pow(1 / 0.9, diff);
    const nextDist = THREE.MathUtils.clamp(dist * factor, minDist, maxDist);
    dir.normalize().multiplyScalar(nextDist);
    camera.position.copy(controls.target).add(dir);
    camera.position.x = Math.max(-3.15, camera.position.x);
    camera.position.z = Math.max(-2.05, camera.position.z);
    if (!isOverview) {
      camera.position.x = Math.min(3.38, camera.position.x);
    }
    controls.update();
  }, [zoomDelta, camera, minDist, maxDist, isOverview]);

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
        baseTargetRef.current.x + s.yaw,
        baseTargetRef.current.y + s.pitch,
        baseTargetRef.current.z + s.yaw * 0.14
      );
      controls.update();
    } else {
      // Prevent manual orbit / wheel zoom from penetrating walls or drifting out behind East edge into black void
      let clamped = false;
      if (camera.position.x < -3.15) { camera.position.x = -3.15; clamped = true; }
      if (camera.position.z < -2.05) { camera.position.z = -2.05; clamped = true; }
      if (camera.position.y < 0.35) { camera.position.y = 0.35; clamped = true; }
      if (!isOverview && camera.position.x > 3.38) { camera.position.x = 3.38; clamped = true; }
      if (clamped) controls.update();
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
      zoomSpeed={0.5}
      minDistance={minDist}
      maxDistance={maxDist}
      minAzimuthAngle={isOverview ? 0.18 : -0.45}
      maxAzimuthAngle={isOverview ? 1.36 : 1.48}
      minPolarAngle={isOverview ? 0.42 : 0.35}
      maxPolarAngle={isOverview ? 1.22 : 1.32}
      onStart={() => {
        animRef.current.active = false;
        setManualOrbit(true);
      }}
    />
  );
}
