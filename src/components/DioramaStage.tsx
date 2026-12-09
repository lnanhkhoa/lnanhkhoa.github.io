import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { DioramaAnchor, DioramaController, DioramaId, TimeOfDay } from "../three/diorama";
import { useTheme } from "../lib/theme";
import { OBJECTS } from "../lib/sections";
import { Icon } from "../lib/icons";

// still-image fallback (no WebGL): anchors in % of the image box
const FALLBACK: Record<DioramaId, [number, number]> = { work: [50.7, 52.5], experience: [38, 27.9], skills: [60.6, 26.2], lab: [29.4, 36.6], about: [50, 19.9], contact: [72.7, 34.3] };
const IDS = Object.keys(OBJECTS) as DioramaId[];
// chrome drawn over the wallpaper: the 30px menu bar, and the hint + view controls stacked at the bottom
const WALL_CHROME = { insetTop: 30, insetBottom: 120 };

type Props = { mode: "wall" | "card"; interactive: boolean; insetLeft: number };

/**
 * Hosts the Three.js diorama plus its HTML labels. Labels are positioned imperatively
 * from the scene's anchor callback (runs per rendered frame) to avoid React re-renders.
 */
export default function DioramaStage({ mode, interactive, insetLeft }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<Partial<Record<DioramaId, HTMLAnchorElement | null>>>({});
  const ctl = useRef<DioramaController | null>(null);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const [hot, setHot] = useState<DioramaId | null>(null);
  const navigate = useNavigate();
  const navRef = useRef(navigate);
  // the room follows the theme: explicit Light/Dark pin day/night, Auto follows the HCMC clock
  const { pref, theme } = useTheme();
  const timeOfDay: TimeOfDay = pref === "auto" ? "auto" : pref === "dark" ? "night" : "day";
  const initial = useRef({ interactive, insetLeft, timeOfDay });
  initial.current = { interactive, insetLeft, timeOfDay };
  navRef.current = navigate;

  const place = (anchors: DioramaAnchor[]) => {
    for (const a of anchors) {
      const el = labelRefs.current[a.id];
      if (!el) continue;
      el.style.transform = `translate(${a.x}px, ${a.y}px) translate(-50%, calc(-100% - 12px))`;
      el.toggleAttribute("data-on", a.visible);
    }
  };

  useEffect(() => {
    let alive = true;
    const host = hostRef.current!;
    import("../three/diorama")
      .then(({ createDiorama }) => createDiorama(host, {
        insetLeft: initial.current.insetLeft,
        ...(mode === "wall" && WALL_CHROME),
        reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
        timeOfDay: initial.current.timeOfDay,
        onSelect: (id) => navRef.current(`/${OBJECTS[id].go}`),
        onHover: setHot,
        onAnchors: place,
      }))
      .then((c) => {
        if (!alive) { c.dispose(); return; }
        ctl.current = c;
        c.setInsetLeft(initial.current.insetLeft);
        c.setInteractive(initial.current.interactive);
        setReady(true);
      })
      .catch((err) => { console.warn("3D diorama unavailable, using still image.", err); if (alive) setFallback(true); });
    return () => { alive = false; ctl.current?.dispose(); ctl.current = null; };
  }, []);

  useEffect(() => { ctl.current?.setInteractive(interactive); }, [interactive]);
  useEffect(() => { ctl.current?.setInsetLeft(insetLeft); }, [insetLeft]);
  useEffect(() => { ctl.current?.setTimeOfDay(timeOfDay); }, [timeOfDay, theme]);

  // fallback: pin labels to the still image
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (!fallback) return;
    const pin = () => {
      const img = imgRef.current, host = hostRef.current;
      if (!img || !host) return;
      const r = img.getBoundingClientRect(), h = host.getBoundingClientRect();
      place(IDS.map((id) => ({ id, x: r.left - h.left + (r.width * FALLBACK[id][0]) / 100, y: r.top - h.top + (r.height * FALLBACK[id][1]) / 100, visible: true })));
    };
    pin();
    addEventListener("resize", pin);
    return () => removeEventListener("resize", pin);
  }, [fallback]);
  const labels = (
    <div className="labels" aria-hidden={mode === "wall" && !interactive}>
      {IDS.map((id) => {
        const o = OBJECTS[id];
        return (
          <a key={id} data-id={id} ref={(el) => { labelRefs.current[id] = el; }} className={`dlabel${hot === id ? " hot" : ""}`} href={`#/${o.go}`}
            aria-label={`${o.label} — ${o.sub}`} onMouseEnter={() => ctl.current?.highlight(id)} onMouseLeave={() => ctl.current?.highlight(null)}>
            <span className="pin" style={{ background: o.tint }} />
            <i style={{ background: o.tint }}><Icon name={o.icon} /></i>
            <span className="txt"><b>{o.label}</b><small>{o.sub}</small></span>
          </a>
        );
      })}
    </div>
  );

  const still = fallback && (
    <div className="fallback"><img ref={imgRef} src="assets/diorama-fallback.jpg" alt="Illustrated 3D diorama of Khoa's desk" onLoad={() => dispatchEvent(new Event("resize"))} /></div>
  );

  const controls = !fallback && ready && interactive && (
    <div className={`diorama-controls diorama-controls-${mode}`} role="group" aria-label="Room view controls">
      <button type="button" aria-label="Rotate room left" title="Rotate left" onClick={() => ctl.current?.rotateBy(-Math.PI / 12)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 8M4 4v6h6" /></svg>
      </button>
      <button type="button" aria-label="Zoom out room" title="Zoom out" onClick={() => ctl.current?.zoomBy(1 / 1.15)}>−</button>
      <button type="button" className="reset" onClick={() => ctl.current?.resetView()} title="Reset room view">Reset</button>
      <button type="button" aria-label="Zoom in room" title="Zoom in" onClick={() => ctl.current?.zoomBy(1.15)}>+</button>
      <button type="button" aria-label="Rotate room right" title="Rotate right" onClick={() => ctl.current?.rotateBy(Math.PI / 12)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10a8 8 0 1 0-1 8M20 4v6h-6" /></svg>
      </button>
    </div>
  );
  if (mode === "card") {
    return (
      <div className="m-dio">
        <div className="host" ref={hostRef}>{still}</div>
        {labels}
        {fallback && <span className="m-tip">Tap an object to explore</span>}
        {controls}
      </div>
    );
  }
  return (
    <>
      <div className="wall" ref={hostRef} aria-label="3D room: Khoa at his desk with his cat.">{still}</div>
      {labels}
      {controls}
      <div className="hint">{fallback ? "Click a station to explore" : "Drag to rotate · Scroll to zoom · Click a station to explore"}</div>
    </>
  );
}
