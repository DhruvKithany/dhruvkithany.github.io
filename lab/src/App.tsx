import { useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { LabScene } from './scene/LabScene';
import { Loader } from './ui/Loader';
import { ContentsIndex } from './ui/ContentsIndex';
import { PresetNav } from './ui/PresetNav';
import { ZoomControls } from './ui/ZoomControls';
import { DetailPanel } from './ui/DetailPanel';
import { AccessibleOutline } from './ui/AccessibleOutline';
import { useLabStore } from './store/useLabStore';
import { OBJECT_MAP } from './content/site';
import { detectCapabilities } from './utils/capabilities';

export function App() {
  const entered = useLabStore((s) => s.entered);
  const activeObject = useLabStore((s) => s.activeObject);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const applyHash = useLabStore((s) => s.applyHash);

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

  // Pause rendering when tab hidden or bottom sheet covers scene on mobile
  const pauseCanvas = !tabVisible || (isMobileViewport && panelOpen);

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

      <AccessibleOutline />

      {caps.webglAvailable && (
        <div className="lab-canvas-wrap">
          <Canvas
            dpr={[1, 2]}
            frameloop={pauseCanvas ? 'demand' : 'always'}
            camera={{ position: [8.8, 6.4, 9.2], fov: 42, near: 0.1, far: 100 }}
            aria-label="3D research lab. Drag to rotate, scroll to zoom, or use the Contents index to explore."
          >
            <LabScene />
          </Canvas>
        </div>
      )}

      {!entered && <Loader caps={caps} />}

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
