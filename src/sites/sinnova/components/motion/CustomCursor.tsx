import { useEffect, useRef, useState } from "react";

const LABELS: Record<string, string> = { view: "Voir", drag: "Glisser" };

/**
 * Desktop-only cursor companion: a small cyan dot following the pointer that grows into a
 * "Voir" pill over product cards ([data-cursor="view"]) and "Glisser" over sliders
 * ([data-cursor="drag"]). Decorative: the native cursor stays, nothing depends on it.
 * Mounted lazily by the layout (fine pointer, no reduced motion).
 */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let frame = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(target ? (LABELS[target.getAttribute("data-cursor") ?? ""] ?? null) : null);
    };
    const leave = () => {
      x = -100;
      y = -100;
    };
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[95]">
      <div
        className={
          label
            ? "-translate-x-1/2 -translate-y-1/2 rounded-full bg-sn-cyan px-4 py-2 text-xs font-semibold text-sn-navy-deep shadow-[0_0_24px_var(--sn-cyan)] transition-all duration-300"
            : "size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sn-cyan shadow-[0_0_12px_var(--sn-cyan)] transition-all duration-300"
        }
      >
        {label}
      </div>
    </div>
  );
}
