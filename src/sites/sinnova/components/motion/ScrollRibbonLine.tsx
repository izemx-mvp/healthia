import { useEffect, useRef, useState } from "react";

/**
 * The page-long cyan S-line (logo ribbon) running behind the home sections. It draws itself
 * with the scroll progress of its parent (which must be `relative`). Static and fully drawn,
 * at low opacity, on mobile and with reduced motion.
 */
export function ScrollRibbonLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [size, setSize] = useState({ w: 1000, h: 4000 });

  // Follow the parent's size: the path is rebuilt as wide S-curves down the full height.
  useEffect(() => {
    const parent = svgRef.current?.parentElement;
    if (!parent) return;
    const ro = new ResizeObserver(([e]) => {
      if (e) setSize({ w: e.contentRect.width, h: e.contentRect.height });
    });
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const path = pathRef.current;
    const parent = svgRef.current?.parentElement;
    if (!path || !parent) return;
    const rich = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    if (!rich) {
      path.style.strokeDashoffset = "0";
      return;
    }
    let frame = 0;
    const update = () => {
      const r = parent.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      path.style.strokeDashoffset = `${len * (1 - p)}`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [size]);

  const { w, h } = size;
  const turns = Math.max(3, Math.round(h / 1100));
  const seg = h / turns;
  let d = `M ${w * 0.5} 0`;
  for (let i = 0; i < turns; i++) {
    const y0 = i * seg;
    const left = i % 2 === 0;
    const x = left ? w * 0.08 : w * 0.92;
    d += ` C ${x} ${y0 + seg * 0.15}, ${x} ${y0 + seg * 0.85}, ${w * 0.5} ${y0 + seg}`;
  }

  return (
    <svg
      ref={svgRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
    >
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="var(--sn-cyan)"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="opacity-40 md:opacity-60"
      />
    </svg>
  );
}
