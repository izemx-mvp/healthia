import { useEffect, type RefObject } from "react";

/**
 * GSAP ScrollTrigger batch reveal for the `[data-batch]` children of `ref`.
 * Client only (gsap is imported on demand). Elements already on screen, and every
 * element under prefers-reduced-motion, are left untouched, so nothing is hidden
 * in the server HTML.
 */
export function useScrollBatch(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const items = Array.from(root.querySelectorAll<HTMLElement>("[data-batch]")).filter(
          (el) => el.getBoundingClientRect().top > window.innerHeight * 0.85,
        );
        if (items.length === 0) return;
        gsap.set(items, { opacity: 0, y: 24 });
        ScrollTrigger.batch(items, {
          start: "top 85%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.06, overwrite: true }),
        });
      }, root);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [ref]);
}
