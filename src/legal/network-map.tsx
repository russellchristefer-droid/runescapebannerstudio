import { useEffect, useRef, useState, type PointerEvent } from "react";

/** Native pixels of the exhibit still. Zoom never goes past this, so type stays sharp. */
const NATIVE_W = 4096;
const NATIVE_H = 3944;

export function NetworkMap({ src, href }: { src: string; href: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const zoomRef = useRef(1);
  const fitRef = useRef(0);
  const drag = useRef<{ x: number; y: number; sl: number; st: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(0);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;

    const measure = () => {
      const cw = el.parentElement?.clientWidth || el.clientWidth;
      if (cw < 8) return;
      fitRef.current = cw;
      setFit(cw);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const fitNow = fitRef.current || el.clientWidth;
      if (fitNow < 8) return;
      const prev = zoomRef.current;
      const max = NATIVE_W / fitNow;
      const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
      const next = Math.min(max, Math.max(1, prev * factor));
      if (Math.abs(next - prev) < 0.001) return;
      const rect = el.getBoundingClientRect();
      const ox = e.clientX - rect.left + el.scrollLeft;
      const oy = e.clientY - rect.top + el.scrollTop;
      const scale = next / prev;
      zoomRef.current = next;
      setZoom(next);
      el.scrollLeft = ox * scale - (e.clientX - rect.left);
      el.scrollTop = oy * scale - (e.clientY - rect.top);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  function zoomBy(factor: number) {
    const el = frame.current;
    const fitNow = fitRef.current;
    if (!el || fitNow < 8) return;
    const prev = zoomRef.current;
    const max = NATIVE_W / fitNow;
    const next = Math.min(max, Math.max(1, prev * factor));
    const rect = el.getBoundingClientRect();
    const cx = rect.left + el.clientWidth / 2;
    const cy = rect.top + el.clientHeight / 2;
    const ox = cx - rect.left + el.scrollLeft;
    const oy = cy - rect.top + el.scrollTop;
    const scale = next / prev;
    zoomRef.current = next;
    setZoom(next);
    el.scrollLeft = ox * scale - el.clientWidth / 2;
    el.scrollTop = oy * scale - el.clientHeight / 2;
  }

  function wholeChart() {
    const el = frame.current;
    zoomRef.current = 1;
    setZoom(1);
    el?.scrollTo(0, 0);
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0 || zoomRef.current <= 1.01) return;
    const el = frame.current;
    if (!el) return;
    drag.current = { x: e.clientX, y: e.clientY, sl: el.scrollLeft, st: el.scrollTop };
    setGrabbing(true);
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = frame.current;
    const start = drag.current;
    if (!el || !start) return;
    el.scrollLeft = start.sl - (e.clientX - start.x);
    el.scrollTop = start.st - (e.clientY - start.y);
  }

  function endDrag() {
    drag.current = null;
    setGrabbing(false);
  }

  const maxZoom = fit > 8 ? NATIVE_W / fit : 1;
  const sharp = fit > 8 ? Math.round(((fit * zoom) / NATIVE_W) * 100) : 0;
  const atNative = zoom >= maxZoom - 0.02;

  return (
    <figure className="legal-map">
      <figcaption className="legal-map-cap">
        <span className="legal-map-mark">Exhibit C</span>
        <strong>Jeffrey Epstein network chart</strong>
        <span>Third-party still. Whole map first. Zoom in to read. Sharpest at 100%.</span>
      </figcaption>

      <div className="legal-map-tools" role="toolbar" aria-label="Chart zoom">
        <button type="button" onClick={() => zoomBy(1.35)}>
          Zoom in
        </button>
        <button type="button" onClick={() => zoomBy(1 / 1.35)}>
          Zoom out
        </button>
        <button type="button" onClick={wholeChart}>
          Whole chart
        </button>
        <input
          className="legal-map-range"
          type="range"
          min={1}
          max={maxZoom}
          step={0.01}
          value={Math.min(zoom, maxZoom)}
          aria-label="Zoom"
          onChange={(e) => {
            const el = frame.current;
            const fitNow = fitRef.current;
            if (!el || fitNow < 8) return;
            const prev = zoomRef.current;
            const next = Number(e.target.value);
            const rect = el.getBoundingClientRect();
            const ox = el.clientWidth / 2 + el.scrollLeft;
            const oy = el.clientHeight / 2 + el.scrollTop;
            const scale = next / prev;
            zoomRef.current = next;
            setZoom(next);
            el.scrollLeft = ox * scale - el.clientWidth / 2;
            el.scrollTop = oy * scale - el.clientHeight / 2;
          }}
        />
        <span className="legal-map-pct" aria-live="polite">
          {atNative ? "Sharp 100%" : zoom <= 1.01 ? "Whole chart" : `${sharp}%`}
        </span>
      </div>

      <div
        ref={frame}
        className={
          grabbing
            ? "legal-map-view is-zoomed is-grabbing"
            : zoom > 1.01
              ? "legal-map-view is-zoomed"
              : "legal-map-view"
        }
        tabIndex={0}
        role="region"
        aria-label="Network chart. Scroll to look around. Wheel or the slider zooms in, up to the chart's own pixels."
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => {
          if (zoomRef.current > 1.05) {
            wholeChart();
            return;
          }
          const el = frame.current;
          const fitNow = fitRef.current;
          if (!el || fitNow < 8) return;
          const prev = zoomRef.current;
          const next = Math.min(NATIVE_W / fitNow, Math.max(prev * 2.2, 2));
          const rect = el.getBoundingClientRect();
          const ox = e.clientX - rect.left + el.scrollLeft;
          const oy = e.clientY - rect.top + el.scrollTop;
          const scale = next / prev;
          zoomRef.current = next;
          setZoom(next);
          el.scrollLeft = ox * scale - (e.clientX - rect.left);
          el.scrollTop = oy * scale - (e.clientY - rect.top);
        }}
        onKeyDown={(e) => {
          if (e.key === "+" || e.key === "=") {
            e.preventDefault();
            zoomBy(1.35);
          } else if (e.key === "-" || e.key === "_") {
            e.preventDefault();
            zoomBy(1 / 1.35);
          } else if (e.key === "0") {
            e.preventDefault();
            wholeChart();
          }
        }}
      >
        <img
          src={src}
          alt="Third-party chart of a Jeffrey Epstein network. Zoom in on this page to read it. The small print is not repeated as text."
          width={NATIVE_W}
          height={NATIVE_H}
          draggable={false}
          decoding="async"
          style={
            fit > 8
              ? { width: Math.round(fit * zoom), height: "auto", maxWidth: "none" }
              : { width: "100%", height: "auto" }
          }
        />
      </div>

      <p className="legal-map-open">
        <a href={href} target="_blank" rel="noopener noreferrer">
          Open the full chart
        </a>
        <span>Opens the still on its own, for a closer look.</span>
      </p>
    </figure>
  );
}
