import { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { LabScene } from './scene/LabScene';
import { Loader } from './ui/Loader';
import { ContentsIndex } from './ui/ContentsIndex';
import { PresetNav } from './ui/PresetNav';
import { ZoomControls } from './ui/ZoomControls';
import { DetailPanel } from './ui/DetailPanel';
import { useLabStore } from './store/useLabStore';
import { OBJECT_MAP } from './content/site';

export function App() {
  const entered = useLabStore((s) => s.entered);
  const activeObject = useLabStore((s) => s.activeObject);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const applyHash = useLabStore((s) => s.applyHash);

  useEffect(() => {
    const onHash = () => {
      applyHash(window.location.hash);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [applyHash]);

  const announcement =
    panelOpen && activeObject && OBJECT_MAP[activeObject]
      ? `Opened ${OBJECT_MAP[activeObject].label}`
      : '';

  return (
    <>
      <a href="#lab-nav" className="skip-link">
        Skip to lab navigation
      </a>

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      <div className="lab-canvas-wrap">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [8.8, 6.4, 9.2], fov: 42, near: 0.1, far: 100 }}
          aria-label="3D research lab. Drag to rotate, scroll to zoom, or use the Contents index to explore."
        >
          <LabScene />
        </Canvas>
      </div>

      {!entered && <Loader />}

      {entered && (
        <>
          <ContentsIndex />
          <PresetNav />
          <ZoomControls />
          <DetailPanel />
        </>
      )}
    </>
  );
}
