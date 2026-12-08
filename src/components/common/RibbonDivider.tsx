import { useId } from "react";

import { cn } from "@/lib/utils";

/** Thin S-ribbon used as a section divider. */
export function RibbonDivider({ className, flip = false }: { className?: string; flip?: boolean }) {
  const id = useId();
  return (
    <div aria-hidden="true" className={cn("relative h-10 w-full overflow-hidden sm:h-14", className)}>
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        className={cn("absolute inset-0 h-full w-full", flip && "-scale-x-100")}
      >
        <defs>
          <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" style={{ stopColor: "var(--brand-accent)", stopOpacity: 0 }} />
            <stop offset="0.25" style={{ stopColor: "var(--brand-accent)" }} />
            <stop offset="0.6" style={{ stopColor: "var(--brand-secondary)" }} />
            <stop offset="1" style={{ stopColor: "var(--brand-primary)", stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        <path d="M0 20C300 20 400 44 600 40S900 14 1200 22V30C900 22 800 50 600 50S300 30 0 28Z" fill={`url(#${id}-g)`} />
        <path d="M0 34C300 34 420 56 600 54S900 30 1200 36" fill="none" className="stroke-brand-secondary/25" strokeWidth="1" />
      </svg>
    </div>
  );
}
