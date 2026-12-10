export type MapMode = "overview" | "network";

type MapToolbarProps = {
  mode: MapMode;
  onModeChange: (mode: MapMode) => void;
};

export function MapToolbar({ mode, onModeChange }: MapToolbarProps) {
  return (
    <header className="map-masthead">
      <div className="map-masthead-inner">
        <div className="map-identity">
          <span className="map-identity-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="m4 9 8-4 8 4-8 4-8-4Zm0 4 8 4 8-4M4 17l8 4 8-4" />
            </svg>
          </span>
          <span>Paper System Map</span>
        </div>
        <div className="map-mode" role="group" aria-label="Map view">
          <button
            type="button"
            aria-pressed={mode === "overview"}
            onClick={() => onModeChange("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            aria-pressed={mode === "network"}
            onClick={() => onModeChange("network")}
          >
            Full network
          </button>
        </div>
      </div>
    </header>
  );
}
