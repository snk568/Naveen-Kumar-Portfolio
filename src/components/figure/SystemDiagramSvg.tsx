import { SHAPES, SYSTEM, isEdgeActive, project, routeGeometry, type LaidOutNode, type Vec3 } from "@/lib/systemLayout";

/**
 * Static isometric drawing of the architecture figure. It is the first paint on every device,
 * the figure itself on small screens and when WebGL is unavailable, and it uses the same
 * projection as the 3D scene so the two line up when the scene fades in.
 */

const TONE = {
  top: "var(--iso-top)",
  right: "var(--iso-right)",
  left: "var(--iso-left)",
  line: "var(--iso-line)",
  link: "var(--iso-link)",
  accent: "var(--primary)",
};

const ISO_Y = 1 / Math.sqrt(3);
const STROKE_TRANSITION = { transition: "stroke 300ms ease, stroke-width 300ms ease" };

function toSvg(point: Vec3): [number, number] {
  const [x, y] = project(point);
  return [x, -y];
}

function offset(base: Vec3, dx: number, dy: number, dz: number): Vec3 {
  return [base[0] + dx, base[1] + dy, base[2] + dz];
}

function polygon(base: Vec3, corners: Vec3[]): string {
  return corners
    .map(([dx, dy, dz]) => toSvg(offset(base, dx, dy, dz)).map((n) => n.toFixed(3)).join(","))
    .join(" ");
}

function Shape({ node, active }: { node: LaidOutNode; active: boolean }) {
  const { width, height } = SHAPES[node.shape];
  const a = width / 2;
  const b = height / 2;
  const c = node.position;
  const stroke = active ? TONE.accent : TONE.line;
  const common = { stroke, strokeWidth: 1, vectorEffect: "non-scaling-stroke" as const, strokeLinejoin: "round" as const, style: STROKE_TRANSITION };

  if (node.shape === "plate" || node.shape === "cube") {
    return (
      <g>
        <polygon points={polygon(c, [[a, b, a], [a, b, -a], [a, -b, -a], [a, -b, a]])} fill={TONE.right} {...common} />
        <polygon points={polygon(c, [[a, b, a], [-a, b, a], [-a, -b, a], [a, -b, a]])} fill={TONE.left} {...common} />
        <polygon points={polygon(c, [[a, b, a], [a, b, -a], [-a, b, -a], [-a, b, a]])} fill={TONE.top} {...common} />
      </g>
    );
  }

  if (node.shape === "cylinder" || node.shape === "torus") {
    const r = a;
    const [cx, top] = toSvg(offset(c, 0, b, 0));
    const [, bottom] = toSvg(offset(c, 0, -b, 0));
    const ry = r * ISO_Y;
    const side = `M ${cx - r} ${top} L ${cx - r} ${bottom} A ${r} ${ry} 0 0 0 ${cx + r} ${bottom} L ${cx + r} ${top} Z`;
    const inner = node.shape === "torus" ? r * 0.45 : 0;
    const ring =
      `M ${cx - r} ${top} A ${r} ${ry} 0 1 0 ${cx + r} ${top} A ${r} ${ry} 0 1 0 ${cx - r} ${top} Z` +
      (inner
        ? ` M ${cx - inner} ${top} A ${inner} ${inner * ISO_Y} 0 1 0 ${cx + inner} ${top} A ${inner} ${inner * ISO_Y} 0 1 0 ${cx - inner} ${top} Z`
        : "");
    return (
      <g>
        <path d={side} fill={TONE.right} {...common} />
        <path d={ring} fill={TONE.top} fillRule="evenodd" {...common} />
      </g>
    );
  }

  // Octahedron: the four faces that face the camera.
  const T: Vec3 = [0, a, 0];
  const B: Vec3 = [0, -a, 0];
  const X: Vec3 = [a, 0, 0];
  const NX: Vec3 = [-a, 0, 0];
  const Z: Vec3 = [0, 0, a];
  const NZ: Vec3 = [0, 0, -a];
  return (
    <g>
      <polygon points={polygon(c, [T, X, NZ])} fill={TONE.top} {...common} />
      <polygon points={polygon(c, [T, NX, Z])} fill={TONE.top} {...common} />
      <polygon points={polygon(c, [T, X, Z])} fill={TONE.right} {...common} />
      <polygon points={polygon(c, [B, X, Z])} fill={TONE.left} {...common} />
    </g>
  );
}

/** Fixed packet positions for the still image: one per route, part-way along. */
const STILL_PACKETS = SYSTEM.routes.map((route, i) => toSvg(routeGeometry(route).at(0.18 + (i % 3) * 0.12)));

export function SystemDiagramSvg({ activeId }: { activeId: string | null }) {
  const { bounds, nodes, edges, byId } = SYSTEM;
  // Draw back to front so nearer shapes overlap farther ones.
  const ordered = [...nodes].sort((p, q) => p.position[0] + p.position[2] - (q.position[0] + q.position[2]));

  return (
    <svg
      viewBox={`${bounds.minX} ${-bounds.maxY} ${bounds.width} ${bounds.height}`}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        {edges.map((edge) => {
          const [x1, y1] = toSvg(byId[edge.from].position);
          const [x2, y2] = toSvg(byId[edge.to].position);
          const on = isEdgeActive(edge, activeId);
          return (
            <line
              key={`${edge.from}-${edge.to}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={on ? TONE.accent : TONE.link}
              strokeWidth={on ? 1.5 : 1}
              strokeDasharray={edge.async ? "4 3" : undefined}
              vectorEffect="non-scaling-stroke"
              style={STROKE_TRANSITION}
            />
          );
        })}
      </g>
      {STILL_PACKETS.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.055} fill={TONE.accent} />
      ))}
      {ordered.map((node) => (
        <g
          key={node.id}
          style={{
            transform: node.id === activeId ? "translateY(-0.08px)" : undefined,
            transition: "transform 300ms ease",
          }}
        >
          <Shape node={node} active={node.id === activeId} />
        </g>
      ))}
    </svg>
  );
}
