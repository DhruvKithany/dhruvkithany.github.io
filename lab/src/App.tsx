import { useEffect, useMemo, useRef, useState } from 'react';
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
import { CAMERA_PRESETS, RECRUITER_TOUR_ORDER, SITE, TOUR_ORDER } from './content/site';
import { useLabStore } from './store/useLabStore';
import { detectCapabilities } from './utils/capabilities';

export function App() {
  const entered = useLabStore((s) => s.entered);
  const loaderForced = useLabStore((s) => s.loaderForced);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const activeObject = useLabStore((s) => s.activeObject);
  const tourActive = useLabStore((s) => s.tourActive);
  const tourMode = useLabStore((s) => s.tourMode);
  const hintDismissed = useLabStore((s) => s.hintDismissed);
  const dismissHint = useLabStore((s) => s.dismissHint);
  const announcementText = useLabStore((s) => s.announcementText);
  const announce = useLabStore((s) => s.announce);
  const applyHash = useLabStore((s) => s.applyHash);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const labelsOn = useLabStore((s) => s.labelsOn);
  const toggleLabels = useLabStore((s) => s.toggleLabels);
  const seated = useLabStore((s) => s.seated);
  const toggleContents = useLabStore((s) => s.toggleContents);
  const startTour = useLabStore((s) => s.startTour);
  const endTour = useLabStore((s) => s.endTour);
  const selectObject = useLabStore((s) => s.selectObject);
  const selectPreset = useLabStore((s) => s.selectPreset);
  const hoveredTooltip = useLabStore((s) => s.hoveredTooltip);
  const setHoveredTooltip = useLabStore((s) => s.setHoveredTooltip);
  const contentsOpen = useLabStore((s) => s.contentsOpen);

  const caps = useMemo(() => detectCapabilities(), []);
  const [tabVisible, setTabVisible] = useState(
    typeof document !== 'undefined' ? document.visibilityState === 'visible' : true
  );
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastText, setToastText] = useState('');
  const cursorPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  const syncTooltipCoords = (cx: number, cy: number) => {
    const el = tooltipRef.current;
    if (!el) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Suppress personal-wall or canvas tooltips while cursor sits over an open drawer/index
    const overPanel = Array.from(document.querySelectorAll('.detail-panel, .contents-panel')).some((panelEl) => {
      const pr = panelEl.getBoundingClientRect();
      return pr.width > 0 && cx >= pr.left && cx <= pr.right && cy >= pr.top && cy <= pr.bottom;
    });
    if (overPanel) {
      el.style.display = 'none';
      return;
    }
    el.style.display = '';
    const tipW = el.offsetWidth || 220;
    const tipH = el.offsetHeight || 28;
    let x = Math.min(vw - tipW - 12, Math.max(12, cx + 12));
    let y = Math.max(76, Math.min(vh - tipH - 12, cy + 12));

    // Bug 2: Prevent tooltip from colliding with any visible hotspot label (min 8px clearance)
    const hotspots = document.querySelectorAll('.hotspot-specimen');
    for (let i = 0; i < hotspots.length; i++) {
      const r = hotspots[i].getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const overlapX = x < r.right + 8 && x + tipW > r.left - 8;
      const overlapY = y < r.bottom + 8 && y + tipH > r.top - 8;
      if (overlapX && overlapY) {
        const belowY = Math.round(r.bottom + 8);
        const aboveY = Math.round(r.top - tipH - 8);
        if (belowY + tipH <= vh - 12) y = belowY;
        else if (aboveY >= 76) y = aboveY;
        else {
          const rightX = Math.round(r.right + 8);
          if (rightX + tipW <= vw - 12) x = rightX;
        }
      }
    }
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
  };

  useEffect(() => {
    if (hoveredTooltip) {
      syncTooltipCoords(
        hoveredTooltip.x ?? cursorPosRef.current.x,
        hoveredTooltip.y ?? cursorPosRef.current.y
      );
    }
  }, [hoveredTooltip]);

  useEffect(() => {
    document.documentElement.setAttribute('data-shift', lightingPreset);
  }, [lightingPreset]);

  useEffect(() => {
    if (!entered || seated) return;
    const onNumKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tgt = e.target as HTMLElement | null;
      if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.isContentEditable)) return;
      if (e.key >= '1' && e.key <= String(CAMERA_PRESETS.length)) {
        const preset = CAMERA_PRESETS[Number(e.key) - 1];
        if (preset) {
          e.preventDefault();
          selectPreset(preset.key);
        }
      }
    };
    window.addEventListener('keydown', onNumKey);
    return () => window.removeEventListener('keydown', onNumKey);
  }, [entered, seated, selectPreset]);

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

  useEffect(() => {
    if (!announcementText) return;
    setToastText(announcementText);
    const id = window.setTimeout(() => setToastText(''), 2200);
    return () => window.clearTimeout(id);
  }, [announcementText]);

  const pauseCanvas = !tabVisible || (isMobileViewport && panelOpen);
  const activeTourOrder = tourMode === 'recruiter' ? RECRUITER_TOUR_ORDER : TOUR_ORDER;
  const tourStep =
    activeObject && activeTourOrder.includes(activeObject)
      ? activeTourOrder.indexOf(activeObject) + 1
      : 1;

  const copyQuickEmail = () => {
    navigator.clipboard?.writeText(CONTACT.email).catch(() => {});
    setCopiedEmail(true);
    announce(`Copied email ${CONTACT.email}`);
    window.setTimeout(() => setCopiedEmail(false), 1600);
  };

  const isWidePanel = panelOpen && activeObject === 'resume-clipboard';
  const sceneBarClass = panelOpen ? (isWidePanel ? 'panel-wide' : 'panel-open') : '';

  return (
    <>
      <a href="#main-nav" className="skip-link">
        Skip to navigation
      </a>

      {!entered && <Loader caps={caps} />}

      {entered && (
        <>
          {!seated && (
            <>
              <header id="main-nav" className={`top-plate ${sceneBarClass}`} aria-label="Portfolio navigation and identity">
                <button
                  type="button"
                  className="plate-identity"
                  onClick={() => selectObject('about-overview')}
                  title="About Dhruv Kithany"
                >
                  <span className="plate-name">The Lab — Dhruv Kithany</span>
                  <span className="plate-sub">CS · Stats · Math — Research &amp; Systems Portfolio</span>
                </button>

                <nav className="plate-group plate-nav-group" aria-label="Primary navigation">
                  <button
                    type="button"
                    className={`plate-item ${contentsOpen ? 'is-active' : ''}`}
                    aria-expanded={contentsOpen}
                    aria-pressed={contentsOpen}
                    onClick={toggleContents}
                  >
                    Lab Index
                  </button>
                  <button
                    type="button"
                    className={`plate-item ${panelOpen && activeObject === 'cs-rack' ? 'is-active' : ''}`}
                    aria-pressed={panelOpen && activeObject === 'cs-rack'}
                    onClick={() => selectObject('cs-rack')}
                  >
                    Skills
                  </button>
                  <button
                    type="button"
                    className={`plate-item plate-tour-btn ${tourActive ? 'is-active' : ''}`}
                    aria-pressed={tourActive}
                    onClick={() => (tourActive ? endTour() : startTour('recruiter'))}
                    title={tourActive ? 'Exit recruiter tour' : '5-stop recruiter tour (Experience, Research, Projects, Skills, Contact)'}
                  >
                    {tourActive
                      ? `Tour ${String(tourStep).padStart(2, '0')}/${String(activeTourOrder.length).padStart(2, '0')}`
                      : 'Recruiter Tour'}
                  </button>
                </nav>

                <div className="plate-group plate-links-group" aria-label="Recruiter quick links">
                  <button
                    type="button"
                    className="plate-item plate-item-primary"
                    title="Resume — PDF"
                    aria-pressed={panelOpen && activeObject === 'resume-clipboard'}
                    onClick={() => selectObject('resume-clipboard')}
                    onPointerEnter={(e) => {
                      cursorPosRef.current = { x: e.clientX, y: e.clientY };
                      setHoveredTooltip({ text: 'Resume — PDF', x: e.clientX, y: Math.max(76, e.clientY + 12) });
                    }}
                    onPointerLeave={() => setHoveredTooltip(null)}
                    onFocus={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      setHoveredTooltip({ text: 'Resume — PDF', x: r.left, y: Math.max(76, r.bottom + 8) });
                    }}
                    onBlur={() => setHoveredTooltip(null)}
                  >
                    Resume
                  </button>
                  <button
                    type="button"
                    className="plate-item"
                    aria-pressed={copiedEmail}
                    onClick={copyQuickEmail}
                  >
                    {copiedEmail ? 'Copied ✓' : 'Email'}
                  </button>
                  <a
                    className="plate-item"
                    href={CONTACT.links[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                  <a
                    className="plate-item"
                    href={CONTACT.links[1].href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    className="plate-item"
                    href={SITE.classicViewUrl}
                    title="Return to Classic 2D portfolio site"
                  >
                    Classic Site
                  </a>
                </div>
              </header>
            </>
          )}

          {toastText && !seated && (
            <div
              className={`status-toast ${sceneBarClass} ${contentsOpen ? 'contents-open' : ''}`}
              role="status"
              aria-hidden="true"
            >
              {toastText}
            </div>
          )}

          <ContentsIndex />
          <DetailPanel />

          {!seated && !panelOpen && !contentsOpen && (
            <aside className="ledger-plaque" aria-label="Recruiter summary plaque">
              <span className="plaque-corner plaque-tl" aria-hidden="true" />
              <span className="plaque-corner plaque-tr" aria-hidden="true" />
              <span className="plaque-corner plaque-bl" aria-hidden="true" />
              <span className="plaque-corner plaque-br" aria-hidden="true" />
              <div className="plaque-row0">
                <span>ENTRY 00 — RECRUITER</span>
                <span>DEC 2027</span>
              </div>
              <div className="plaque-headline">Summer 2027 — SWE / ML internships</div>
              <div className="plaque-ruled">
                <span className="plaque-key">UW–Madison</span>
                <span className="plaque-dots" aria-hidden="true" />
                <span className="plaque-val">CS · Statistics · Mathematics</span>
              </div>
              <div className="plaque-ruled">
                <span className="plaque-key">Federated Hermes RAG</span>
                <span className="plaque-dots" aria-hidden="true" />
                <span className="plaque-val">AEPO · IDiA</span>
              </div>
              <div className="plaque-actions">
                <button
                  type="button"
                  className="plaque-act"
                  onClick={() => selectObject('resume-clipboard')}
                >
                  Resume PDF →
                </button>
                <button
                  type="button"
                  className="plaque-act"
                  onClick={() => selectObject('projects-table', 'siris')}
                >
                  SIRIS Case →
                </button>
                <button
                  type="button"
                  className="plaque-act"
                  onClick={() => startTour('recruiter')}
                >
                  Tour →
                </button>
              </div>
            </aside>
          )}

          {!seated && (
            <div
              className="view-cluster"
              role="group"
              aria-label="Lab display toggle"
            >
              <button
                type="button"
                className={`lamp-toggle lamp-text-only ${labelsOn ? 'is-on' : ''}`}
                aria-pressed={labelsOn}
                onClick={toggleLabels}
              >
                Labels
              </button>
            </div>
          )}

          {!hintDismissed && !seated && !panelOpen && !contentsOpen && (
            <div className="idle-hint" aria-hidden="true">
              Drag to orbit · Click any object or start Recruiter Tour
            </div>
          )}

          <PresetNav sceneBarClass={sceneBarClass} />
          <ZoomControls sceneBarClass={sceneBarClass} />

          {hoveredTooltip && (
            <div
              ref={tooltipRef}
              className="hover-tooltip cursor-tooltip"
              style={{
                left: Math.min(
                  (typeof window !== 'undefined' ? window.innerWidth : 1708) - 270,
                  Math.max(12, (hoveredTooltip.x ?? cursorPosRef.current.x) + 12)
                ),
                top: Math.max(
                  76,
                  Math.min(
                    (typeof window !== 'undefined' ? window.innerHeight : 1080) - 42,
                    (hoveredTooltip.y ?? cursorPosRef.current.y) + 12
                  )
                ),
              }}
            >
              {hoveredTooltip.text}
            </div>
          )}
        </>
      )}

      {caps.webglAvailable && (
        <div
          className="lab-canvas-wrap"
          onPointerMove={(e) => {
            cursorPosRef.current = { x: e.clientX, y: e.clientY };
            if (hoveredTooltip && hoveredTooltip.x === undefined) {
              syncTooltipCoords(e.clientX, e.clientY);
            }
          }}
        >
          <Canvas
            shadows="soft"
            dpr={[1, 1.5]}
            frameloop={pauseCanvas ? 'demand' : 'always'}
            gl={{
              alpha: true,
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.15,
              outputColorSpace: THREE.SRGBColorSpace,
            }}
            camera={{ position: [5.45, 4.3, 5.75], fov: 42, near: 0.1, far: 100 }}
            aria-label="The Lab — interactive 3D research workspace. Drag to rotate, scroll to zoom, or use Lab Index to explore."
          >
            <LabScene />
          </Canvas>
        </div>
      )}

      <div className="sr-only" aria-live="polite">
        {announcementText}
      </div>

      <AccessibleOutline />
    </>
  );
}
