import { useLabStore } from '../store/useLabStore';

export function ZoomControls() {
  const requestZoom = useLabStore((s) => s.requestZoom);
  const resetView = useLabStore((s) => s.resetView);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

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
      <button
        type="button"
        className="zoom-btn"
        onClick={resetView}
        aria-label="Reset camera to lab overview"
        title="Reset view"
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
