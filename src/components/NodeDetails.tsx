import { branchStyle, HIDDEN_NODE_IDS } from "../map/config";
import { NodeSticker } from "../map/MapIllustrations";
import { childrenById, nodeById } from "../map/model";
import type { MapNode } from "../systemMapData";

type NodeDetailsProps = {
  node: MapNode;
  onClose: () => void;
  onSelect: (node: MapNode) => void;
  onShowNetwork?: () => void;
};

export function NodeDetails({ node, onClose, onSelect, onShowNetwork }: NodeDetailsProps) {
  const children = childrenById.get(node.id)?.filter((child) => !HIDDEN_NODE_IDS.has(child.id));
  const parent = node.parentId ? nodeById.get(node.parentId) : undefined;

  return (
    <aside className="detail-panel" aria-labelledby="detail-title" style={branchStyle(node.branch)}>
      <button type="button" className="detail-close" onClick={onClose} aria-label="Close details">
        ×
      </button>
      <div aria-live="polite">
        <div className="detail-illustration">
          <NodeSticker nodeId={node.id} />
        </div>
        <p className="map-eyebrow detail-branch">{node.branch}</p>
        <h2 id="detail-title">{node.label}</h2>
        <p className="detail-description">{node.description}</p>
        {node.intervention && (
          <div className="detail-intervention">
            <h3>Potential intervention</h3>
            <p>{node.intervention}</p>
          </div>
        )}
      </div>
      {children && children.length > 0 && (
        <div className="detail-children">
          <h3>{node.kind === "concept" ? "Branches" : "Explore this branch"}</h3>
          <ul>
            {children.map((child) => (
              <li key={child.id}>
                <button type="button" onClick={() => onSelect(child)}>
                  <span>{child.label}</span>
                  <span aria-hidden="true">›</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="detail-actions">
        {parent && parent.kind !== "concept" && (
          <button type="button" className="detail-back" onClick={() => onSelect(parent)}>
            <span aria-hidden="true">←</span> {parent.label}
          </button>
        )}
        {onShowNetwork && (
          <button type="button" className="detail-network" onClick={onShowNetwork}>
            View in network <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>
    </aside>
  );
}
