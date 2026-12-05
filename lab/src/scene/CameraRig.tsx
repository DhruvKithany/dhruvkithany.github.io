import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useLabStore } from '../store/useLabStore';
import { CAMERA_PRESETS, OBJECT_MAP } from '../content/site';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeObject = useLabStore((s) => s.activeObject);
  const seated = useLabStore((s) => s.seated);
  const zoomDelta = useLabStore((s) => s.zoomDelta);
  const resetCounter = useLabStore((s) => s.resetCounter);

  const isOverview = cameraPreset === 'lab' && !activeObject && !seated;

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
    duration: 1.0,
    startPos: new THREE.Vector3(),
    endPos: new THREE.Vector3(),
    startTarget: new THREE.Vector3(),
    endTarget: new THREE.Vector3(),
  });

  // Seated mode limited-cone look offset
  const seatedOffsetRef = useRef({ yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 });
  const baseTargetRef = useRef(new THREE.Vector3(4.0, 1.32, -1.2));
  const lastZoomRef = useRef(0);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    let endPos: [number, number, number];
    let endTarget: [number, number, number];

    if (activeObject && OBJECT_MAP[activeObject]) {
      endPos = OBJECT_MAP[activeObject].position;
      endTarget = OBJECT_MAP[activeObject].target;
    } else {
      const preset = CAMERA_PRESETS.find((p) => p.key === cameraPreset) || CAMERA_PRESETS[0];
      endPos = preset.position;
      endTarget = preset.target;
    }

    baseTargetRef.current.set(...endTarget);
    seatedOffsetRef.current = { yaw: 0, pitch: 0, targetYaw: 0, targetPitch: 0 };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      camera.position.set(...endPos);
      controls.target.set(...endTarget);
      controls.update();
      animRef.current.active = false;
      return;
    }

    animRef.current = {
      active: true,
      elapsed: 0,
      duration: 0.95,
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...endPos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...endTarget),
    };
  }, [cameraPreset, activeObject, resetCounter, camera]);

  // Seated parallax mouse + arrow keys
  useEffect(() => {
    if (!seated) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(nx * 0.35, -0.4, 0.4);
      seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(-ny * 0.22, -0.25, 0.25);
    };

    const onKey = (e: KeyboardEvent) => {
      const step = 0.08;
      if (e.key === 'ArrowLeft') {
        seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(
          seatedOffsetRef.current.targetYaw - step,
          -0.45,
          0.45
        );
      } else if (e.key === 'ArrowRight') {
        seatedOffsetRef.current.targetYaw = THREE.MathUtils.clamp(
          seatedOffsetRef.current.targetYaw + step,
          -0.45,
          0.45
        );
      } else if (e.key === 'ArrowUp') {
        seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(
          seatedOffsetRef.current.targetPitch + step,
          -0.28,
          0.28
        );
      } else if (e.key === 'ArrowDown') {
        seatedOffsetRef.current.targetPitch = THREE.MathUtils.clamp(
          seatedOffsetRef.current.targetPitch - step,
          -0.28,
          0.28
        );
      }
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
    const minD = isOverview ? 2.2 : 0.85;
    const nextDist = THREE.MathUtils.clamp(dist + diff * 1.3, minD, 17.0);
    dir.normalize().multiplyScalar(nextDist);
    camera.position.copy(controls.target).add(dir);
    controls.update();
  }, [zoomDelta, camera, isOverview]);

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
      minDistance={isOverview ? 2.2 : 0.85}
      maxDistance={17.0}
      minAzimuthAngle={isOverview ? 0.05 : -Infinity}
      maxAzimuthAngle={isOverview ? 1.45 : Infinity}
      minPolarAngle={isOverview ? 0.28 : 0.15}
      maxPolarAngle={isOverview ? 1.32 : 1.48}
      onStart={() => {
        animRef.current.active = false;
      }}
    />
  );
}
