import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { NODE_SIZE, ZOOM } from "../map/config";
import { createMapLayout } from "../map/layout";
import { getVisibleNodes, traceConnections } from "../map/model";
import type { MapLayout, ViewState } from "../map/types";
import type { MapNode } from "../systemMapData";
import { MapControls } from "./MapControls";
import { MapScene } from "./MapScene";

type StageSize = { width: number; height: number };
type DragState = { clientX: number; clientY: number; view: ViewState };

const visibleNodes = getVisibleNodes();
const visibleIds = new Set(visibleNodes.map((node) => node.id));
const layout = createMapLayout(visibleNodes, visibleIds);

type MapNetworkProps = {
  selected: MapNode | null;
  onSelect: (node: MapNode | null) => void;
};

export function MapNetwork({ selected, onSelect }: MapNetworkProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [size, setSize] = useState<StageSize>({ width: 1, height: 1 });
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<SVGGElement>(null);
  const viewRef = useRef<ViewState>({ x: 0, y: 0, scale: 1 });
  const dragRef = useRef<DragState | null>(null);
  const animationRef = useRef<number | null>(null);
  const previousSize = useRef(size);
  const activeId = hoveredId ?? selected?.id ?? null;
  const connectionState = useMemo(() => traceConnections(activeId), [activeId]);
  const initialScale = getInitialScale(size);

  const updateView = useCallback((view: ViewState) => {
    viewRef.current = view;
    viewportRef.current?.setAttribute(
      "transform",
      `translate(${view.x} ${view.y}) scale(${view.scale})`,
    );
  }, []);

  const cancelAnimation = useCallback(() => {
    if (animationRef.current === null) return;
    cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
  }, []);

  const animateView = useCallback(
    (target: ViewState, duration = 320) => {
      cancelAnimation();

      if (!duration || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        updateView(target);
        setScale(target.scale);
        return;
      }

      const from = viewRef.current;
      const start = performance.now();

      function frame(now: number) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - (1 - progress) ** 3;

        updateView({
          x: from.x + (target.x - from.x) * eased,
          y: from.y + (target.y - from.y) * eased,
          scale: from.scale + (target.scale - from.scale) * eased,
        });

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(frame);
        } else {
          animationRef.current = null;
          setScale(target.scale);
        }
      }

      animationRef.current = requestAnimationFrame(frame);
    },
    [cancelAnimation, updateView],
  );

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 1 && height > 1) setSize({ width, height });
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (size.width <= 1 || size.height <= 1) return;
    const resized = previousSize.current !== size;
    previousSize.current = size;

    if (selected) {
      const nextScale = getFocusScale(selected, size, initialScale);
      animateView(centerOn(layout, size, selected.id, nextScale), resized ? 0 : 320);
    } else if (resized) {
      animateView(centerOn(layout, size, "central", initialScale), 0);
    }
  }, [animateView, initialScale, selected, size]);

  useEffect(() => cancelAnimation, [cancelAnimation]);

  const revealFocusedNode = useCallback(
    (node: MapNode) => {
      const point = layout.positions.get(node.id);
      if (!point || size.width <= 1 || size.height <= 1) return;

      const view = viewRef.current;
      const left = view.x + point.x * view.scale;
      const top = view.y + point.y * view.scale;
      const right = left + NODE_SIZE.width * view.scale;
      const bottom = top + NODE_SIZE.height * view.scale;

      if (left < 8 || top < 8 || right > size.width - 8 || bottom > size.height - 8) {
        animateView(centerOn(layout, size, node.id, view.scale), 0);
      }
    },
    [animateView, size],
  );

  const zoom = useCallback(
    (factor: number, centerX = size.width / 2, centerY = size.height / 2, duration = 180) => {
      const current = viewRef.current;
      const nextScale = Math.max(ZOOM.min, Math.min(ZOOM.max, current.scale * factor));
      const ratio = nextScale / current.scale;

      animateView(
        {
          scale: nextScale,
          x: centerX - (centerX - current.x) * ratio,
          y: centerY - (centerY - current.y) * ratio,
        },
        duration,
      );
    },
    [animateView, size],
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    function handleWheel(event: WheelEvent) {
      if (!event.deltaY || (event.target as Element).closest("button")) return;
      if (event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      const bounds = stage!.getBoundingClientRect();
      const factor = event.deltaY < 0 ? ZOOM.wheelFactor : 1 / ZOOM.wheelFactor;
      zoom(factor, event.clientX - bounds.left, event.clientY - bounds.top, 0);
    }

    stage.addEventListener("wheel", handleWheel, { passive: false });
    return () => stage.removeEventListener("wheel", handleWheel);
  }, [zoom]);

  function startDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as Element).closest(".map-node, button, .map-key")) {
      return;
    }

    cancelAnimation();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { clientX: event.clientX, clientY: event.clientY, view: viewRef.current };
  }

  function moveDrag(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;

    updateView({
      ...drag.view,
      x: drag.view.x + event.clientX - drag.clientX,
      y: drag.view.y + event.clientY - drag.clientY,
    });
  }

  function endDrag() {
    if (!dragRef.current) return;
    dragRef.current = null;
    setScale(viewRef.current.scale);
  }

  function reset() {
    setHoveredId(null);
    onSelect(null);
    animateView(centerOn(layout, size, "central", initialScale));
  }

  return (
    <div
      className="map-stage"
      ref={stageRef}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setHoveredId(null);
          onSelect(null);
        }
      }}
    >
      <MapScene
        activeId={activeId}
        selectedId={selected?.id ?? null}
        connectionState={connectionState}
        layout={layout}
        width={size.width}
        height={size.height}
        viewportRef={viewportRef}
        visibleIds={visibleIds}
        visibleNodes={visibleNodes}
        onHover={setHoveredId}
        onKeyboardFocus={revealFocusedNode}
        onSelect={onSelect}
      />
      <MapControls
        scale={scale / initialScale}
        onZoomIn={() => zoom(ZOOM.buttonFactor)}
        onZoomOut={() => zoom(1 / ZOOM.buttonFactor)}
        onReset={reset}
      />
      <div className="map-key" aria-label="Connection key">
        <span>
          <i className="category-key" /> Category
        </span>
        <span>
          <i className="flow-key" /> Material flow
        </span>
        <span>
          <i className="safety-key" /> Safety
        </span>
      </div>
    </div>
  );
}

function getInitialScale({ width, height }: StageSize) {
  return Math.max(ZOOM.min, Math.min(width / 1290, height / 1080, 1));
}

function getFocusScale(node: MapNode, size: StageSize, initialScale: number) {
  const fit = size.width / (NODE_SIZE.width + 112);
  const preferred = node.kind === "branch" || node.kind === "concept" ? 0.88 : 1.12;
  return Math.max(initialScale, Math.min(fit, preferred));
}

function centerOn(layout: MapLayout, size: StageSize, nodeId: string, scale: number): ViewState {
  const point = layout.positions.get(nodeId);
  const x = point ? point.x + NODE_SIZE.width / 2 : layout.canvasWidth / 2;
  const y = point ? point.y + NODE_SIZE.height / 2 : layout.canvasHeight / 2;
  return { x: size.width / 2 - x * scale, y: size.height / 2 - y * scale, scale };
}
