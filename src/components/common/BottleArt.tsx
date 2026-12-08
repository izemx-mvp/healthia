import { useId } from "react";

import type { ArtProps } from "./art-types";

export function BottleArt({ label, className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--brand-primary)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--brand-secondary)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-primary)" }} />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.3" stopColor="white" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="172" rx="48" ry="6" className="fill-brand-primary/10" />
      {/* dropper cap */}
      <path d="M90 22c0-4 3-6 10-6s10 2 10 6l4 30H86z" className="fill-white stroke-brand-primary/25" />
      <rect x="80" y="50" width="40" height="22" rx="5" className="fill-brand-primary" />
      {/* body */}
      <rect x="64" y="70" width="72" height="100" rx="16" fill={`url(#${id}-b)`} />
      <rect x="64" y="70" width="72" height="100" rx="16" fill={`url(#${id}-s)`} />
      <rect x="72" y="100" width="56" height="44" rx="6" className="fill-white/95" />
      <rect x="78" y="128" width="30" height="3" rx="1.5" className="fill-brand-accent" />
      <rect x="78" y="134" width="20" height="3" rx="1.5" className="fill-brand-secondary/40" />
      {label && (
        <text x="78" y="118" className="fill-brand-primary font-display" fontSize="10" fontWeight="800">
          {label}
        </text>
      )}
    </svg>
  );
}
