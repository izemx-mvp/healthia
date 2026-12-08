import { useId } from "react";

import { cn } from "@/lib/utils";

interface RibbonArtProps {
  className?: string;
  /** Adds the thin highlight line along the top edge. */
  highlight?: boolean;
}

/** The flowing S-shaped ribbon echoing the "H" of the logo, in the brand gradient. */
export function RibbonArt({ className, highlight = true }: RibbonArtProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 800 400"
      className={cn("pointer-events-none", className)}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--brand-accent)" }} />
          <stop offset="0.55" style={{ stopColor: "var(--brand-secondary)" }} />
          <stop offset="1" style={{ stopColor: "var(--brand-primary)" }} />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.35" />
          <stop offset="0.4" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M-10 90C220 80 300 230 520 250S760 300 810 300V380C700 380 600 340 500 330 280 310 200 170-10 170Z"
        fill={`url(#${id}-g)`}
      />
      <path
        d="M-10 90C220 80 300 230 520 250S760 300 810 300V380C700 380 600 340 500 330 280 310 200 170-10 170Z"
        fill={`url(#${id}-s)`}
      />
      {highlight && (
        <path
          d="M-10 104C220 94 300 244 520 264S760 314 810 314"
          fill="none"
          stroke="white"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}
