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
import { CONTACT } from './content/contact';
import { SITE, TOUR_ORDER } from './content/site';
import { useLabStore } from './store/useLabStore';
import { detectCapabilities } from './utils/capabilities';

export function App() {
  const entered = useLabStore((s) => s.entered);
  const loaderForced = useLabStore((s) => s.loaderForced);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const activeObject = useLabStore((s) => s.activeObject);
  const tourActive = useLabStore((s) => s.tourActive);
  const hintDismissed = useLabStore((s) => s.hintDismissed);
  const dismissHint = useLabStore((s) => s.dismissHint);
  const announcementText = useLabStore((s) => s.announcementText);
  const applyHash = useLabStore((s) => s.applyHash);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const setLightingPreset = useLabStore((s) => s.setLightingPreset);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const seated = useLabStore((s) => s.seated);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const startTour = useLabStore((s) => s.startTour);
  const endTour = useLabStore((s) => s.endTour);
  const openLoader = useLabStore((s) => s.openLoader);
  const selectObject = useLabStore((s) => s.selectObject);
  const contentsOpen = useLabStore((s) => s.contentsOpen);

  const caps = useMemo(() => detectCapabilities(), []);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (caps.webglAvailable && !loaderForced && window.location.hash.length > 2) {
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
  }, [applyHash, caps.webglAvailable, loaderForced]);

  // Deterministic first-visit hint: shown until the visitor interacts once, never flickers back
  useEffect(() => {
    if (!entered || hintDismissed) return;
    const hide = () => dismissHint();
    window.addEventListener('pointerdown', hide, { once: true, passive: true });
    window.addEventListener('keydown', hide, { once: true });
    window.addEventListener('wheel', hide, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', hide);
      window.removeEventListener('keydown', hide);
      window.removeEventListener('wheel', hide);
    };
  }, [entered, hintDismissed, dismissHint]);

  const pauseCanvas = !tabVisible || (isMobileViewport && panelOpen);
  const tourStep =
    activeObject && TOUR_ORDER.includes(activeObject)
      ? TOUR_ORDER.indexOf(activeObject) + 1
      : 1;

  const copyQuickEmail = () => {
    navigator.clipboard?.writeText(CONTACT.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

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
            camera={{ position: [5.45, 4.3, 5.75], fov: 42, near: 0.1, far: 100 }}
            aria-label="3D research lab. Drag to rotate, scroll to zoom, or use the Index to explore."
          >
            <LabScene />
          </Canvas>
          <div className="lab-vignette" aria-hidden="true" />
        </div>
      )}

      {!entered && <Loader caps={caps} />}

      {entered && (
        <>
          {!seated && (
            <>
              <div className="top-toolbar" role="toolbar" aria-label="Lab controls">
                <button
                  type="button"
                  className="strip-item"
                  aria-expanded={contentsOpen}
                  aria-pressed={contentsOpen}
                  onClick={toggleContents}
                >
                  INDEX
                </button>
                <button
                  type="button"
                  className="strip-item"
                  aria-pressed={labelsOn}
                  onClick={toggleLabels}
                >
                  LABELS: {labelsOn ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  className="strip-item"
                  aria-pressed={lightingPreset === 'night'}
                  onClick={() => setLightingPreset('night')}
                >
                  NIGHT
                </button>
                <button
                  type="button"
                  className="strip-item"
                  aria-pressed={lightingPreset === 'day'}
                  onClick={() => setLightingPreset('day')}
                >
                  DAY
                </button>
                {tourActive ? (
                  <>
                    <button
                      type="button"
                      className="strip-item"
                      aria-pressed="true"
                      onClick={startTour}
                    >
                      GUIDED TOUR {String(tourStep).padStart(2, '0')}/{TOUR_ORDER.length}
                    </button>
                    <button
                      type="button"
                      className="strip-item"
                      onClick={endTour}
                    >
                      END TOUR
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="strip-item"
                    aria-pressed="false"
                    onClick={startTour}
                  >
                    GUIDED TOUR
                  </button>
                )}
                <button
                  type="button"
                  className="strip-item"
                  onClick={openLoader}
                  title="Replay lab boot log"
                >
                  REPLAY BOOT
                </button>
                <a className="strip-item" href={SITE.classicViewUrl} title="Switch to Classic 2D portfolio">
                  CLASSIC VIEW ↗
                </a>
              </div>

              <div className="nameplate-strip" aria-label="Candidate identity and direct links">
                <button
                  type="button"
                  className="strip-item nameplate-identity"
                  aria-pressed={panelOpen && activeObject === 'about-overview'}
                  onClick={() => selectObject('about-overview')}
                >
                  DHRUV KITHANY — CS · STATS · MATH, UW–MADISON &apos;27
                </button>
                <button
                  type="button"
                  className="strip-item"
                  aria-pressed={panelOpen && activeObject === 'resume-clipboard'}
                  onClick={() => selectObject('resume-clipboard')}
                >
                  RESUME
                </button>
                <button
                  type="button"
                  className="strip-item"
                  aria-pressed={copiedEmail}
                  onClick={copyQuickEmail}
                >
                  {copiedEmail ? 'EMAIL · COPIED' : 'EMAIL'}
                </button>
                <a
                  className="strip-item"
                  href={CONTACT.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GITHUB ↗
                </a>
                <a
                  className="strip-item"
                  href={CONTACT.links[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LINKEDIN ↗
                </a>
              </div>
            </>
          )}

          <ContentsIndex />

          {!hintDismissed && !seated && !panelOpen && !contentsOpen && (
            <div className="idle-hint" aria-hidden="true">
              DRAG TO ORBIT · CLICK BENCH OR START GUIDED TOUR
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
