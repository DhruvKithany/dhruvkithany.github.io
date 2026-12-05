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

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || zoomDelta === lastZoomRef.current) return;
    const diff = zoomDelta - lastZoomRef.current;
    lastZoomRef.current = zoomDelta;

    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const dist = dir.length();
    const nextDist = THREE.MathUtils.clamp(dist + diff * 1.3, 2.2, 17.0);
    dir.normalize().multiplyScalar(nextDist);
    camera.position.copy(controls.target).add(dir);
    controls.update();
  }, [zoomDelta, camera]);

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
      minDistance={2.2}
      maxDistance={17.0}
      minAzimuthAngle={0.05}
      maxAzimuthAngle={1.45}
      minPolarAngle={0.28}
      maxPolarAngle={1.32}
      onStart={() => {
        animRef.current.active = false;
      }}
    />
  );
}
