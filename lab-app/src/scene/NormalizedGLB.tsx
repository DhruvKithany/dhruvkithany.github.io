import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

export interface MaterialPaletteOverride {
  match?: string;
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}

interface NormalizedGLBProps {
  url: string;
  /** Target real-world height in meters (uniform scale) */
  targetHeight?: number;
  /** Target real-world width in meters (used if targetHeight omitted) */
  targetWidth?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  overrides?: MaterialPaletteOverride[];
  defaultColor?: string;
  defaultRoughness?: number;
  defaultMetalness?: number;
  onClick?: (e: { stopPropagation: () => void }) => void;
  onPointerOver?: (e: { stopPropagation: () => void }) => void;
  onPointerOut?: () => void;
}

export function NormalizedGLB({
  url,
  targetHeight,
  targetWidth,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  overrides = [],
  defaultColor,
  defaultRoughness = 0.6,
  defaultMetalness = 0.1,
  onClick,
  onPointerOver,
  onPointerOut,
}: NormalizedGLBProps) {
  const { scene } = useGLTF(url);

  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    let scale = 1;
    if (targetHeight && size.y > 0.0001) {
      scale = targetHeight / size.y;
    } else if (targetWidth && size.x > 0.0001) {
      scale = targetWidth / size.x;
    }

    const wrapper = new THREE.Group();
    clone.position.set(-center.x, -box.min.y, -center.z);
    wrapper.add(clone);
    wrapper.scale.setScalar(scale);

    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        const applyMat = (srcMat: THREE.Material): THREE.Material => {
          const mat = srcMat.clone() as THREE.MeshStandardMaterial;
          const name = (mat.name || '').toLowerCase();

          let matched = false;
          for (const ov of overrides) {
            if (!ov.match || name.includes(ov.match.toLowerCase())) {
              mat.color = new THREE.Color(ov.color);
              if (ov.roughness !== undefined) mat.roughness = ov.roughness;
              if (ov.metalness !== undefined) mat.metalness = ov.metalness;
              if (ov.emissive !== undefined) {
                mat.emissive = new THREE.Color(ov.emissive);
                mat.emissiveIntensity = ov.emissiveIntensity ?? 0.8;
              }
              matched = true;
              break;
            }
          }

          if (!matched && defaultColor) {
            mat.color = new THREE.Color(defaultColor);
            mat.roughness = defaultRoughness;
            mat.metalness = defaultMetalness;
          }
          mat.envMapIntensity = mat.metalness > 0.5 ? 0.9 : 0.45;
          mat.needsUpdate = true;
          return mat;
        };

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(applyMat);
        } else if (mesh.material) {
          mesh.material = applyMat(mesh.material);
        }
      }
    });

    return wrapper;
  }, [scene, targetHeight, targetWidth, overrides, defaultColor, defaultRoughness, defaultMetalness]);

  return (
    <primitive
      object={normalized}
      position={position}
      rotation={rotation}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
    />
  );
}
