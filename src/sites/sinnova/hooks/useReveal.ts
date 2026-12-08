import { useEffect, type RefObject } from "react";

export interface RevealOptions {
  /** Children to animate (CSS selector relative to the root); the root itself when omitted. */
  selector?: string;
  /** Start state on desktop; mobile always uses a simple fade. */
  from?: { opacity?: number; transform?: string };
  duration?: number;
  delay?: number;
  stagger?: number;
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Scroll reveal with zero risk for SSR and no-JS: the server HTML is fully visible.
 * After mount, only elements still below the fold are hidden, then revealed when they
 * enter the viewport (WAAPI, transform/opacity only). Mobile → simple fade.
 * prefers-reduced-motion → nothing moves.
 */
export function useReveal(ref: RefObject<HTMLElement | null>, opts: RevealOptions = {}) {
  const { selector, from, duration = 800, delay = 0, stagger = 60 } = opts;
  const fromOpacity = from?.opacity ?? 0;
  const fromTransform = from?.transform ?? "translate3d(0, 24px, 0)";

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at mount: leave it as rendered (no flash).
    if (root.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    const targets = selector ? Array.from(root.querySelectorAll<HTMLElement>(selector)) : [root];
    if (targets.length === 0) return;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const start = { opacity: String(fromOpacity), transform: desktop ? fromTransform : "none" };
    for (const t of targets) Object.assign(t.style, start);

    const animations: Animation[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        targets.forEach((t, i) => {
          const a = t.animate([start, { opacity: "1", transform: "none" }], {
            duration: desktop ? duration : 500,
            delay: delay + i * stagger,
            easing: EASE,
            fill: "both",
          });
          a.onfinish = () => {
            t.style.opacity = "";
            t.style.transform = "";
            a.cancel();
          };
          animations.push(a);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(root);

    return () => {
      io.disconnect();
      for (const a of animations) a.cancel();
      for (const t of targets) {
        t.style.opacity = "";
        t.style.transform = "";
      }
    };
  }, [ref, selector, fromOpacity, fromTransform, duration, delay, stagger]);
}
