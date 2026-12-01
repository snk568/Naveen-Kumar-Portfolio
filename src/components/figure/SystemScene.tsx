"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Line, OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { SHAPES, SYSTEM, isEdgeActive, routeGeometry, type LaidOutNode, type Vec3 } from "@/lib/systemLayout";
import type { SystemShape } from "@/data/portfolioData";

/**
 * The hero's architecture figure in 3D: an isometric view of the systems from the resume,
 * with request "packets" moving between them. Loaded lazily on capable desktops only.
 */

interface SceneProps {
  activeId: string | null;
  animate: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  onClear: () => void;
  onReady: () => void;
}

const CAMERA_POSITION: Vec3 = [10, 10, 10];
const CAMERA_ROTATION = (() => {
  const camera = new THREE.OrthographicCamera();
  camera.position.set(...CAMERA_POSITION);
  camera.lookAt(0, 0, 0);
  return camera.rotation.clone();
})();

const PACKET_SPEED = 1.05; // world units per second
const PACKET_FADE = 0.08; // fraction of a route spent fading in or out
const scratch = new THREE.Object3D();

/* ---------- Theme colours, read from the same CSS variables the SVG uses ---------- */

const PALETTE_VARS = ["--primary", "--iso-top", "--iso-right", "--iso-left", "--iso-line", "--iso-link"];

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function readPalette() {
  const styles = getComputedStyle(document.documentElement);
  return PALETTE_VARS.map((name) => styles.getPropertyValue(name).trim()).join("|");
}

function usePalette() {
  const key = useSyncExternalStore(subscribeToTheme, readPalette, () => "");
  return useMemo(() => {
    const [primary, top, right, left, line, link] = key.split("|");
    return {
      primary: primary || "#e9c46a",
      line: line || "#4a5367",
      link: link || "#2c3344",
      tones: {
        top: new THREE.Color(top || "#1f2432"),
        right: new THREE.Color(right || "#161a25"),
        left: new THREE.Color(left || "#10131b"),
      },
    };
  }, [key]);
}

type Tones = ReturnType<typeof usePalette>["tones"];

/* ---------- Geometry with baked isometric shading ---------- */

function makeGeometry(shape: SystemShape): THREE.BufferGeometry {
  const { width, height } = SHAPES[shape];
  switch (shape) {
    case "plate":
    case "cube":
      return new THREE.BoxGeometry(width, height, width);
    case "cylinder":
      return new THREE.CylinderGeometry(width / 2, width / 2, height, 48);
    case "torus": {
      const tube = height / 2;
      return new THREE.TorusGeometry(width / 2 - tube, tube, 16, 64).rotateX(-Math.PI / 2);
    }
    case "octahedron":
      return new THREE.OctahedronGeometry(width / 2);
  }
}

/**
 * Colour each vertex by which way it faces: up = top tone, +x = right tone, +z = left tone.
 * Same three tones as the SVG drawing, so the 3D reads like the illustration it replaces.
 */
