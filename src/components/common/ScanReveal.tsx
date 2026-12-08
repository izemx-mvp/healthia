import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { easeOut, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ScanRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** "x": the beam sweeps left to right; "y": top to bottom. */
  axis?: "x" | "y";
}

/**
 * Healthia signature reveal: a cyan light beam sweeps across the element and uncovers it.
 * The content is in the server HTML; under reduced motion it simply fades in.
 */
export function ScanReveal({ children, className, delay = 0, axis = "x" }: ScanRevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.5, delay }}
      >
        {children}
      </motion.div>
    );
  }
  const hidden = axis === "x" ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)";
  return (
    <motion.div
      className={cn("relative", className)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <motion.div
        className="h-full w-full"
        variants={{
          hidden: { clipPath: hidden },
          show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.1, delay, ease: easeOut } },
        }}
      >
        {children}
      </motion.div>
      <motion.span
        aria-hidden
        className={cn(
          "beam pointer-events-none absolute z-10",
          axis === "x" ? "inset-y-0 w-[3px]" : "inset-x-0 h-[3px]",
        )}
        style={axis === "x" ? { background: "var(--brand-accent)" } : undefined}
        variants={{
          hidden: axis === "x" ? { left: "0%", opacity: 0 } : { top: "0%", opacity: 0 },
          show:
            axis === "x"
              ? { left: ["0%", "100%"], opacity: [0, 1, 1, 0], transition: { duration: 1.1, delay, ease: easeOut } }
              : { top: ["0%", "100%"], opacity: [0, 1, 1, 0], transition: { duration: 1.1, delay, ease: easeOut } },
        }}
      />
    </motion.div>
  );
}
