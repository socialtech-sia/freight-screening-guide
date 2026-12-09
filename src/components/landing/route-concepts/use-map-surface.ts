import { useEffect, useRef, useState } from "react";

interface View { x: number; y: number; zoom: number }
const INITIAL: View = { x: 0, y: 0, zoom: 1 };

export function useMapSurface(): { ref: React.RefObject<SVGSVGElement | null>; view: View; zoomBy: (factor: number) => void; reset: () => void } {
  const ref = useRef<SVGSVGElement>(null);
  const [view, setView] = useState<View>(INITIAL);
  const current = useRef(view);
  const update = (next: View): void => { current.current = next; setView(next); };
  const zoomAt = (factor: number, x: number, y: number): void => {
    const prev = current.current;
    const zoom = Math.max(1, Math.min(3, prev.zoom * factor));
    const ratio = zoom / prev.zoom;
    update(zoom === 1 ? INITIAL : { x: x - (x - prev.x) * ratio, y: y - (y - prev.y) * ratio, zoom });
  };
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const points = new Map<number, { x: number; y: number }>();
    const position = (event: PointerEvent | WheelEvent): { x: number; y: number } => {
      const point = svg.createSVGPoint();
      point.x = event.clientX; point.y = event.clientY;
      const matrix = svg.getScreenCTM();
      const local = matrix ? point.matrixTransform(matrix.inverse()) : point;
      return { x: local.x, y: local.y };
    };
    const wheel = (event: WheelEvent): void => {
      event.preventDefault();
      const p = position(event);
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1);
      zoomAt(Math.exp(-delta * 0.0015), p.x, p.y);
    };
    const down = (event: PointerEvent): void => { svg.setPointerCapture(event.pointerId); points.set(event.pointerId, position(event)); };
    const move = (event: PointerEvent): void => {
      const prev = points.get(event.pointerId);
      if (!prev) return;
      const next = position(event);
      if (points.size === 2) {
        const other = [...points.entries()].find(([id]) => id !== event.pointerId)?.[1];
        if (other) {
          const before = Math.hypot(prev.x - other.x, prev.y - other.y);
          if (before > 0) zoomAt(Math.hypot(next.x - other.x, next.y - other.y) / before, (next.x + other.x) / 2, (next.y + other.y) / 2);
        }
      } else {
        const v = current.current;
        update({ ...v, x: v.x + next.x - prev.x, y: v.y + next.y - prev.y });
      }
      points.set(event.pointerId, next);
    };
    const up = (event: PointerEvent): void => { points.delete(event.pointerId); };
    svg.addEventListener("wheel", wheel, { passive: false });
    svg.addEventListener("pointerdown", down);
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerup", up);
    svg.addEventListener("pointercancel", up);
    return () => {
      svg.removeEventListener("wheel", wheel); svg.removeEventListener("pointerdown", down);
      svg.removeEventListener("pointermove", move); svg.removeEventListener("pointerup", up); svg.removeEventListener("pointercancel", up);
    };
  }, []);
  return { ref, view, zoomBy: (factor) => {
    const box = ref.current?.viewBox.baseVal;
    zoomAt(factor, box ? box.x + box.width / 2 : 500, box ? box.y + box.height / 2 : 250);
  }, reset: () => update(INITIAL) };
}
