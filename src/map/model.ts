import { edges, nodes, type MapEdge, type MapNode } from "../systemMapData";
import { HIDDEN_NODE_IDS } from "./config";
import type { ConnectionState } from "./types";

export const nodeById = new Map(nodes.map((node) => [node.id, node]));
export const childrenById = new Map<string, MapNode[]>();

validateMapData();

for (const node of nodes) {
  if (!node.parentId) continue;
  const children = childrenById.get(node.parentId) ?? [];
  children.push(node);
  childrenById.set(node.parentId, children);
}

export const branchRoots = nodes.filter((node) => node.parentId === "central");

const incomingEdges = indexEdges("target");
const outgoingEdges = indexEdges("source");

function indexEdges(key: "source" | "target") {
  const index = new Map<string, MapEdge[]>();
  for (const edge of edges) {
    const list = index.get(edge[key]) ?? [];
    list.push(edge);
    index.set(edge[key], list);
  }
  return index;
}

function validateMapData() {
  if (nodeById.size !== nodes.length) {
    throw new Error("System map contains duplicate node IDs.");
  }

  for (const node of nodes) {
    if (node.parentId && !nodeById.has(node.parentId)) {
      throw new Error(`System map node "${node.id}" has an unknown parent "${node.parentId}".`);
    }
  }

  for (const edge of edges) {
    if (!nodeById.has(edge.source) || !nodeById.has(edge.target)) {
      throw new Error(
        `System map edge "${edge.source}" → "${edge.target}" references an unknown node.`,
      );
    }
  }
}

export function getVisibleNodes() {
  const visibleIds = new Set<string>(["central"]);

  function reveal(node: MapNode) {
    if (HIDDEN_NODE_IDS.has(node.id)) return;
    visibleIds.add(node.id);
    for (const child of childrenById.get(node.id) ?? []) reveal(child);
  }

  branchRoots.forEach(reveal);
  return nodes.filter((node) => visibleIds.has(node.id));
}

export function getAncestors(node: MapNode) {
  const result = new Set<string>();
  let current = node;

  while (current.parentId) {
    result.add(current.parentId);
    const parent = nodeById.get(current.parentId);
    if (!parent) break;
    current = parent;
  }

  return result;
}

export function traceConnections(activeId: string | null): ConnectionState {
  const upstream = new Set<string>();
  const downstream = new Set<string>();
  const activeNode = activeId ? nodeById.get(activeId) : undefined;

  if (activeId) {
    walkEdges(activeId, "upstream", upstream);
    walkEdges(activeId, "downstream", downstream);
    upstream.delete(activeId);
    downstream.delete(activeId);
  }

  return {
    upstream,
    downstream,
    hierarchy: activeNode ? getAncestors(activeNode) : new Set(),
  };
}

function walkEdges(start: string, direction: "upstream" | "downstream", visited: Set<string>) {
  const index = direction === "upstream" ? incomingEdges : outgoingEdges;
  for (const edge of index.get(start) ?? []) {
    const next = direction === "upstream" ? edge.source : edge.target;
    if (visited.has(next)) continue;
    visited.add(next);
    walkEdges(next, direction, visited);
  }
}
