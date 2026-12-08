import { useId } from "react";

import type { ArtProps } from "./art-types";

/** Abstract layered enamel curves. */
export function EnamelArt({ className }: ArtProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="1" style={{ stopColor: "var(--brand-tint)" }} />
        </linearGradient>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--brand-accent)", stopOpacity: 0.35 }} />
          <stop offset="1" style={{ stopColor: "var(--brand-primary)", stopOpacity: 0.25 }} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-a)`} />
      <path d="M0 210C90 150 170 250 260 190S380 120 400 140V300H0z" fill={`url(#${id}-b)`} />
      <path d="M0 240C100 190 190 280 280 230S380 180 400 190V300H0z" className="fill-white/70" />
      <path d="M0 180C80 130 180 220 270 160S370 100 400 110" fill="none" className="stroke-brand-secondary/40" strokeWidth="1" />
      <path d="M0 160C80 110 180 200 270 140S370 80 400 90" fill="none" className="stroke-brand-accent/40" strokeWidth="1" />
    </svg>
  );
}
