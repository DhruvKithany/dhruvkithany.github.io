import { useLabStore } from '../store/useLabStore';

export function ZoomControls() {
  const requestZoom = useLabStore((s) => s.requestZoom);
  const resetView = useLabStore((s) => s.resetView);
  const resetSectionView = useLabStore((s) => s.resetSectionView);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  const inSection = cameraPreset !== 'lab' || panelOpen;

  const svgProps = {
    width: 15,
    height: 15,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  return (
    <div className="zoom-controls" aria-label="Camera zoom and reset">
      {inSection && (
        <button
          type="button"
          className="zoom-btn"
          onClick={resetSectionView}
          aria-label="Re-center section framing"
          title="Re-center section"
        >
          <svg {...svgProps}>
            <circle cx="12" cy="12" r="5" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          </svg>
        </button>
      )}
      <button
        type="button"
        className="zoom-btn"
        onClick={resetView}
        aria-label="Reset camera to lab overview"
        title="Return to Lab overview"
      >
        <svg {...svgProps}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
      </button>
      <button
        type="button"
        className="zoom-btn"
        onClick={() => requestZoom(-1)}
        aria-label="Zoom in"
        title="Zoom in"
      >
        <svg {...svgProps}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
      <button
        type="button"
        className="zoom-btn"
        onClick={() => requestZoom(1)}
        aria-label="Zoom out"
        title="Zoom out"
      >
        <svg {...svgProps}>
          <path d="M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
