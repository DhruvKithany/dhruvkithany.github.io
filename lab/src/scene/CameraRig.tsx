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
  const setManualOrbit = useLabStore((s) => s.setManualOrbit);

  const isOverview = cameraPreset === 'lab' && !activeObject && !seated;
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

      // Section 3 + P1: Per-item exact model coordinates inside Experience & Projects so zoom lands dead-center on selected model
      if (activeObject === 'experience-shelf') {
        const ri = Math.max(0, ROLES.findIndex((r) => r.id === activeRoleId));
        const dz = -0.375 + ri * 0.15;
        rawPos[2] = -1.0 + dz * 0.35;
        rawTarget[2] = -1.0 + dz * 0.4;
      } else if (activeObject === 'projects-table') {
        const pi = Math.max(0, PROJECTS.findIndex((p) => p.id === activeProjectId));
        const cols = Math.ceil(PROJECTS.length / 2);
        const row = pi < cols ? 0 : 1;
        const col = pi % cols;
        const worldX = -0.35 + (cols > 1 ? -0.86 + (col / (cols - 1)) * 1.72 : 0);
        const worldZ = 0.25 + (-0.22 + row * 0.44);
        rawTarget[0] = worldX;
        rawTarget[2] = worldZ;
        rawPos[0] = worldX + 0.72;
        rawPos[1] = 1.8;
        rawPos[2] = worldZ + 1.52;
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

    // Section 3: Center inside visible middle gap when Contents (232px) or DetailPanel are open
    if (!seated && size.width >= 900) {
      const leftBlocked = contentsOpen ? 248 : 0;
      const rightBlocked = panelOpen
        ? (activeObject === 'resume-clipboard' ? Math.min(size.width * 0.54, 720) + 16 : Math.min(size.width * 0.35, 456) + 16)
        : 0;
      const offsetRatio = (rightBlocked - leftBlocked) / (2 * size.width);
      if (Math.abs(offsetRatio) > 0.005) {
        const viewDir = endTarget.clone().sub(endPos);
        const dist = viewDir.length();
        viewDir.normalize();
        const rightVec = new THREE.Vector3().crossVectors(viewDir, new THREE.Vector3(0, 1, 0)).normalize();
        const halfH = Math.tan(THREE.MathUtils.degToRad(nextFov) * 0.5) * dist;
        const halfW = halfH * aspect;
        const shiftMeters = offsetRatio * halfW * 1.95;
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

  // Section 3: Smooth multiplicative 0.9x step zoom per button click, clamped strictly per-section
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || zoomDelta === lastZoomRef.current) return;
    const diff = zoomDelta - lastZoomRef.current;
    lastZoomRef.current = zoomDelta;

    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const dist = dir.length();
    // diff < 0 => Zoom IN (* 0.9), diff > 0 => Zoom OUT (/ 0.9)
    const factor = diff < 0 ? Math.pow(0.9, -diff) : Math.pow(1 / 0.9, diff);
    const nextDist = THREE.MathUtils.clamp(dist * factor, minDist, maxDist);
    dir.normalize().multiplyScalar(nextDist);
    camera.position.copy(controls.target).add(dir);
    camera.position.x = Math.max(-3.2, camera.position.x);
    camera.position.z = Math.max(-2.1, camera.position.z);
    controls.update();
  }, [zoomDelta, camera, minDist, maxDist]);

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
    } else {
      // Section 7 + Section 3: Prevent camera from ever crossing behind left wall (-3.66) or back wall (-2.46)
      if (camera.position.x < -3.22 || camera.position.z < -2.12 || camera.position.y < 0.35) {
        camera.position.x = Math.max(-3.22, camera.position.x);
        camera.position.z = Math.max(-2.12, camera.position.z);
        camera.position.y = Math.max(0.35, camera.position.y);
      }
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
      minAzimuthAngle={isOverview ? 0.18 : -0.9}
      maxAzimuthAngle={isOverview ? 1.36 : 1.55}
      minPolarAngle={isOverview ? 0.42 : 0.28}
      maxPolarAngle={isOverview ? 1.22 : 1.38}
      onStart={() => {
        animRef.current.active = false;
        setManualOrbit(true);
      }}
    />
  );
}
