import { useEffect, useRef, useState } from "react";
import paperLifecycleIllustration from "../assets/paper-lifecycle-illustration.png";
import { branchRoots } from "../map/model";
import type { MapNode } from "../systemMapData";
import { MapDirectory } from "./MapDirectory";
import { MapNetwork } from "./MapNetwork";
import { MapOverview } from "./MapOverview";
import { MapToolbar, type MapMode } from "./MapToolbar";

export function SystemMap() {
  const [mode, setMode] = useState<MapMode>("overview");
  const [selected, setSelected] = useState<MapNode | null>(null);
  const networkRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mode === "network" && document.activeElement === document.body) {
      networkRef.current?.focus({ preventScroll: true });
    }
  }, [mode]);

  function changeMode(nextMode: MapMode) {
    if (nextMode === mode) return;
    setSelected(null);
    setMode(nextMode);
  }

  function exploreBranch(node: MapNode) {
    setSelected(node);
    setMode("network");
  }

  if (mode === "network") {
    return (
      <div className="map-app map-app--network">
        <MapToolbar mode={mode} onModeChange={changeMode} />
        <main
          className="map-network-workspace"
          aria-label="Full network"
          tabIndex={-1}
          ref={networkRef}
        >
          <MapNetwork selected={selected} onSelect={setSelected} />
        </main>
      </div>
    );
  }

  return (
    <div className="map-app">
      <MapToolbar mode={mode} onModeChange={changeMode} />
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
          <MapDirectory onSelect={exploreBranch} />
          <section className="map-board" aria-labelledby="board-title">
            <header className="map-board-header">
              <div>
                <h2 id="board-title">System overview</h2>
                <p>Select a branch to explore it in the full network.</p>
              </div>
              <span className="map-board-count">{branchRoots.length} branches</span>
            </header>
            <MapOverview onSelect={exploreBranch} />
          </section>
        </div>
      </main>
    </div>
  );
}
