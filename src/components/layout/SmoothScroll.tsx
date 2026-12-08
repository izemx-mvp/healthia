import { useEffect } from "react";

import { setLenis } from "@/lib/smooth-scroll";
import { useUi } from "@/lib/stores/ui";

/**
 * Lenis smooth scrolling synced with GSAP ScrollTrigger. Client only: loaded with
 * React.lazy after hydration, and only on desktop without reduced motion.
 * Scrollable panels opt out with the `data-lenis-prevent` attribute.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);

      // Freeze page scrolling while a modal surface is open.
      const unsub = useUi.subscribe((s) => {
        if (s.cartOpen || s.searchOpen || s.mobileMenuOpen) lenis.stop();
        else lenis.start();
      });

      cleanup = () => {
        unsub();
        gsap.ticker.remove(tick);
        setLenis(null);
        lenis.destroy();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return null;
}
