import type { MapEdge } from "../systemMapData";
import { getAncestors, nodeById } from "./model";
import type { ConnectionState } from "./types";

export const overviewEdges: MapEdge[] = [
  ...["food", "delivery", "work", "school", "merchandise"].map((source): MapEdge => ({
    source,
    target: "collection_sorting",
    type: "flow",
    system: "existing",
  })),
  ...[
    ["collection_sorting", "diy_recycling"],
    ["diy_recycling", "applications"],
    ["diy_recycling", "final_project"],
    ["applications", "recirculation"],
    ["final_project", "recirculation"],
    ["recirculation", "diy_recycling"],
  ].map(([source, target]): MapEdge => ({
    source,
    target,
    type: "flow",
    system: "circular",
  })),
];

export function traceOverviewConnections(activeId: string | null): ConnectionState {
  const upstream = new Set<string>();
  const downstream = new Set<string>();
  const node = activeId ? nodeById.get(activeId) : undefined;

  for (const edge of overviewEdges) {
    if (edge.target === activeId) upstream.add(edge.source);
    if (edge.source === activeId) downstream.add(edge.target);
  }

  return { upstream, downstream, hierarchy: node ? getAncestors(node) : new Set() };
}
