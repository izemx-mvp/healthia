import { useEffect } from "react";

import { useLenisStore } from "../../hooks/useLenis";
import { useSnUi } from "../../lib/ui-store";

/**
 * Lenis smooth scroll synced with GSAP ScrollTrigger (one ticker). Lazy-loaded by the
 * layout on desktop without reduced motion; stopped while an overlay is open; destroyed
 * on unmount (e.g. when leaving /ma).
 */
export default function SnSmoothScroll() {
  useEffect(() => {
    let destroy: (() => void) | undefined;
    let cancelled = false;
    void (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      useLenisStore.getState().setLenis(lenis);
      const unsub = useSnUi.subscribe((s) => {
        if (s.cartOpen || s.searchOpen || s.menuOpen) lenis.stop();
        else lenis.start();
      });
      destroy = () => {
        unsub();
        gsap.ticker.remove(raf);
        lenis.destroy();
        useLenisStore.getState().setLenis(null);
      };
    })();
    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);
  return null;
}
