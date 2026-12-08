import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { FadeUp } from "../motion/FadeUp";
import { RevealText } from "../motion/RevealText";

interface SectionHeadingProps {
  eyebrow: string;
  /** One entry per line. */
  lines: ReactNode[];
  intro?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
  align?: "left" | "center";
  size?: "title" | "display";
}

/** Eyebrow with cyan dot, line-revealed display title, optional intro. */
export function SectionHeading({ eyebrow, lines, intro, dark = false, as = "h2", className, align = "left", size = "title" }: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <p className={cn("sn-eyebrow", dark ? "text-sn-mist" : "text-sn-navy", align === "center" && "justify-center")}>{eyebrow}</p>
      <RevealText
        as={as}
        lines={lines}
        className={cn(size === "display" ? "sn-display" : "sn-title", "mt-5", dark ? "text-white" : "text-sn-ink")}
      />
      {intro && (
        <FadeUp delay={150} className={cn("mt-6 max-w-2xl text-lg leading-relaxed", dark ? "text-white/75" : "text-sn-ink/75", align === "center" && "mx-auto")}>
          {intro}
        </FadeUp>
      )}
    </div>
  );
}
