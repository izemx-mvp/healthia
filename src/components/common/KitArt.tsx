import { useId } from "react";

import type { ArtProps } from "./art-types";

export function KitArt({ label, className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--brand-accent)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--brand-secondary)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-primary)" }} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="166" rx="74" ry="8" className="fill-brand-primary/10" />
      {/* box: top, front, side */}
      <path d="M36 70l64-26 64 26-64 26z" className="fill-white stroke-brand-primary/20" />
      <path d="M36 70v70l64 26V96z" className="fill-brand-tint stroke-brand-primary/20" />
      <path d="M164 70v70l-64 26V96z" className="fill-white stroke-brand-primary/20" />
      {/* ribbon band on front */}
      <path d="M36 96l64 26v18l-64-26z" fill={`url(#${id}-r)`} />
      <path d="M164 96l-64 26v18l64-26z" fill={`url(#${id}-r)`} opacity="0.85" />
      {/* syringes peeking from the open top */}
      <rect x="78" y="40" width="12" height="40" rx="5" transform="rotate(-8 84 60)" className="fill-brand-secondary" />
      <rect x="98" y="34" width="12" height="44" rx="5" transform="rotate(4 104 56)" className="fill-brand-accent" />
      <rect x="116" y="42" width="12" height="38" rx="5" transform="rotate(12 122 60)" className="fill-brand-primary" />
      {label && (
        <text
          x="110"
          y="199"
          transform="matrix(1 -0.406 0 1 0 0)"
          className="fill-brand-primary font-display"
          fontSize="11"
          fontWeight="800"
        >
          {label}
        </text>
      )}
    </svg>
  );
}
