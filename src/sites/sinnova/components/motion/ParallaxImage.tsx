import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Subtle vertical parallax of its content (max ±`amount` px, 40 by default). Desktop, no reduced motion. */
export function ParallaxImage({ children, className, amount = 40 }: { children: ReactNode; className?: string; amount?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    if (!window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    let visible = false;
    const update = () => {
      const r = o.getBoundingClientRect();
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2 + r.height / 2);
      i.style.transform = `translate3d(0, ${(-p * amount).toFixed(1)}px, 0) scale(1.08)`;
    };
    const onScroll = () => {
      if (!visible) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = Boolean(e?.isIntersecting);
      if (visible) update();
    });
    io.observe(o);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      i.style.transform = "";
    };
  }, [amount]);

  return (
    <div ref={outer} className={cn("overflow-hidden", className)}>
      <div ref={inner} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
