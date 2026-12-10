import { useEffect, useState } from "react";
import paperLifecycleIllustration from "../assets/paper-lifecycle-illustration.png";
import { branchRoots } from "../map/model";
import type { MapNode } from "../systemMapData";
import { MapDirectory } from "./MapDirectory";
import { MapNetwork } from "./MapNetwork";
import { MapOverview } from "./MapOverview";
import { MapToolbar, type MapMode } from "./MapToolbar";
import { NodeDetails } from "./NodeDetails";

export function SystemMap() {
  const [mode, setMode] = useState<MapMode>("overview");
  const [selected, setSelected] = useState<MapNode | null>(null);

  useEffect(() => {
    if (!selected) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const activeBranch = selected && branchRoots.find((branch) => branch.branch === selected.branch);

  return (
    <div className="map-app">
      <MapToolbar mode={mode} onModeChange={setMode} />
      <main className="map-main">
        <header className="map-hero">
          <div className="map-hero-copy">
            <p className="map-eyebrow">Paper lifecycle study</p>
            <h1>DIY Recycled Paper</h1>
            <p className="map-hero-description">
              Follow everyday paper waste through collection, remaking, and reuse.
            </p>
          </div>
          <div className="map-hero-visual" aria-hidden="true">
            <img
              src={paperLifecycleIllustration}
              alt=""
              width="1100"
              height="440"
              fetchPriority="high"
            />
          </div>
        </header>

        <div className="map-workspace">
          <MapDirectory activeBranchId={activeBranch?.id} onSelect={setSelected} />
          <section className="map-board" aria-labelledby="board-title">
            <header className="map-board-header">
              <div>
                <h2 id="board-title">{mode === "overview" ? "System overview" : "Full network"}</h2>
                <p>
                  {mode === "overview"
                    ? "Select a branch to explore its materials, processes, and outcomes."
                    : "Drag to pan, zoom to inspect, and select a node to trace its connections."}
                </p>
              </div>
              <span className="map-board-count">{branchRoots.length} branches</span>
            </header>
            {mode === "overview" ? (
              <MapOverview onSelect={setSelected} selectedId={activeBranch?.id} />
            ) : (
              <MapNetwork selected={selected} onSelect={setSelected} />
            )}
          </section>
        </div>
      </main>
      {selected && (
        <NodeDetails
          node={selected}
          onClose={() => setSelected(null)}
          onSelect={setSelected}
          onShowNetwork={mode === "overview" ? () => setMode("network") : undefined}
        />
      )}
    </div>
  );
}
