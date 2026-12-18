import { useCallback, useEffect, useState } from 'react';
import { ROLES } from '../content/roles';
import { RESEARCH_LABS } from '../content/research';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { CONTACT } from '../content/contact';
import { SITE } from '../content/site';
import { useLabStore } from '../store/useLabStore';
import { EnvironmentCapabilities } from '../utils/capabilities';

export function Loader({ caps }: { caps: EnvironmentCapabilities }) {
  const entered = useLabStore((s) => s.entered);
  const loaderForced = useLabStore((s) => s.loaderForced);
  const setEntered = useLabStore((s) => s.setEntered);
  const applyHash = useLabStore((s) => s.applyHash);
  const [exiting, setExiting] = useState(false);

  const isGateActive = Boolean(caps.gateReason);

  // Auto-enter on cold initial boot with deep link
  useEffect(() => {
    if (caps.webglAvailable && !loaderForced && typeof window !== 'undefined' && window.location.hash.length > 2) {
      applyHash(window.location.hash);
      setEntered(true);
    }
  }, [applyHash, setEntered, caps.webglAvailable, loaderForced]);

  // Identity Pass: single minimal lab boot line — auto-enters cleanly without a Milan Enter-keycap gate
  useEffect(() => {
    if (caps.webglAvailable && !isGateActive && !entered) {
      const delay = caps.prefersReducedMotion ? 450 : 650;
      const t = window.setTimeout(() => setEntered(true), delay);
      return () => window.clearTimeout(t);
    }
  }, [caps.webglAvailable, caps.prefersReducedMotion, isGateActive, entered, setEntered]);

  const handleEnter = useCallback(() => {
    if (exiting || !caps.webglAvailable) return;
    if (caps.prefersReducedMotion) {
      setEntered(true);
      return;
    }
    setExiting(true);
    setTimeout(() => setEntered(true), 200);
  }, [exiting, caps.webglAvailable, caps.prefersReducedMotion, setEntered]);

  useEffect(() => {
    if (entered || !caps.webglAvailable) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entered, caps.webglAvailable, handleEnter]);

  if (entered) return null;

  return (
    <main
      className={`loader-screen ${exiting ? 'exiting' : ''}`}
      aria-label="The Lab initialization"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a, button')) return;
        if (caps.webglAvailable) handleEnter();
      }}
    >
      <div className="loader-box">
        <div className="loader-brand">
          <div className="loader-eyebrow">THE LAB — DHRUV KITHANY</div>
          <h1 className="loader-title">The Lab</h1>
          <p className="loader-sub">
            A working lab for computer science, statistics, and mathematics.
          </p>
        </div>

        {isGateActive ? (
          <div className="loader-gate-section" role="region" aria-label="Fallback options">
            <div className="loader-role-line">
              UW–Madison &apos;27 · B.S. CS, Statistics &amp; Mathematics · {RESEARCH_LABS.length} research labs
            </div>
            <p className="gate-reason">{caps.gateReason}</p>
            <div className="ledger-actions">
              {caps.webglAvailable && (
                <button
                  type="button"
                  className="ledger-action-row ledger-action-primary loader-enter-btn"
                  onClick={handleEnter}
                >
                  <span className="ledger-row-num">01</span>
                  <span className="ledger-row-label">Enter The Lab</span>
                  <span className="ledger-row-arrow" aria-hidden="true">→</span>
                </button>
              )}
              <a className="ledger-action-row" href={SITE.classicViewUrl}>
                <span className="ledger-row-num">{caps.webglAvailable ? '02' : '01'}</span>
                <span className="ledger-row-label">Classic Site</span>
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
          <div className="loader-reduced-single">
            {`${RESEARCH_LABS.length} labs · ${ROLES.length} appointments · ${PROJECTS.length} case studies · ${REFLECTIONS.length} reflections`}
          </div>
        )}
      </div>
    </main>
  );
}
