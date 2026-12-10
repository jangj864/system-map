import type { CSSProperties } from "react";
import type { BranchName } from "../systemMapData";

export const NODE_SIZE = { width: 280, height: 76 } as const;

export const ZOOM = {
  min: 0.18,
  max: 2.6,
  buttonFactor: 1.3,
  wheelFactor: 1.12,
} as const;

export const EDGE_COLORS = {
  existing: "#728077",
  circular: "#24724b",
  safety: "#ac5267",
} as const;

export const LAYOUT = {
  rootRadius: 430,
  childRadius: 900,
  leafRadius: 1450,
  stagger: 130,
  rootStartAngle: -162,
  rootAngleStep: 36,
  rootArc: 16,
  minCanvasWidth: 2000,
  minCanvasHeight: 1650,
  canvasPaddingX: 560,
  canvasPaddingY: 500,
  collisionGapX: 28,
  collisionGapY: 24,
  collisionMargin: 36,
  collisionIterations: 220,
} as const;

const BRANCH_COLORS: Record<BranchName, string> = {
  "Central concept": "#181a17",
  Food: "#b84a3a",
  Delivery: "#9d5727",
  Work: "#3f67a3",
  School: "#72549a",
  Merchandise: "#a64e78",
  "Collection + Sorting": "#28767a",
  "DIY Paper Recycling": "#347a3c",
  "Reuse + Applications": "#5f712a",
  "Final Project": "#8f5b32",
  "Material Recirculation": "#365f78",
};

export const HIDDEN_NODE_IDS = new Set([
  "paper_wrapping",
  "franchise_restaurants",
  "takeout_restaurants",
  "food_residue",
  "contaminated_packaging",
  "other_retailers",
  "paper_cushioning",
  "packing_paper",
  "office_supplies",
  "waste_paper",
  "discarded_documents",
  "unnecessary_printouts",
  "unused_paper",
  "leftover_materials",
  "retail_packaging",
  "paper_packaging",
  "non_recyclable",
  "flexibility",
  "surface_quality",
  "sculptural_objects",
  "decorative_objects",
  "application_merchandise",
  "application_packaging",
  "project_blending",
  "project_bonding",
  "project_compression",
  "stretching",
  "project_drying",
  "heat_exposure",
  "avoid_hot_sources",
]);

export function branchStyle(branch: BranchName) {
  return {
    "--branch-color": BRANCH_COLORS[branch],
  } as CSSProperties;
}

export function splitLabel(label: string, maxLength = 23) {
  const lines: string[] = [];
  let current = "";

  for (const word of label.split(" ")) {
    const candidate = `${current} ${word}`.trim();
    if (current && candidate.length > maxLength) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) lines.push(current);
  return lines;
}

export function labelStartY(lineCount: number) {
  if (lineCount === 1) return 43;
  if (lineCount === 2) return 34;
  if (lineCount === 3) return 25;
  return 16;
}
