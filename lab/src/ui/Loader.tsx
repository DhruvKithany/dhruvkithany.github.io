import { useCallback, useEffect, useState } from 'react';
import { ROLES } from '../content/roles';
import { RESEARCH_LABS } from '../content/research';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { CONTACT } from '../content/contact';
import { SITE } from '../content/site';
import { useLabStore } from '../store/useLabStore';
import { EnvironmentCapabilities } from '../utils/capabilities';

const BOOT_LINES = [
  '$ ./enter_lab --user visitor',
  'mounting benches: cs, statistics, mathematics ... ok',
  `loading research labs (${RESEARCH_LABS.length}) ... ok`,
  `loading experience notebooks (${ROLES.length}) ... ok`,
  `loading prototypes (${PROJECTS.length}) ... ok`,
  `loading reading journal (${REFLECTIONS.length}) ... ok`,
];

export function Loader({ caps }: { caps: EnvironmentCapabilities }) {
  const entered = useLabStore((s) => s.entered);
  const loaderForced = useLabStore((s) => s.loaderForced);
  const setEntered = useLabStore((s) => s.setEntered);
  const applyHash = useLabStore((s) => s.applyHash);
  const [visibleLines, setVisibleLines] = useState(0);
  const [exiting, setExiting] = useState(false);

  const isGateActive = Boolean(caps.gateReason);

  // Auto-enter only on cold initial boot with deep link, never overriding an explicit BOOT replay
  useEffect(() => {
    if (caps.webglAvailable && !loaderForced && typeof window !== 'undefined' && window.location.hash.length > 2) {
      applyHash(window.location.hash);
      setEntered(true);
    }
  }, [applyHash, setEntered, caps.webglAvailable, loaderForced]);

  useEffect(() => {
    if (caps.prefersReducedMotion && !isGateActive && !entered) {
      setVisibleLines(BOOT_LINES.length);
      const t = window.setTimeout(() => setEntered(true), 600);
      return () => window.clearTimeout(t);
    }
    if (isGateActive) {
      setVisibleLines(BOOT_LINES.length);
      return;
    }
    if (visibleLines >= BOOT_LINES.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 130);
    return () => clearTimeout(t);
  }, [visibleLines, caps.prefersReducedMotion, isGateActive, entered, setEntered]);

  const ready = visibleLines >= BOOT_LINES.length;
  const pct = Math.round((visibleLines / BOOT_LINES.length) * 100);

  const handleEnter = useCallback(() => {
    if (!ready || exiting || !caps.webglAvailable) return;
    if (caps.prefersReducedMotion) {
      setEntered(true);
      return;
    }
    setExiting(true);
    setTimeout(() => setEntered(true), 280);
  }, [ready, exiting, caps.webglAvailable, caps.prefersReducedMotion, setEntered]);

  // QA #9: Enter key works in EVERY loader state once ready (desktop, narrow mobile, reduced motion)
  useEffect(() => {
    if (entered || !caps.webglAvailable) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && ready) {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entered, ready, caps.webglAvailable, handleEnter]);

  if (entered) return null;

  return (
    <main
      className={`loader-screen ${exiting ? 'exiting' : ''}`}
      aria-label="Lab entry loader"
      onClick={(e) => {
        // QA #9: Clicking loader background enters when ready (unless clicking a link/button)
        if ((e.target as HTMLElement).closest('a, button')) return;
        handleEnter();
      }}
    >
      <div className="loader-box">
        <div className="loader-brand">
          <div className="loader-eyebrow">DHRUV KITHANY — CS · STATS · MATH (DEC 2027)</div>
          <h1 className="loader-title">Research Lab</h1>
        </div>
        {caps.prefersReducedMotion && !isGateActive ? (
          <>
            <button
              type="button"
              className="loader-reduced-single loader-enter-btn"
              onClick={handleEnter}
              aria-label="Enter Research Lab"
            >
              {`${RESEARCH_LABS.length} labs · ${ROLES.length} roles · ${PROJECTS.length} projects · ${REFLECTIONS.length} books — Enter`}
            </button>
          </>
        ) : (
          <>
            {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
              <div key={i} className={`loader-line ${line.endsWith('ok') ? 'ok' : ''}`}>
                {line}
              </div>
            ))}

            <div className="loader-progress-row">
              <div
                className="loader-bar-track"
                role="progressbar"
                aria-label="Asset loading progress"
                aria-valuenow={pct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="loader-bar-fill" style={{ width: `${pct}%` }} />
              </div>
              <span className="loader-pct">{pct}%</span>
            </div>

            {isGateActive ? (
              <div className="loader-gate-section" role="region" aria-label="Fallback options">
                <div className="loader-role-line">
                  UW–Madison &apos;27 · B.S. CS, Statistics &amp; Mathematics · Systems &amp; ML Researcher
                </div>
                <p className="gate-reason">{caps.gateReason}</p>
                <div className="ledger-actions">
                  {caps.webglAvailable && (
                    <button
                      type="button"
                      className="ledger-action-row ledger-action-primary loader-enter-btn"
                      onClick={handleEnter}
                      aria-label="Dhruv Kithany's research lab — press Enter to start"
                    >
                      <span className="ledger-row-num">01</span>
                      <span className="ledger-row-label">Enter Research Lab</span>
                      <span className="ledger-row-arrow" aria-hidden="true">→</span>
                    </button>
                  )}
                  <a className="ledger-action-row" href={SITE.classicViewUrl}>
                    <span className="ledger-row-num">{caps.webglAvailable ? '02' : '01'}</span>
                    <span className="ledger-row-label">Classic 2D portfolio</span>
                    <span className="ledger-row-arrow" aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="ledger-action-row"
                    href={SITE.resumeLocalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="ledger-row-num">{caps.webglAvailable ? '03' : '02'}</span>
                    <span className="ledger-row-label">Resume PDF</span>
                    <span className="ledger-row-arrow" aria-hidden="true">↗</span>
                  </a>
                  <a className="ledger-action-row" href={`mailto:${CONTACT.email}`}>
                    <span className="ledger-row-num">{caps.webglAvailable ? '04' : '03'}</span>
                    <span className="ledger-row-label">Email — {CONTACT.email}</span>
                    <span className="ledger-row-arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="ledger-actions">
                {ready ? (
                  <button
                    type="button"
                    className="ledger-action-row ledger-action-primary loader-enter-btn"
                    onClick={handleEnter}
                    aria-label="Dhruv Kithany's research lab — press Enter to start"
                  >
                    <span className="ledger-row-num">01</span>
                    <span className="ledger-row-label">Enter Research Lab</span>
                    <span className="ledger-row-arrow" aria-hidden="true">→</span>
                  </button>
                ) : (
                  <div className="loader-init-status" aria-live="polite">
                    Initializing 3D lab…
                  </div>
                )}
                <a className="ledger-action-row" href={SITE.classicViewUrl}>
                  <span className="ledger-row-num">02</span>
                  <span className="ledger-row-label">Classic 2D portfolio</span>
                  <span className="ledger-row-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
