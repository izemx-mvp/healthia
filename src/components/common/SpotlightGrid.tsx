import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Hairline grid lit by a soft spotlight that follows the cursor (desktop only).
 * Without a fine pointer or with reduced motion, the spotlight stays at its default spot.
 * Place it inside a `relative` parent; it fills it and ignores pointer events.
 */
export function SpotlightGrid({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = host.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    host.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 spotlight-grid", className)} />;
}
