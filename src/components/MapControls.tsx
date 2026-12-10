type MapControlsProps = {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
};

export function MapControls({ scale, onZoomIn, onZoomOut, onReset }: MapControlsProps) {
  return (
    <div className="map-controls" role="group" aria-label="Network view controls">
      <button type="button" onClick={onZoomOut} aria-label="Zoom out" title="Zoom out">
        −
      </button>
      <output aria-label="Current zoom">{Math.round(scale * 100)}%</output>
      <button type="button" onClick={onZoomIn} aria-label="Zoom in" title="Zoom in">
        +
      </button>
      <button type="button" onClick={onReset} className="map-reset">
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="none">
          <path d="M2 8a6 6 0 1 1 1.8 4.3M2 8V4m0 4h4" />
        </svg>
        Reset
      </button>
    </div>
  );
}
