import { branchStyle } from "../map/config";
import { branchRoots } from "../map/model";
import { NodeIcon } from "../map/NodeIcon";
import type { MapNode } from "../systemMapData";

const groups = [
  { label: "Sources", ids: ["food", "delivery", "work", "school", "merchandise"] },
  { label: "Processing", ids: ["collection_sorting", "diy_recycling"] },
  { label: "Outcomes", ids: ["applications", "final_project", "recirculation"] },
] as const;

type MapDirectoryProps = {
  activeBranchId?: string;
  onSelect: (node: MapNode) => void;
};

export function MapDirectory({ activeBranchId, onSelect }: MapDirectoryProps) {
  return (
    <nav className="map-directory" aria-label="Map branches">
      <h2 className="map-directory-title">Explore the map</h2>
      {groups.map((group) => (
        <div className="map-directory-group" key={group.label}>
          <h3>{group.label}</h3>
          <ul>
            {branchRoots
              .filter((branch) => group.ids.some((id) => id === branch.id))
              .map((branch) => (
                <li key={branch.id}>
                  <button
                    type="button"
                    className="map-directory-link"
                    style={branchStyle(branch.branch)}
                    aria-pressed={branch.id === activeBranchId}
                    onClick={() => onSelect(branch)}
                  >
                    <span className="map-directory-icon" aria-hidden="true">
                      <svg viewBox="0 0 16 16">
                        <NodeIcon node={branch} />
                      </svg>
                    </span>
                    {branch.label}
                  </button>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
