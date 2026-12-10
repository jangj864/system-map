export type Point = { x: number; y: number };

export type ViewState = Point & {
  scale: number;
};

export type MapLayout = {
  positions: Map<string, Point>;
  canvasWidth: number;
  canvasHeight: number;
};

export type ConnectionState = {
  upstream: Set<string>;
  downstream: Set<string>;
  hierarchy: Set<string>;
};
