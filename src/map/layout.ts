import type { MapNode } from "../systemMapData";
import { LAYOUT, NODE_SIZE } from "./config";
import { branchRoots, childrenById, nodeById } from "./model";
import type { MapLayout, Point } from "./types";

export function createMapLayout(visibleNodes: MapNode[], visibleIds: Set<string>): MapLayout {
  const positions = new Map<string, Point>();
  const visibleChildren = (id: string) =>
    (childrenById.get(id) ?? []).filter((node) => visibleIds.has(node.id));
  const visibleRoots = branchRoots.filter((node) => visibleIds.has(node.id));
  const maxDepth = Math.max(1, ...visibleNodes.map(nodeDepth));
  const outerRadius =
    maxDepth === 1
      ? LAYOUT.rootRadius
      : maxDepth === 2
        ? LAYOUT.childRadius + LAYOUT.stagger
        : LAYOUT.leafRadius + LAYOUT.stagger;
  const canvasWidth = Math.max(LAYOUT.minCanvasWidth, outerRadius * 2 + LAYOUT.canvasPaddingX);
  const canvasHeight = Math.max(LAYOUT.minCanvasHeight, outerRadius * 2 + LAYOUT.canvasPaddingY);
  const center = { x: canvasWidth / 2, y: canvasHeight / 2 };

  function nodeDepth(node: MapNode) {
    let depth = 0;
    let current: MapNode | undefined = node;
    while (current?.parentId) {
      depth += 1;
      current = nodeById.get(current.parentId);
    }
    return depth;
  }

  function leafWeight(node: MapNode): number {
    const children = visibleChildren(node.id);
    if (!children.length) return 1;
    return children.reduce((total, child) => total + leafWeight(child), 0);
  }

  function placeBranch(
    node: MapNode,
    depth: number,
    startAngle: number,
    endAngle: number,
    radialOffset = 0,
  ) {
    const angle = (startAngle + endAngle) / 2;
    const baseRadius =
      depth === 1 ? LAYOUT.rootRadius : depth === 2 ? LAYOUT.childRadius : LAYOUT.leafRadius;
    const radians = (angle * Math.PI) / 180;
    const radius = baseRadius + radialOffset;

    positions.set(node.id, {
      x: center.x + Math.cos(radians) * radius - NODE_SIZE.width / 2,
      y: center.y + Math.sin(radians) * radius - NODE_SIZE.height / 2,
    });

    const children = visibleChildren(node.id);
    if (!children.length) return;

    const totalWeight = children.reduce((total, child) => total + leafWeight(child), 0);
    let cursor = startAngle;

    children.forEach((child, index) => {
      const span = ((endAngle - startAngle) * leafWeight(child)) / totalWeight;
      placeBranch(child, depth + 1, cursor, cursor + span, index % 2 ? LAYOUT.stagger : 0);
      cursor += span;
    });
  }

  visibleRoots.forEach((root, index) => {
    const centerAngle = LAYOUT.rootStartAngle + index * LAYOUT.rootAngleStep;
    placeBranch(root, 1, centerAngle - LAYOUT.rootArc, centerAngle + LAYOUT.rootArc);
  });

  positions.set("central", {
    x: center.x - NODE_SIZE.width / 2,
    y: center.y - NODE_SIZE.height / 2,
  });

  resolveCollisions(visibleNodes, positions, canvasWidth, canvasHeight);
  return { positions, canvasWidth, canvasHeight };
}

function resolveCollisions(
  visibleNodes: MapNode[],
  positions: Map<string, Point>,
  canvasWidth: number,
  canvasHeight: number,
) {
  const layoutNodes = visibleNodes.filter((node) => positions.has(node.id));

  for (let iteration = 0; iteration < LAYOUT.collisionIterations; iteration += 1) {
    let moved = false;

    for (let i = 0; i < layoutNodes.length; i += 1) {
      for (let j = i + 1; j < layoutNodes.length; j += 1) {
        const first = layoutNodes[i];
        const second = layoutNodes[j];
        const firstPoint = positions.get(first.id)!;
        const secondPoint = positions.get(second.id)!;
        const dx = secondPoint.x - firstPoint.x;
        const dy = secondPoint.y - firstPoint.y;
        const overlapX = NODE_SIZE.width + LAYOUT.collisionGapX - Math.abs(dx);
        const overlapY = NODE_SIZE.height + LAYOUT.collisionGapY - Math.abs(dy);

        if (overlapX <= 0 || overlapY <= 0) continue;
        moved = true;

        const firstFixed = first.id === "central";
        const secondFixed = second.id === "central";
        const firstShare = firstFixed ? 0 : secondFixed ? 1 : 0.5;
        const secondShare = secondFixed ? 0 : firstFixed ? 1 : 0.5;

        if (overlapX < overlapY) {
          const direction = dx === 0 ? ((i + j) % 2 === 0 ? 1 : -1) : Math.sign(dx);
          firstPoint.x -= direction * overlapX * firstShare;
          secondPoint.x += direction * overlapX * secondShare;
        } else {
          const direction = dy === 0 ? ((i + j) % 2 === 0 ? 1 : -1) : Math.sign(dy);
          firstPoint.y -= direction * overlapY * firstShare;
          secondPoint.y += direction * overlapY * secondShare;
        }
      }
    }

    for (const node of layoutNodes) {
      if (node.id === "central") continue;
      const point = positions.get(node.id)!;
      point.x = clamp(
        point.x,
        LAYOUT.collisionMargin,
        canvasWidth - NODE_SIZE.width - LAYOUT.collisionMargin,
      );
      point.y = clamp(
        point.y,
        LAYOUT.collisionMargin,
        canvasHeight - NODE_SIZE.height - LAYOUT.collisionMargin,
      );
    }

    if (!moved) break;
  }
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function anchors(source: Point, target: Point) {
  const sourceCenter = {
    x: source.x + NODE_SIZE.width / 2,
    y: source.y + NODE_SIZE.height / 2,
  };
  const targetCenter = {
    x: target.x + NODE_SIZE.width / 2,
    y: target.y + NODE_SIZE.height / 2,
  };
  const dx = targetCenter.x - sourceCenter.x;
  const dy = targetCenter.y - sourceCenter.y;

  if (Math.abs(dx) > Math.abs(dy)) {
    return {
      from: { x: sourceCenter.x + (Math.sign(dx) * NODE_SIZE.width) / 2, y: sourceCenter.y },
      to: { x: targetCenter.x - (Math.sign(dx) * NODE_SIZE.width) / 2, y: targetCenter.y },
    };
  }

  return {
    from: { x: sourceCenter.x, y: sourceCenter.y + (Math.sign(dy) * NODE_SIZE.height) / 2 },
    to: { x: targetCenter.x, y: targetCenter.y - (Math.sign(dy) * NODE_SIZE.height) / 2 },
  };
}

export function categoryPath(parent: Point, child: Point) {
  const { from, to } = anchors(parent, child);
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  return `M ${from.x} ${from.y} C ${midX} ${from.y}, ${to.x} ${midY}, ${to.x} ${to.y}`;
}

export function flowPath(source: Point, target: Point) {
  const { from, to } = anchors(source, target);
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.max(1, Math.hypot(dx, dy));
  const end = {
    x: to.x - (dx / length) * 12,
    y: to.y - (dy / length) * 12,
  };
  const midX = (from.x + end.x) / 2;
  return `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${end.y}, ${end.x} ${end.y}`;
}
