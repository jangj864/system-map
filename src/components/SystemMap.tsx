import { useState } from "react";
import type { MapNode } from "../systemMapData";
import { MapNetwork } from "./MapNetwork";
import { MapToolbar } from "./MapToolbar";

export function SystemMap() {
  const [selected, setSelected] = useState<MapNode | null>(null);

  return (
    <div className="map-app">
      <MapToolbar />
      <main className="map-workspace" aria-label="Full network">
        <MapNetwork selected={selected} onSelect={setSelected} />
      </main>
    </div>
  );
}
