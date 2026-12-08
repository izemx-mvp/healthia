import { useId } from "react";

import type { ArtProps } from "./art-types";

export function SyringeArt({ label, className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--brand-accent)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-secondary)" }} />
        </linearGradient>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.7" />
          <stop offset="0.5" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="168" rx="62" ry="7" className="fill-brand-primary/10" />
      <g transform="rotate(-32 100 100)">
        <rect x="14" y="86" width="10" height="28" rx="3" className="fill-white stroke-brand-primary/30" />
        <rect x="22" y="94" width="40" height="12" rx="3" className="fill-white stroke-brand-primary/25" />
        <rect x="54" y="70" width="8" height="60" rx="3" className="fill-brand-primary" />
        <rect x="60" y="78" width="92" height="44" rx="12" fill={`url(#${id}-b)`} />
        <rect x="60" y="78" width="92" height="44" rx="12" fill={`url(#${id}-g)`} />
        <rect x="74" y="84" width="62" height="32" rx="5" className="fill-white/95" />
        <rect x="80" y="104" width="34" height="3" rx="1.5" className="fill-brand-accent" />
        {label && (
          <text x="80" y="98" className="fill-brand-primary font-display" fontSize="9" fontWeight="800">
            {label}
          </text>
        )}
        <path d="M152 86h12l22 9v10l-22 9h-12z" className="fill-brand-primary" />
        <rect x="185" y="97" width="10" height="6" rx="2" className="fill-brand-primary/70" />
      </g>
    </svg>
  );
}
