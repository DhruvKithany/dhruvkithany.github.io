import { useCallback, useEffect, useState } from 'react';
import { ROLES } from '../content/roles';
import { PROJECTS } from '../content/projects';
import { REFLECTIONS } from '../content/reflections';
import { CONTACT } from '../content/contact';
import { SITE } from '../content/site';
import { useLabStore } from '../store/useLabStore';
import { EnvironmentCapabilities } from '../utils/capabilities';

const BOOT_LINES = [
  '$ ./enter_lab --user visitor',
  'mounting benches: cs, statistics, mathematics ... ok',
  `loading notebooks (${ROLES.length}) ... ok`,
  `loading prototypes (${PROJECTS.length}) ... ok`,
  `loading reading journal (${REFLECTIONS.length}) ... ok`,
  'calibrating plotter ... ok',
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
    if (caps.prefersReducedMotion || isGateActive) {
      setVisibleLines(BOOT_LINES.length);
      return;
    }
    if (visibleLines >= BOOT_LINES.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 130);
    return () => clearTimeout(t);
  }, [visibleLines, caps.prefersReducedMotion, isGateActive]);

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
          <div className="loader-eyebrow">// DHRUV KITHANY · CS · STATS · MATH (DEC 2027)</div>
          <h1 className="loader-title">Research Lab</h1>
        </div>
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
          <div className="gate-card" role="region" aria-label="Fallback options">
            <div className="gate-role-line">
              UW–MADISON &apos;27 · B.S. CS, STATISTICS &amp; MATHEMATICS · SYSTEMS &amp; ML RESEARCHER
            </div>
            <p className="gate-reason">{caps.gateReason}</p>
            <div className="gate-links">
              <a className="gate-primary-link" href={SITE.classicViewUrl}>
                CLASSIC VIEW ↗
              </a>
              <a
                className="gate-secondary-link"
                href={SITE.resumeLocalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                RESUME PDF ↗
              </a>
              <a className="gate-secondary-link" href={`mailto:${CONTACT.email}`}>
                {CONTACT.email.toUpperCase()}
              </a>
            </div>
            {caps.webglAvailable && (
              <button
                type="button"
                className="loader-enter-btn"
                onClick={handleEnter}
                aria-label="Dhruv Kithany's research lab — press Enter to start"
              >
                <span className="cursor-block" aria-hidden="true" />
                <span>PRESS ENTER TO ENTER LAB</span>
              </button>
            )}
          </div>
        ) : (
          <div className="loader-actions-row">
            {ready ? (
              <button
                type="button"
                className="loader-enter-btn"
                onClick={handleEnter}
                aria-label="Dhruv Kithany's research lab — press Enter to start"
              >
                <span className="cursor-block" aria-hidden="true" />
                <span>PRESS ENTER TO ENTER LAB</span>
              </button>
            ) : (
              <span className="loader-pct" aria-live="polite">
                INITIALIZING 3D LAB…
              </span>
            )}
            <a className="loader-inline-classic" href={SITE.classicViewUrl}>
              CLASSIC VIEW ↗
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
