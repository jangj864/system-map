import { memo, type RefObject } from "react";
import type { MapEdge, MapNode } from "../systemMapData";
import { branchStyle, EDGE_COLORS, labelStartY, NODE_SIZE, splitLabel } from "../map/config";
import { categoryPath, flowPath } from "../map/layout";
import { MapIllustrations } from "../map/MapIllustrations";
import { nodeById } from "../map/model";
import { NodeIcon } from "../map/NodeIcon";
import type { ConnectionState, MapLayout } from "../map/types";

type MapSceneProps = {
  flowEdges: MapEdge[];
  activeId: string | null;
  selectedId: string | null;
  connectionState: ConnectionState;
  layout: MapLayout;
  width: number;
  height: number;
  viewportRef: RefObject<SVGGElement | null>;
  visibleIds: Set<string>;
  visibleNodes: MapNode[];
  onHover: (id: string | null) => void;
  onKeyboardFocus: (node: MapNode) => void;
  onSelect: (node: MapNode) => void;
};

function MapSceneComponent({
  flowEdges,
  activeId,
  selectedId,
  connectionState,
  layout,
  width,
  height,
  viewportRef,
  visibleIds,
  visibleNodes,
  onHover,
  onKeyboardFocus,
  onSelect,
}: MapSceneProps) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="group"
      aria-label="Interactive paper lifecycle network"
    >
      <MarkerDefinitions />
      <g ref={viewportRef}>
        {visibleNodes
          .filter((node) => node.parentId && visibleIds.has(node.parentId))
          .map((node) => {
            const parent = nodeById.get(node.parentId!);
            const parentPoint = parent ? layout.positions.get(parent.id) : undefined;
            const childPoint = layout.positions.get(node.id);
            if (!parent || !parentPoint || !childPoint) return null;

            const highlighted =
              activeId === node.id ||
              activeId === parent.id ||
              connectionState.hierarchy.has(node.id);

            return (
              <path
                key={`category-${node.id}`}
                d={categoryPath(parentPoint, childPoint)}
                className={`category-edge ${highlighted ? "highlighted" : ""}`}
                style={branchStyle(node.branch)}
              />
            );
          })}

        {flowEdges.map((edge, index) => {
          const sourcePoint = layout.positions.get(edge.source);
          const targetPoint = layout.positions.get(edge.target);
          if (!sourcePoint || !targetPoint) return null;

          const inUpstreamPath =
            (edge.target === activeId || connectionState.upstream.has(edge.target)) &&
            connectionState.upstream.has(edge.source);
          const inDownstreamPath =
            (edge.source === activeId || connectionState.downstream.has(edge.source)) &&
            connectionState.downstream.has(edge.target);
          const active =
            edge.source === activeId ||
            edge.target === activeId ||
            inUpstreamPath ||
            inDownstreamPath;

          return (
            <path
              key={`${edge.source}-${edge.target}-${index}`}
              d={flowPath(sourcePoint, targetPoint)}
              className={`flow-edge ${edge.system} ${edge.type} ${active ? "highlighted" : ""}`}
              markerEnd={`url(#arrow-${edge.type === "safety" ? "safety" : edge.system})`}
            />
          );
        })}

        <MapIllustrations layout={layout} visibleIds={visibleIds} />

        {visibleNodes.map((node) => {
          const point = layout.positions.get(node.id);
          if (!point) return null;

          const lines = splitLabel(node.label);
          const isActive = activeId === node.id;
          const isRelated =
            node.parentId === activeId ||
            connectionState.upstream.has(node.id) ||
            connectionState.downstream.has(node.id) ||
            connectionState.hierarchy.has(node.id);
          const isMuted = Boolean(activeId && !isActive && !isRelated && node.id !== "central");

          return (
            <g
              key={node.id}
              transform={`translate(${point.x} ${point.y})`}
              className={`map-node ${node.kind} ${isActive ? "active" : ""} ${isMuted ? "muted" : ""}`}
              style={branchStyle(node.branch)}
              role="button"
              tabIndex={0}
              aria-label={node.label}
              aria-description={node.description}
              aria-pressed={selectedId === node.id}
              onMouseEnter={() => onHover(node.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={(event) => {
                onHover(node.id);
                if (event.currentTarget.matches(":focus-visible")) onKeyboardFocus(node);
              }}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(node)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(node);
                }
              }}
            >
              <rect
                className="node-card"
                width={NODE_SIZE.width}
                height={NODE_SIZE.height}
                rx="10"
              />
              <rect
                className="node-focus-ring"
                width={NODE_SIZE.width}
                height={NODE_SIZE.height}
                rx="10"
              />
              <rect className="node-icon-background" x="12" y="21" width="34" height="34" rx="10" />
              <g transform="translate(19 28) scale(1.25)">
                <NodeIcon node={node} />
              </g>
              {lines.map((line, index) => (
                <text
                  className="node-label"
                  x="57"
                  y={labelStartY(lines.length) + index * 16}
                  key={`${line}-${index}`}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export const MapScene = memo(MapSceneComponent);

function MarkerDefinitions() {
  const markers = [
    { id: "existing", color: EDGE_COLORS.existing },
    { id: "circular", color: EDGE_COLORS.circular },
    { id: "safety", color: EDGE_COLORS.safety },
  ];

  return (
    <defs>
      {markers.map((marker) => (
        <marker
          id={`arrow-${marker.id}`}
          key={marker.id}
          viewBox="0 0 8 8"
          markerUnits="userSpaceOnUse"
          markerWidth="7"
          markerHeight="7"
          refX="7"
          refY="4"
          orient="auto"
        >
          <path d="M.75 1 7 4 .75 7Z" fill={marker.color} />
        </marker>
      ))}
    </defs>
  );
}
