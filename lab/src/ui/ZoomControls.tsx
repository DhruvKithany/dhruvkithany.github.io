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

  return (
    <div className="zoom-controls" aria-label="Camera zoom and reset">
      {inSection && (
        <button
          type="button"
          className="zoom-btn zoom-btn-text"
          onClick={resetSectionView}
          aria-label="Re-center section framing"
          title="Re-center active section"
        >
          FRAME
        </button>
      )}
      <button
        type="button"
        className="zoom-btn zoom-btn-text"
        onClick={resetView}
        aria-label="Reset camera to lab overview"
        title="Return to Lab overview"
      >
        RESET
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
