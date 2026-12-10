import { useRef, useState } from "react";
import type { MapNode } from "../systemMapData";
import { MapNetwork } from "./MapNetwork";
import { MapToolbar, type MapMode } from "./MapToolbar";

export function SystemMap() {
  const [mode, setMode] = useState<MapMode>("network");
  const [selected, setSelected] = useState<MapNode | null>(null);
  const workspaceRef = useRef<HTMLElement>(null);
  const overview = mode === "overview";

  function changeMode(nextMode: MapMode) {
    if (nextMode === mode) return;
    setSelected(null);
    setMode(nextMode);
  }

  function selectNode(node: MapNode | null) {
    if (overview && node) {
      workspaceRef.current?.focus({ preventScroll: true });
      setSelected(node.kind === "concept" ? null : node);
      setMode("network");
      return;
    }

    setSelected(node);
  }

  return (
    <div className="map-app">
      <MapToolbar mode={mode} onModeChange={changeMode} />
      <main
        className="map-workspace"
        aria-label={overview ? "System overview" : "Full network"}
        tabIndex={-1}
        ref={workspaceRef}
      >
        <MapNetwork key={mode} overview={overview} selected={selected} onSelect={selectNode} />
      </main>
    </div>
  );
}
