import { useEffect, useState } from 'react';
import { PHASE1_COUNTS } from '../content/phase1Data';
import { SITE } from '../content/site';
import { useLabStore } from '../store/useLabStore';

const BOOT_LINES = [
  '$ ./enter_lab --user visitor',
  'mounting benches: cs, statistics, mathematics ... ok',
  `loading notebooks (${PHASE1_COUNTS.notebooks}) ... ok`,
  `loading prototypes (${PHASE1_COUNTS.prototypes}) ... ok`,
  `loading reading journal (${PHASE1_COUNTS.reflections}) ... ok`,
  'calibrating plotter ... ok',
];

export function Loader() {
  const entered = useLabStore((s) => s.entered);
  const setEntered = useLabStore((s) => s.setEntered);
  const [visibleLines, setVisibleLines] = useState(0);
  const [exiting, setExiting] = useState(false);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reducedMotion) {
      setVisibleLines(BOOT_LINES.length);
      return;
    }
    if (visibleLines >= BOOT_LINES.length) return;
    const t = setTimeout(() => setVisibleLines((v) => v + 1), 150);
    return () => clearTimeout(t);
  }, [visibleLines, reducedMotion]);

  const ready = visibleLines >= BOOT_LINES.length;
  const pct = Math.round((visibleLines / BOOT_LINES.length) * 100);

  const handleEnter = () => {
    if (!ready || exiting) return;
    if (reducedMotion) {
      setEntered(true);
      return;
    }
    setExiting(true);
    setTimeout(() => setEntered(true), 360);
  };

  useEffect(() => {
    if (entered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && ready) {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entered, ready]);

  if (entered) return null;

  return (
    <div className={`loader-screen ${exiting ? 'exiting' : ''}`}>
      <div className="loader-box">
        {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
          <div key={i} className={`loader-line ${line.endsWith('ok') ? 'ok' : ''}`}>
            {line}
          </div>
        ))}

        <div className="loader-progress-row">
          <div className="loader-bar-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="loader-bar-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="loader-pct">{pct}%</span>
        </div>

        {ready && (
          <button
            type="button"
            className="loader-enter-btn"
            onClick={handleEnter}
            aria-label="Dhruv Kithany's research lab — press Enter to start"
          >
            <span className="cursor-block" aria-hidden="true" />
            <span>Press Enter to enter the lab</span>
          </button>
        )}
      </div>

      <a
        className="loader-classic-link"
        href={SITE.classicViewUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Classic view ↗
      </a>
    </div>
  );
}
