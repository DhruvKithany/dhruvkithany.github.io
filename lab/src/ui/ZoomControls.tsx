import { useLabStore } from '../store/useLabStore';

export function ZoomControls() {
  const requestZoom = useLabStore((s) => s.requestZoom);
  const resetView = useLabStore((s) => s.resetView);
  const seated = useLabStore((s) => s.seated);

  if (seated) return null;

  return (
    <div className="zoom-controls" aria-label="Camera zoom and reset">
      <button
        type="button"
        className="zoom-btn"
        onClick={resetView}
        aria-label="Reset camera to lab overview"
        title="Reset view"
      >
        ↺
      </button>
      <button
        type="button"
        className="zoom-btn"
        onClick={() => requestZoom(-1)}
        aria-label="Zoom in"
        title="Zoom in"
      >
        +
      </button>
      <button
        type="button"
        className="zoom-btn"
        onClick={() => requestZoom(1)}
        aria-label="Zoom out"
        title="Zoom out"
      >
        −
      </button>
    </div>
  );
}
