/**
 * Layout for the hero's architecture figure, shared by the 3D scene and its SVG fallback
 * so both draw exactly the same picture.
 *
 * The camera looks at the origin from (1, 1, 1): a true isometric view. On screen that gives
 *   right = (1, 0, -1) / √2      up = (-1, 2, -1) / √6
 * Nodes are placed so each tier (v) is a horizontal row on screen and u spreads them left to right.
 */
import { portfolioData, type SystemNode, type SystemShape } from "@/data/portfolioData";

export type Vec3 = [number, number, number];

const SQRT2 = Math.SQRT2;
const SQRT6 = Math.sqrt(6);

/** World-space spacing: S between columns, T between tiers. */
const COLUMN_SPACING = 0.9;
const TIER_SPACING = 1.78;

/** Extra room around the node centres for shapes and labels (screen units). */
const PADDING = { left: 0.85, right: 0.85, top: 0.55, bottom: 1.0 };

/** Gap between a shape's lowest point and its label (screen units). */
const LABEL_GAP = 0.16;

export const SHAPES: Record<SystemShape, { width: number; height: number }> = {
  plate: { width: 0.9, height: 0.14 },
  cube: { width: 0.62, height: 0.62 },
  cylinder: { width: 0.7, height: 0.5 },
  torus: { width: 0.7, height: 0.18 },
  octahedron: { width: 0.78, height: 0.78 },
};

/** How far a shape reaches below its centre on screen, so its label can sit just under it. */
function shapeDrop(shape: SystemShape): number {
  const { width, height } = SHAPES[shape];
  const a = width / 2;
  const b = height / 2;
  switch (shape) {
    case "plate":
    case "cube":
      return (2 * a + 2 * b) / SQRT6; // front-bottom corner
    case "cylinder":
    case "torus":
      return a / Math.sqrt(3) + (2 * b) / SQRT6; // front of the bottom rim
    case "octahedron":
      return (2 * a) / SQRT6; // bottom vertex
  }
}

/** Isometric projection to screen units (y up). */
export function project([x, y, z]: Vec3): [number, number] {
  return [(x - z) / SQRT2, (-x + 2 * y - z) / SQRT6];
}

export interface LaidOutNode extends SystemNode {
  position: Vec3;
  screen: [number, number];
  /** Label anchor (just under the shape) as a percentage of the figure box. */
  labelAt: { left: number; top: number };
  /** Top edge of the shape, as a percentage of the figure box. */
  topEdge: number;
}

function build() {
  const { nodes, edges, routes } = portfolioData.systemMap;

  const raw = nodes.map((node) => {
    const position: Vec3 = [
      node.u * COLUMN_SPACING + node.v * TIER_SPACING,
      0,
      -node.u * COLUMN_SPACING + node.v * TIER_SPACING,
    ];
    return { node, position, screen: project(position) };
  });

  // Centre the diagram on the origin in screen space by shifting along the screen axes.
  const xs = raw.map((r) => r.screen[0]);
  const ys = raw.map((r) => r.screen[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const shift: Vec3 = [
    -(cx / SQRT2) + cy / SQRT6,
    -(2 * cy) / SQRT6,
    cx / SQRT2 + cy / SQRT6,
  ];

  const bounds = {
    minX: Math.min(...xs) - cx - PADDING.left,
    maxX: Math.max(...xs) - cx + PADDING.right,
    minY: Math.min(...ys) - cy - PADDING.bottom,
    maxY: Math.max(...ys) - cy + PADDING.top,
    width: 0,
    height: 0,
  };
  bounds.width = bounds.maxX - bounds.minX;
  bounds.height = bounds.maxY - bounds.minY;

  const laidOut: LaidOutNode[] = raw.map(({ node, position }) => {
    const centred: Vec3 = [position[0] + shift[0], position[1] + shift[1], position[2] + shift[2]];
    const screen = project(centred);
    return {
      ...node,
      position: centred,
      screen,
      labelAt: {
        left: ((screen[0] - bounds.minX) / bounds.width) * 100,
        top: ((bounds.maxY - (screen[1] - shapeDrop(node.shape) - LABEL_GAP)) / bounds.height) * 100,
      },
      topEdge: ((bounds.maxY - (screen[1] + shapeDrop(node.shape))) / bounds.height) * 100,
    };
  });

  const byId = Object.fromEntries(laidOut.map((n) => [n.id, n])) as Record<string, LaidOutNode>;

  return { nodes: laidOut, byId, edges, routes, bounds };
}

export const SYSTEM = build();

/** Edges touching a node, for highlighting. */
export function isEdgeActive(edge: { from: string; to: string }, activeId: string | null): boolean {
  return activeId !== null && (edge.from === activeId || edge.to === activeId);
}

/** A point part-way along a route, by distance. Used for packets in both renderers. */
export function routeGeometry(route: string[]) {
  const points = route.map((id) => SYSTEM.byId[id].position);
  const lengths = points.slice(1).map((p, i) => {
    const q = points[i];
    return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  });
  const total = lengths.reduce((a, b) => a + b, 0);

  function at(fraction: number): Vec3 {
    let distance = fraction * total;
    for (let i = 0; i < lengths.length; i++) {
      if (distance <= lengths[i] || i === lengths.length - 1) {
        const k = lengths[i] === 0 ? 0 : Math.min(distance / lengths[i], 1);
        const a = points[i];
        const b = points[i + 1];
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
      }
      distance -= lengths[i];
    }
    return points[points.length - 1];
  }

  return { total, at };
}
