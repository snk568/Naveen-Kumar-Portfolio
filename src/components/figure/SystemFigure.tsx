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
  const active = activeId ? SYSTEM.byId[activeId] : null;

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

  const togglePin = (id: string) => setPinnedId((current) => (current === id ? null : id));

  return (
    <figure className="border border-border bg-card/40">
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        <span>{t.figure.label}</span>
        <span>{t.figure.title}</span>
      </div>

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
              onHover={setHoverId}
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
                  onMouseEnter={() => setHoverId(node.id)}
                  onMouseLeave={() => setHoverId(null)}
                  onFocus={() => setHoverId(node.id)}
                  onBlur={() => setHoverId(null)}
                  onClick={() => togglePin(node.id)}
                  className={`pointer-events-auto whitespace-nowrap border bg-background/85 px-1 py-px font-mono text-[9px] uppercase sm:px-1.5 sm:text-[10px] tracking-[0.1em] transition-colors focus-visible:outline-offset-1 ${
                    isActive ? "border-primary/50 text-primary" : "border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  {node.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <figcaption className="min-h-[9.5rem] border-t border-border px-4 py-3.5" aria-live="polite">
        {active ? (
          <div className="space-y-2">
            <p className="font-display text-base font-bold tracking-tight text-foreground">{active.name}</p>
            <p className="text-sm font-light leading-relaxed text-muted">{active.note}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {t.figure.usedIn}: <span className="text-primary">{active.usedIn.join(" · ")}</span>
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm font-light leading-relaxed text-muted">{t.figure.hint}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted" aria-label={t.figure.key}>
              <li className="flex items-center gap-2">
                <span className="h-px w-5 bg-[var(--iso-line)]" aria-hidden="true" />
                {t.figure.keySync}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 border-t border-dashed border-[var(--iso-line)]" aria-hidden="true" />
                {t.figure.keyAsync}
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                {t.figure.keyPacket}
              </li>
            </ul>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
