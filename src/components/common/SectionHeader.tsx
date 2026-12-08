import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  number?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}

/**
 * Lab-style section label: mono "01 — EYEBROW" readout with measurement ticks, then a large
 * display title. Same API as before, so every page picks up the new look.
 */
export function SectionHeader({
  number,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  action,
  className,
  as: Heading = "h2",
}: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "items-center text-center md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {(number || eyebrow) && (
          <p
            className={cn(
              "mb-5 flex items-center gap-3 text-readout",
              dark ? "text-brand-accent" : "text-brand-secondary",
              align === "center" && "justify-center",
            )}
          >
            {number && (
              <span
                className={cn(
                  "inline-flex h-6 items-center rounded-full border px-2.5 tabular-nums",
                  dark ? "border-white/20 text-white" : "border-brand-secondary/30 bg-card text-primary",
                )}
              >
                {number}
              </span>
            )}
            {eyebrow && <span>{eyebrow}</span>}
            <span
              aria-hidden
              className={cn(
                "hidden h-2 w-16 bg-ruler sm:block",
                dark ? "opacity-40 invert" : "opacity-70",
              )}
            />
          </p>
        )}
        <Heading
          className={cn(
            "text-balance text-[2rem] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]",
            dark ? "text-white" : "text-primary",
          )}
        >
          {title}
        </Heading>
        {description && (
          <p
            className={cn(
              "mt-5 max-w-2xl text-base sm:text-lg",
              dark ? "text-white/70" : "text-muted-foreground",
              align === "center" && "mx-auto",
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
