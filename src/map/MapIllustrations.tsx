import { useId, useMemo } from "react";
import { NODE_SIZE } from "./config";
import { artworkByNode } from "./StickerArtwork";
import type { MapLayout, Point } from "./types";
import "./stickers.css";

const mapStickerIds = [
  "central",
  "food",
  "delivery",
  "work",
  "school",
  "merchandise",
  "collection_sorting",
  "diy_recycling",
  "applications",
  "final_project",
  "recirculation",
  "brown_bags",
  "mcdonalds",
  "amazon",
  "amazon_boxes",
  "office_paper",
  "print_center",
  "product_packaging",
  "material_collection",
  "sorting",
  "paper_pulp",
  "shredding",
  "soaking",
  "blending",
  "molding",
  "compression",
  "drying",
  "recycled_paper",
  "texture",
  "structural_strength",
  "direct_reuse",
  "artwork",
  "interior_objects",
  "recycled_merchandise",
  "sample_a",
  "sample_b",
  "dyeing",
  "final_lampshade",
  "led_source",
  "flammability",
  "product_use",
  "repair",
  "material_recovery",
  "reprocessing",
  "final_disposal",
];

const artWidth = 120;
const artHeight = 100;
const mapScale = 0.78;
const stickerWidth = artWidth * mapScale;
const stickerHeight = artHeight * mapScale;

type Bounds = Point & { width: number; height: number };
type StickerPlacement = { nodeId: string; position: Point; attachment: string };

type MapIllustrationsProps = {
  layout: MapLayout;
  visibleIds: Set<string>;
};

export function NodeSticker({ nodeId, className }: { nodeId: string; className?: string }) {
  const filterId = useId();
  const artwork = artworkByNode[nodeId];
  if (!artwork) return null;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${artWidth} ${artHeight}`}
      aria-hidden="true"
      focusable="false"
    >
      <InkFilter id={filterId} />
      <g className="paper-sticker-ink" filter={`url(#${filterId})`}>
        {artwork}
      </g>
    </svg>
  );
}

export function MapIllustrations({ layout, visibleIds }: MapIllustrationsProps) {
  const filterId = useId();
  const placements = useMemo(() => placeStickers(layout, visibleIds), [layout, visibleIds]);

  return (
    <g className="paper-map-stickers" aria-hidden="true">
      <InkFilter id={filterId} />
      {placements.map(({ nodeId, position, attachment }) => (
        <g key={nodeId} data-sticker-for={nodeId}>
          <path className="paper-sticker-leader" d={attachment} />
          <g transform={`translate(${position.x} ${position.y}) scale(${mapScale})`}>
            <path
              className="paper-sticker-backing"
              d="M6 54C3 24 25 7 58 8c34-2 58 16 58 43 2 27-22 44-54 44C26 96 7 82 6 54Z"
            />
            <g className="paper-sticker-ink" filter={`url(#${filterId})`}>
              {artworkByNode[nodeId]}
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

function InkFilter({ id }: { id: string }) {
  return (
    <defs>
      <filter id={id} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".065" numOctaves="2" seed="8" />
        <feDisplacementMap
          in="SourceGraphic"
          scale="2.4"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  );
}

function placeStickers(layout: MapLayout, visibleIds: Set<string>): StickerPlacement[] {
  const nodeBounds = [...layout.positions.values()].map((point) => ({ ...point, ...NODE_SIZE }));
  const stickerBounds: Bounds[] = [];
  const placements: StickerPlacement[] = [];

  for (const nodeId of mapStickerIds) {
    if (!visibleIds.has(nodeId)) continue;
    const node = layout.positions.get(nodeId);
    if (!node || !artworkByNode[nodeId]) continue;

    const candidates = getCandidates(node, layout.canvasWidth / 2);
    const placement = candidates.find(({ position }) => {
      const bounds = { ...position, width: stickerWidth, height: stickerHeight };
      return (
        bounds.x >= 6 &&
        bounds.y >= 6 &&
        bounds.x + bounds.width <= layout.canvasWidth - 6 &&
        bounds.y + bounds.height <= layout.canvasHeight - 6 &&
        nodeBounds.every((other) => !overlaps(bounds, other, 8)) &&
        stickerBounds.every((other) => !overlaps(bounds, other, 6))
      );
    });
    if (!placement) continue;

    stickerBounds.push({ ...placement.position, width: stickerWidth, height: stickerHeight });
    placements.push({ nodeId, ...placement });
  }

  return placements;
}

function getCandidates(node: Point, canvasCenter: number) {
  const centerX = node.x + NODE_SIZE.width / 2;
  const centerY = node.y + NODE_SIZE.height / 2;
  const outward = centerX < canvasCenter ? -1 : 1;

  return [11, 24, 40, 64, 90].flatMap((gap) => {
    const sides = [outward, -outward].flatMap((direction) => {
      const edgeX = centerX + (direction * NODE_SIZE.width) / 2;
      const stickerX = edgeX + direction * gap;
      return [0, -24, 24].map((offset) => ({
        position: {
          x: direction === 1 ? stickerX : stickerX - stickerWidth,
          y: centerY - stickerHeight / 2 + offset,
        },
        attachment: `M${edgeX} ${centerY + offset / 2}L${stickerX + direction * 4} ${centerY + offset}`,
      }));
    });

    const vertical = [-1, 1].flatMap((direction) => {
      const edgeY = centerY + (direction * NODE_SIZE.height) / 2;
      const stickerY = edgeY + direction * gap;
      return [0, -80, 80].map((offset) => ({
        position: {
          x: centerX - stickerWidth / 2 + offset,
          y: direction === 1 ? stickerY : stickerY - stickerHeight,
        },
        attachment: `M${centerX + offset} ${edgeY}V${stickerY + direction * 6}`,
      }));
    });

    return [...sides, ...vertical];
  });
}

function overlaps(first: Bounds, second: Bounds, gap: number) {
  return (
    first.x + first.width + gap > second.x &&
    second.x + second.width + gap > first.x &&
    first.y + first.height + gap > second.y &&
    second.y + second.height + gap > first.y
  );
}
