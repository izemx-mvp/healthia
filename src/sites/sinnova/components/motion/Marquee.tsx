import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop at rest. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  /** Accessible label; the moving copies are hidden from assistive tech. */
  label?: string;
}

/**
 * Infinite marquee (two copies, -50% loop). Speed follows scroll velocity, pauses on hover
 * and keyboard focus. Reduced motion: static row.
 */
export function Marquee({ children, duration = 40, reverse = false, className, label }: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = track.animate([{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(-50%,0,0)" }], {
      duration: duration * 1000,
      iterations: Infinity,
      direction: reverse ? "reverse" : "normal",
    });
    let target = 1;
    let rate = 1;
    let paused = false;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let frame = 0;
    const onScroll = () => {
      const now = performance.now();
      const v = Math.abs(window.scrollY - lastY) / Math.max(1, now - lastT); // px per ms
      lastY = window.scrollY;
      lastT = now;
      target = 1 + Math.min(v * 2.2, 4);
    };
    const tick = () => {
      target += (1 - target) * 0.04; // velocity boost decays back to rest speed
      rate += ((paused ? 0 : target) - rate) * 0.12;
      anim.playbackRate = Math.max(0, rate);
      frame = requestAnimationFrame(tick);
    };
    const pause = () => (paused = true);
    const play = () => (paused = false);
    window.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerenter", pause);
    track.addEventListener("pointerleave", play);
    track.addEventListener("focusin", pause);
    track.addEventListener("focusout", play);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      anim.cancel();
      window.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerenter", pause);
      track.removeEventListener("pointerleave", play);
      track.removeEventListener("focusin", pause);
      track.removeEventListener("focusout", play);
    };
  }, [duration, reverse]);

  return (
    <div className={cn("overflow-hidden", className)} role={label ? "region" : undefined} aria-label={label}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
