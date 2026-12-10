import type { MapNode } from "../systemMapData";

export function NodeIcon({ node }: { node: MapNode }) {
  if (node.kind === "safety") {
    return (
      <g className="node-icon">
        <path d="M8 2 14 13H2Z" />
        <path d="M8 6v3.5M8 11.5h.01" />
      </g>
    );
  }

  switch (node.branch) {
    case "Food":
      return (
        <g className="node-icon">
          <path d="M3 7h10c0 3.6-2 6-5 6s-5-2.4-5-6Z" />
          <path d="M5 4.5h6M8 2.5v2" />
        </g>
      );
    case "Delivery":
      return (
        <g className="node-icon">
          <path d="m2.5 5 5.5-2.7L13.5 5v6L8 13.7 2.5 11Z" />
          <path d="m2.5 5 5.5 2.7L13.5 5M8 7.7v6" />
        </g>
      );
    case "Work":
      return (
        <g className="node-icon">
          <path d="M3.5 2h6l3 3v9h-9Z" />
          <path d="M9.5 2v3h3M5.5 8h5M5.5 11h5" />
        </g>
      );
    case "School":
      return (
        <g className="node-icon">
          <path d="M2 3.5c2.7-.6 4.5 0 6 1.4v9c-1.5-1.4-3.3-2-6-1.4ZM14 3.5c-2.7-.6-4.5 0-6 1.4v9c1.5-1.4 3.3-2 6-1.4Z" />
        </g>
      );
    case "Merchandise":
      return (
        <g className="node-icon">
          <path d="M2.5 2.5h7l4 4-7 7-4-4Z" />
          <circle cx="5.5" cy="5.5" r=".7" />
        </g>
      );
    case "Collection + Sorting":
      return (
        <g className="node-icon">
          <path d="M2.5 3h11L9.5 8v4.5l-3 1V8Z" />
        </g>
      );
    case "DIY Paper Recycling":
      return (
        <g className="node-icon">
          <path d="M4 5a5 5 0 0 1 8-1M10.5 2.5 12 4l-1.5 1.5M12 11a5 5 0 0 1-8 1M5.5 13.5 4 12l1.5-1.5" />
        </g>
      );
    case "Reuse + Applications":
      return (
        <g className="node-icon">
          <path d="M3 6.5h10L12 13H4L3 6.5Zm2.5 0 2.5-4 2.5 4M6.5 8.7v2m3-2v2" />
        </g>
      );
    case "Final Project":
      return (
        <g className="node-icon">
          <path d="M5.5 4h5l2.8 7H2.7l2.8-7ZM8 1.5V4m0 7v2m-3.3-.4L4 14m7.3-1.4.7 1.4" />
        </g>
      );
    case "Material Recirculation":
      return (
        <g className="node-icon">
          <path d="M3 7a5.5 5.5 0 0 1 9-3M10 2.5h2.5V5M13 9a5.5 5.5 0 0 1-9 3M6 13.5H3.5V11" />
        </g>
      );
    default:
      return (
        <g className="node-icon">
          <path d="M3.5 2.5h9v11h-9Z" />
          <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3.5" />
        </g>
      );
  }
}
