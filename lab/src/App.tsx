import { useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { LabScene } from './scene/LabScene';
import { Loader } from './ui/Loader';
import { ContentsIndex } from './ui/ContentsIndex';
import { PresetNav } from './ui/PresetNav';
import { ZoomControls } from './ui/ZoomControls';
import { DetailPanel } from './ui/DetailPanel';
import { AccessibleOutline } from './ui/AccessibleOutline';
import { useLabStore } from './store/useLabStore';
import { detectCapabilities } from './utils/capabilities';

export function App() {
  const entered = useLabStore((s) => s.entered);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const announcementText = useLabStore((s) => s.announcementText);
  const applyHash = useLabStore((s) => s.applyHash);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const toggleLighting = useLabStore((s) => s.toggleLighting);
  const seated = useLabStore((s) => s.seated);
  const contentsOpen = useLabStore((s) => s.contentsOpen);

  const caps = useMemo(() => detectCapabilities(), []);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    const onResize = () => setIsMobileViewport(window.innerWidth <= 900);
    const onHash = () => applyHash(window.location.hash);

    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', onHash);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', onHash);
    };
  }, [applyHash]);

  const pauseCanvas = !tabVisible || (isMobileViewport && panelOpen);

  return (
    <>
      <a href="#lab-nav" className="skip-link">
        Skip to lab navigation
      </a>

      <div className="sr-only" aria-live="polite">
        {announcementText}
      </div>

      <AccessibleOutline />

      {caps.webglAvailable && (
        <div className="lab-canvas-wrap">
          <Canvas
            shadows="soft"
            dpr={[1, 1.5]}
            frameloop={pauseCanvas ? 'demand' : 'always'}
            gl={{
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.14,
              outputColorSpace: THREE.SRGBColorSpace,
            }}
            camera={{ position: [5.6, 4.35, 5.95], fov: 42, near: 0.1, far: 100 }}
            aria-label="3D research lab. Drag to rotate, scroll to zoom, or use the Contents index to explore."
          >
            <LabScene />
          </Canvas>
          <div className="lab-vignette" aria-hidden="true" />
        </div>
      )}

      {!entered && <Loader caps={caps} />}

      {entered && (
        <>
          <ContentsIndex />
          {!seated && !contentsOpen && (
            <button
              type="button"
              className="lighting-corner-pill"
              aria-pressed={lightingPreset === 'day'}
              onClick={toggleLighting}
            >
              {lightingPreset === 'night' ? 'Night shift' : 'Day shift'}
            </button>
          )}
          <PresetNav />
          <ZoomControls />
          <DetailPanel />
        </>
      )}
    </>
  );
}