function shadeGeometry(geometry: THREE.BufferGeometry, tones: Tones): THREE.BufferGeometry {
  const normals = geometry.getAttribute("normal");
  const colors = new Float32Array(normals.count * 3);
  const { top, right, left } = tones;
  for (let i = 0; i < normals.count; i++) {
    let wTop = Math.max(normals.getY(i), 0);
    let wRight = Math.max(normals.getX(i), 0);
    let wLeft = Math.max(normals.getZ(i), 0);
    const sum = wTop + wRight + wLeft;
    if (sum < 1e-3) {
      wTop = 0;
      wRight = 0;
      wLeft = 1;
    } else {
      wTop /= sum;
      wRight /= sum;
      wLeft /= sum;
    }
    colors[i * 3] = top.r * wTop + right.r * wRight + left.r * wLeft;
    colors[i * 3 + 1] = top.g * wTop + right.g * wRight + left.g * wLeft;
    colors[i * 3 + 2] = top.b * wTop + right.b * wRight + left.b * wLeft;
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

/* ---------- Scene pieces ---------- */

function Camera() {
  const size = useThree((state) => state.size);
  const zoom = Math.min(size.width / SYSTEM.bounds.width, size.height / SYSTEM.bounds.height);
  return (
    <OrthographicCamera
      makeDefault
      position={CAMERA_POSITION}
      rotation={CAMERA_ROTATION}
      zoom={zoom}
      near={0.1}
      far={100}
    />
  );
}

function ServiceNode({
  node,
  tones,
  outline,
  active,
  animate,
  onHover,
  onSelect,
}: {
  node: LaidOutNode;
  tones: Tones;
  outline: string;
  active: boolean;
  animate: boolean;
  onHover: SceneProps["onHover"];
  onSelect: SceneProps["onSelect"];
}) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => shadeGeometry(makeGeometry(node.shape), tones), [node.shape, tones]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const target = node.position[1] + (active ? 0.1 : 0);
    g.position.y = animate ? THREE.MathUtils.lerp(g.position.y, target, 0.2) : target;
  });

  return (
    <group ref={group} position={node.position}>
      <mesh
        geometry={geometry}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(node.id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(node.id);
        }}
      >
        <meshBasicMaterial vertexColors />
        {node.shape !== "torus" && <Edges threshold={20} color={outline} lineWidth={active ? 1.6 : 1} />}
      </mesh>
    </group>
  );
}

function Packets({ color, animate }: { color: string; animate: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const packets = useMemo(
    () =>
      SYSTEM.routes.flatMap((route, i) => {
        const geometry = routeGeometry(route);
        return [0, 0.5].map((phase) => ({ geometry, phase: (phase + i * 0.17) % 1 }));
      }),
    []
  );

  useFrame(({ clock }) => {
    const m = mesh.current;
    if (!m) return;
    const time = animate ? clock.elapsedTime : 0;
    packets.forEach(({ geometry, phase }, i) => {
      const t = ((time * PACKET_SPEED) / geometry.total + phase) % 1;
      const scale = Math.max(Math.min(1, t / PACKET_FADE, (1 - t) / PACKET_FADE), 0.0001);
      scratch.position.set(...geometry.at(t));
      scratch.scale.setScalar(scale);
      scratch.updateMatrix();
      m.setMatrixAt(i, scratch.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, packets.length]}>
      <sphereGeometry args={[0.055, 16, 16]} />
      <meshBasicMaterial color={color} />
    </instancedMesh>
  );
}

/** A very small tilt toward the pointer while it is over the figure. */
function Tilt({ hovering, children }: { hovering: RefObject<boolean>; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => {
    const g = group.current;
    if (!g) return;
    const on = hovering.current;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, on ? pointer.x * 0.03 : 0, 0.06);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, on ? -pointer.y * 0.015 : 0, 0.06);
  });
  return <group ref={group}>{children}</group>;
}

export default function SystemScene({ activeId, animate, onHover, onSelect, onClear, onReady }: SceneProps) {
  const palette = usePalette();
  const hovering = useRef(false);

  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      frameloop={animate ? "always" : "demand"}
      onCreated={() => onReady()}
      onPointerMissed={() => onClear()}
      onPointerEnter={() => {
        hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      aria-hidden="true"
    >
      <Camera />
      <Tilt hovering={hovering}>
        {SYSTEM.edges.map((edge) => {
          const on = isEdgeActive(edge, activeId);
          return (
            <Line
              key={`${edge.from}-${edge.to}`}
              points={[SYSTEM.byId[edge.from].position, SYSTEM.byId[edge.to].position]}
              color={on ? palette.primary : palette.link}
              lineWidth={on ? 1.6 : 1}
              dashed={edge.async}
              dashSize={0.09}
              gapSize={0.07}
            />
          );
        })}
        <Packets color={palette.primary} animate={animate} />
        {SYSTEM.nodes.map((node) => (
          <ServiceNode
            key={node.id}
            node={node}
            tones={palette.tones}
            outline={node.id === activeId ? palette.primary : palette.line}
            active={node.id === activeId}
            animate={animate}
            onHover={onHover}
            onSelect={onSelect}
          />
        ))}
      </Tilt>
    </Canvas>
  );
}
