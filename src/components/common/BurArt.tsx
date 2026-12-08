import { useId } from "react";

import type { ArtProps } from "./art-types";

/** Rotary instrument: polished shank, neck and a diamond-grit head. */
export function BurArt({ className }: ArtProps) {
  const id = useId();
  const grit = Array.from({ length: 42 }, (_, i) => ({
    x: 132 + ((i * 37) % 40),
    y: 86 + ((i * 53) % 28),
    r: 1 + ((i * 7) % 3) * 0.45,
  }));
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="0.45" style={{ stopColor: "var(--brand-tint)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-secondary)", stopOpacity: 0.55 }} />
        </linearGradient>
        <linearGradient id={`${id}-h`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--brand-accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-primary)" }} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="70" ry="6" className="fill-brand-primary/10" />
      <g transform="rotate(-28 100 100)">
        <rect x="20" y="93" width="92" height="14" rx="4" fill={`url(#${id}-s)`} className="stroke-brand-primary/20" />
        <rect x="30" y="91" width="6" height="18" rx="1.5" className="fill-brand-accent" />
        <path d="M112 95h14l6 3v4l-6 3h-14z" fill={`url(#${id}-s)`} />
        <path d="M130 86h30c10 0 18 6 18 14s-8 14-18 14h-30z" fill={`url(#${id}-h)`} />
        {grit.map((g, i) => (
          <circle key={i} cx={g.x} cy={g.y} r={g.r} className="fill-white/50" />
        ))}
      </g>
    </svg>
  );
}
