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
import { SITE } from './content/site';
import { useLabStore } from './store/useLabStore';
import { detectCapabilities } from './utils/capabilities';

export function App() {
  const entered = useLabStore((s) => s.entered);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const announcementText = useLabStore((s) => s.announcementText);
  const applyHash = useLabStore((s) => s.applyHash);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const setLightingPreset = useLabStore((s) => s.setLightingPreset);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const seated = useLabStore((s) => s.seated);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const startTour = useLabStore((s) => s.startTour);
  const setEntered = useLabStore((s) => s.setEntered);
  const contentsOpen = useLabStore((s) => s.contentsOpen);
  const cameraPreset = useLabStore((s) => s.cameraPreset);

  const caps = useMemo(() => detectCapabilities(), []);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [idleHint, setIdleHint] = useState(false);

  useEffect(() => {
    if (caps.webglAvailable && window.location.hash.length > 2) {
      applyHash(window.location.hash);
    }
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
  }, [applyHash, caps.webglAvailable]);

  // P9: Subtle idle attract hint after inactivity in overview (disappears on interaction, reduced-motion safe)
  useEffect(() => {
    if (!entered || seated || panelOpen || cameraPreset !== 'lab') {
      setIdleHint(false);
      return;
    }
    let timer = window.setTimeout(() => setIdleHint(true), 7000);
    const resetIdle = () => {
      setIdleHint(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdleHint(true), 7000);
    };
    window.addEventListener('pointerdown', resetIdle, { passive: true });
    window.addEventListener('keydown', resetIdle);
    window.addEventListener('wheel', resetIdle, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', resetIdle);
      window.removeEventListener('keydown', resetIdle);
      window.removeEventListener('wheel', resetIdle);
    };
  }, [entered, seated, panelOpen, cameraPreset]);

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
              toneMappingExposure: 1.15,
              outputColorSpace: THREE.SRGBColorSpace,
            }}
            camera={{ position: [5.75, 4.4, 6.05], fov: 42, near: 0.1, far: 100 }}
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
          {!seated && (
            <div className="top-toolbar" role="toolbar" aria-label="Lab controls">
              <button
                type="button"
                className="toolbar-btn"
                aria-expanded={contentsOpen}
                aria-pressed={contentsOpen}
                onClick={toggleContents}
              >
                CONTENTS
              </button>
              <button
                type="button"
                className="toolbar-btn"
                aria-pressed={labelsOn}
                onClick={toggleLabels}
              >
                LABELS: {labelsOn ? 'ON' : 'OFF'}
              </button>
              <div className="toolbar-seg" role="group" aria-label="Lighting shift">
                <button
                  type="button"
                  className="toolbar-seg-btn"
                  aria-pressed={lightingPreset === 'night'}
                  onClick={() => setLightingPreset('night')}
                >
                  NIGHT
                </button>
                <button
                  type="button"
                  className="toolbar-seg-btn"
                  aria-pressed={lightingPreset === 'day'}
                  onClick={() => setLightingPreset('day')}
                >
                  DAY
                </button>
              </div>
              <button
                type="button"
                className="toolbar-btn"
                onClick={startTour}
                title="Start guided lab tour"
              >
                TOUR
              </button>
              <button
                type="button"
                className="toolbar-btn"
                onClick={() => setEntered(false)}
                title="Show boot sequence"
              >
                BOOT
              </button>
              <a className="toolbar-btn toolbar-link" href={SITE.classicViewUrl} title="Switch to Classic 2D portfolio">
                CLASSIC VIEW ↗
              </a>
            </div>
          )}
          {idleHint && (
            <div className="idle-hint" aria-hidden="true">
              DRAG TO ORBIT · CLICK BENCH OR PRESS TOUR
            </div>
          )}
          <PresetNav />
          <ZoomControls />
          <DetailPanel />
        </>
      )}
    </>
  );
}
