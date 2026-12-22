import { useLabStore } from '../store/useLabStore';

export function ZoomControls({ sceneBarClass = '' }: { sceneBarClass?: string }) {
  const requestZoom = useLabStore((s) => s.requestZoom);
  const resetView = useLabStore((s) => s.resetView);
  const resetSectionView = useLabStore((s) => s.resetSectionView);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const activeViewpoint = useLabStore((s) => s.activeViewpoint);
  const panelOpen = useLabStore((s) => s.panelOpen);
  const seated = useLabStore((s) => s.seated);

  if (seated || activeViewpoint) return null;

  const inSection = cameraPreset !== 'lab' || panelOpen;

  return (
    <div className={`zoom-cluster ${sceneBarClass}`} aria-label="Camera zoom and reset">
      {inSection && (
        <button
          type="button"
          className="zoom-text-btn"
          onClick={resetSectionView}
          aria-label="Re-center section framing"
          title="Re-center active section"
        >
          Frame
        </button>
      )}
      <button
        type="button"
        className="zoom-text-btn"
        onClick={resetView}
        aria-label="Reset camera to overview (keeps open panel)"
        title="Reset camera only"
      >
        Reset
      </button>
      <button
        type="button"
        className="zoom-step-btn"
        onClick={() => requestZoom(-1)}
        aria-label="Zoom in"
        title="Zoom in"
      >
        +
      </button>
      <button
        type="button"
        className="zoom-step-btn"
        onClick={() => requestZoom(1)}
        aria-label="Zoom out"
        title="Zoom out"
      >
        −
      </button>
    </div>
  );
}
