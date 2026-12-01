"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { SYSTEM } from "@/lib/systemLayout";
import { useTranslation } from "@/hooks/useTranslation";
import { SystemDiagramSvg } from "./SystemDiagramSvg";

const SystemScene = dynamic(() => import("./SystemScene"), { ssr: false });

/* ---------- Capability checks (client only; the server always renders the SVG) ---------- */

function mediaStore(query: string) {
  return {
    subscribe(onChange: () => void) {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    get: () => window.matchMedia(query).matches,
  };
}

const desktop = mediaStore("(min-width: 768px)");
const reducedMotion = mediaStore("(prefers-reduced-motion: reduce)");

let webglSupport: boolean | undefined;
function hasWebGL(): boolean {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

const serverFalse = () => false;

/* ---------- Figure ---------- */

export function SystemFigure() {
  const { t } = useTranslation();
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const activeId = hoverId ?? pinnedId;

  const isDesktop = useSyncExternalStore(desktop.subscribe, desktop.get, serverFalse);
  const prefersReducedMotion = useSyncExternalStore(reducedMotion.subscribe, reducedMotion.get, serverFalse);
  const canUse3D = isDesktop && hasWebGL();

  // Load the 3D chunk only once the figure is on screen and the browser is idle.
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [requested, setRequested] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    let idle: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && idle === undefined) {
          const load = () => setRequested(true);
          idle =
            typeof window.requestIdleCallback === "function"
              ? window.requestIdleCallback(load, { timeout: 1500 })
              : window.setTimeout(load, 300);
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const show3D = canUse3D && requested;
  const showingScene = show3D && sceneReady;
  const { width, height } = SYSTEM.bounds;

  // The card keeps the last component while it fades out, so it never empties mid-transition.
  const [lastShownId, setLastShownId] = useState<string | null>(null);
  const hover = (id: string | null) => {
    setHoverId(id);
    if (id) setLastShownId(id);
  };
  const togglePin = (id: string) => {
    setLastShownId(id);
    setPinnedId((current) => (current === id ? null : id));
  };
  const shownId = activeId ?? lastShownId;
  const shown = shownId ? SYSTEM.byId[shownId] : null;
  const cardVisible = activeId !== null;
  // Top-row components get the card below their label; lower ones get it above the shape.
  const below = shown ? shown.v <= 1 : true;

  return (
    <figure className="border border-border bg-card/40">
      <figcaption className="border-b border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        {t.figure.title}
      </figcaption>

      <div
        ref={stage}
        className="figure-grid relative w-full"
        style={{ aspectRatio: `${width} / ${height}`, cursor: hoverId ? "pointer" : undefined }}
      >
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{ opacity: showingScene ? 0 : 1 }}
        >
          <SystemDiagramSvg activeId={activeId} />
        </div>

        {show3D && (
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: showingScene ? 1 : 0 }}
          >
            <SystemScene
              activeId={activeId}
              animate={inView && !prefersReducedMotion}
              onHover={hover}
              onSelect={togglePin}
              onClear={() => setPinnedId(null)}
              onReady={() => setSceneReady(true)}
            />
          </div>
        )}

        {/* Labels double as the accessible legend: focus or hover one to highlight its node. */}
        <ul className="pointer-events-none absolute inset-0" aria-label={t.figure.legend}>
          {SYSTEM.nodes.map((node) => {
            const isActive = node.id === activeId;
            return (
              <li
                key={node.id}
                className="absolute -translate-x-1/2"
                style={{ left: `${node.labelAt.left}%`, top: `${node.labelAt.top}%` }}
              >
                <button
                  type="button"
                  aria-pressed={pinnedId === node.id}
                  onMouseEnter={() => hover(node.id)}
                  onMouseLeave={() => hover(null)}
                  onFocus={() => hover(node.id)}
                  onBlur={() => hover(null)}
                  onClick={() => togglePin(node.id)}
                  className={`pointer-events-auto whitespace-nowrap border bg-background/85 px-1 py-px font-mono text-[9px] uppercase tracking-[0.1em] transition-colors duration-300 focus-visible:outline-offset-1 sm:px-1.5 sm:text-[10px] ${
                    isActive ? "border-primary/50 text-primary" : "border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  {node.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Hover card: fades in next to the component and glides between components. */}
        {shown && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 w-[17rem] max-w-[calc(100%-1rem)] border border-border border-l-2 border-l-primary bg-background px-3.5 py-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] transition-[opacity,transform,left,top] duration-300 ease-out"
            style={{
              left: `clamp(0.5rem, calc(${shown.labelAt.left}% - 8.5rem), calc(100% - 17.5rem))`,
              top: below ? `calc(${shown.labelAt.top}% + 1.6rem)` : `calc(${shown.topEdge}% - 0.6rem)`,
              opacity: cardVisible ? 1 : 0,
              transform: `translateY(calc(${below ? "0%" : "-100%"} + ${cardVisible ? 0 : below ? -6 : 6}px))`,
            }}
          >
            <div key={shown.id} className="figure-fade space-y-1.5">
              <p className="font-display text-sm font-bold tracking-tight text-foreground">{shown.name}</p>
              <p className="text-xs font-light leading-relaxed text-muted">{shown.note}</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted">
                {t.figure.usedIn}: <span className="text-primary">{shown.usedIn.join(" · ")}</span>
              </p>
            </div>
          </div>
        )}

        {/* Screen readers get the same details through a live region. */}
        <p className="sr-only" aria-live="polite">
          {activeId && shown ? `${shown.name}. ${shown.note} ${t.figure.usedIn}: ${shown.usedIn.join(", ")}.` : ""}
        </p>
      </div>
    </figure>
  );
}
