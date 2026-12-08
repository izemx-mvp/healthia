import { useEffect, useRef, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

import { useReveal } from "../../hooks/useReveal";

interface RevealTextProps {
  /** One entry per visual line (authored line breaks keep the typography under control). */
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  lineClassName?: string;
  /**
   * "scroll": revealed when scrolled into view.
   * "intro": above-the-fold headline, revealed right after hydration (hero).
   */
  mode?: "scroll" | "intro";
  delay?: number;
}

/** Line-by-line mask reveal: each line slides up from behind its mask (stagger 80ms). */
export function RevealText({ lines, as: Tag = "h2", className, lineClassName, mode = "scroll", delay = 0 }: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, {
    selector: "[data-line]",
    from: { opacity: 1, transform: "translate3d(0, 105%, 0)" },
    duration: 900,
    stagger: 80,
    delay,
  });

  useEffect(() => {
    if (mode !== "intro") return;
    const root = ref.current;
    if (!root) return;
    const lineEls = Array.from(root.querySelectorAll<HTMLElement>("[data-line]"));
    const rich = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;
    if (!rich) {
      root.removeAttribute("data-intro");
      return;
    }
    const anims = lineEls.map((el, i) =>
      el.animate([{ transform: "translate3d(0, 105%, 0)" }, { transform: "none" }], {
        duration: 1000,
        delay: delay + 120 + i * 80,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      }),
    );
    // The CSS pre-hide (see .sn-js [data-intro]) is lifted as soon as WAAPI holds the start frame.
    root.removeAttribute("data-intro");
    return () => anims.forEach((a) => a.cancel());
  }, [mode, delay]);

  return (
    <Tag ref={ref} className={className} {...(mode === "intro" ? { "data-intro": "" } : {})}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <span data-line className={cn("block will-change-transform", lineClassName)}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
