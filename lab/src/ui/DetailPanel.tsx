import { useEffect } from 'react';
import { PHASE1_PANELS } from '../content/phase1Data';
import { ACCENTS } from '../content/site';
import { useLabStore } from '../store/useLabStore';

export function DetailPanel() {
  const panelOpen = useLabStore((s) => s.panelOpen);
  const activeObject = useLabStore((s) => s.activeObject);
  const closePanel = useLabStore((s) => s.closePanel);
  const nextObject = useLabStore((s) => s.nextObject);
  const prevObject = useLabStore((s) => s.prevObject);
  const seated = useLabStore((s) => s.seated);
  const standUp = useLabStore((s) => s.standUp);
  const lightingPreset = useLabStore((s) => s.lightingPreset);
  const toggleLighting = useLabStore((s) => s.toggleLighting);
  const cameraPreset = useLabStore((s) => s.cameraPreset);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (seated) {
          standUp();
        } else if (panelOpen) {
          closePanel();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [seated, panelOpen, standUp, closePanel]);

  if (seated) {
    return (
      <button type="button" className="seated-pill" onClick={standUp}>
        Press Escape to stand back up
      </button>
    );
  }

  const showLightingPill =
    (cameraPreset === 'math' || activeObject === 'wall-frames') && !panelOpen;

  if (!panelOpen || !activeObject) {
    return showLightingPill ? (
      <button
        type="button"
        className="lighting-pill"
        aria-pressed={lightingPreset === 'day'}
        onClick={toggleLighting}
      >
        {lightingPreset === 'night' ? 'Night shift' : 'Day shift'}
      </button>
    ) : null;
  }

  const data = PHASE1_PANELS[activeObject];
  const accent = ACCENTS[data.accent];

  return (
    <aside
      className="detail-panel"
      role="dialog"
      aria-label={data.heading}
      style={{ '--panel-accent': accent } as React.CSSProperties}
    >
      <div className="panel-top">
        <div>
          <div className="panel-eyebrow">{data.eyebrow}</div>
          <h2 className="panel-heading">{data.heading}</h2>
        </div>
        <button
          type="button"
          className="panel-close-btn"
          onClick={closePanel}
          aria-label="Close panel"
        >
          ×
        </button>
      </div>

      <div className="panel-scroll">
        <p>{data.body}</p>
        <p className="panel-note">{data.note}</p>
      </div>

      <div className="panel-footer">
        <button type="button" className="tour-btn" onClick={prevObject}>
          ← Prev object
        </button>
        <button type="button" className="tour-btn" onClick={nextObject}>
          Next object →
        </button>
      </div>
    </aside>
  );
}
