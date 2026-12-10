import { branchStyle } from "../map/config";
import { NodeSticker } from "../map/MapIllustrations";
import { nodeById } from "../map/model";
import type { MapNode } from "../systemMapData";
import "./map-overview.css";

const sources = [
  { id: "food", material: "Bags and takeout packaging" },
  { id: "delivery", artId: "amazon_boxes", material: "Shipping boxes and packing paper" },
  { id: "work", material: "Printouts and used documents" },
  { id: "school", material: "Test prints and studio offcuts" },
  { id: "merchandise", material: "Retail packaging and cardboard" },
];

const outcomes = [
  { id: "applications", material: "Reuse, artwork and interior objects" },
  { id: "final_project", material: "Recycled paper lampshade" },
  { id: "recirculation", material: "Repair, recovery and reprocessing" },
];

type MapOverviewProps = {
  onSelect: (node: MapNode) => void;
};

type OverviewCardProps = MapOverviewProps & {
  id: string;
  artId?: string;
  material?: string;
  featured?: boolean;
};

export function MapOverview({ onSelect }: MapOverviewProps) {
  return (
    <div className="map-overview">
      <div className="overview-flow">
        <section className="overview-lane overview-lane--sources">
          <h2>Paper sources</h2>
          <div className="overview-card-list">
            {sources.map((source) => (
              <OverviewCard key={source.id} {...source} onSelect={onSelect} />
            ))}
          </div>
        </section>

        <section className="overview-lane overview-lane--processing">
          <h2>Recovery + processing</h2>
          <div className="overview-card-list">
            <OverviewCard
              id="collection_sorting"
              material="Separate usable paper and board"
              onSelect={onSelect}
            />
            <span className="overview-process-link" aria-hidden="true" />
            <OverviewCard id="diy_recycling" artId="blending" featured onSelect={onSelect} />
          </div>
        </section>

        <section className="overview-lane overview-lane--outcomes">
          <h2>Applications + return</h2>
          <div className="overview-card-list">
            {outcomes.map((outcome) => (
              <OverviewCard key={outcome.id} {...outcome} onSelect={onSelect} />
            ))}
            <span className="overview-outcome-link" aria-hidden="true" />
          </div>
        </section>

        <div className="overview-return">
          <span>Recovered fiber returns to processing</span>
        </div>
      </div>
    </div>
  );
}

function OverviewCard({ id, artId, material, featured, onSelect }: OverviewCardProps) {
  const node = nodeById.get(id);
  if (!node) return null;

  return (
    <button
      type="button"
      className={`overview-card${featured ? " overview-card--featured" : ""}`}
      style={branchStyle(node.branch)}
      onClick={() => onSelect(node)}
    >
      <span className="overview-card-heading">
        <NodeSticker nodeId={artId ?? id} className="overview-card-sticker" />
        <span className="overview-card-text">
          <span className="overview-card-title">{node.label}</span>
          {material && <span className="overview-card-description">{material}</span>}
        </span>
        <span className="overview-card-arrow" aria-hidden="true" />
      </span>
      {featured && <ProcessSequence />}
    </button>
  );
}

function ProcessSequence() {
  return (
    <span className="overview-vignettes">
      <span className="overview-vignette">
        <NodeSticker nodeId="shredding" className="overview-process-sticker" />
        <span>Scraps</span>
      </span>
      <span className="overview-vignette">
        <NodeSticker nodeId="paper_pulp" className="overview-process-sticker" />
        <span>Pulp</span>
      </span>
      <span className="overview-vignette">
        <NodeSticker nodeId="recycled_paper" className="overview-process-sticker" />
        <span>New paper</span>
      </span>
    </span>
  );
}
