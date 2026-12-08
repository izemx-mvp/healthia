import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Small mono "readout" label with a cyan dot, e.g. "RÉF. H-3301P" or "IMPORTATEUR OFFICIEL". */
export function MonoLabel({
  children,
  className,
  tone = "light",
  pulse = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  pulse?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-readout",
        tone === "dark" ? "text-white/70" : "text-brand-secondary",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full bg-brand-accent", pulse && "pulse-dot")} />
      {children}
    </span>
  );
}
