import { useRouter } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { sinnova } from "@/config/brands/sinnova";

import { scrollToTop } from "../../hooks/useLenis";

/**
 * Navy curtain with the Sinnova symbol between two pages (≈400ms). The curtain covers the
 * screen as soon as a navigation to another page starts, then wipes upward once the new page
 * is rendered. Reduced motion: no curtain, instant scroll to top.
 */
export function PageTransition() {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let covering = false;
    let anim: Animation | undefined;

    const offBefore = router.subscribe("onBeforeNavigate", (e) => {
      if (!e.pathChanged || !e.toLocation.pathname.startsWith("/ma")) return;
      if (reduce()) return;
      covering = true;
      anim?.cancel();
      el.style.visibility = "visible";
      anim = el.animate([{ transform: "translate3d(0,100%,0)" }, { transform: "translate3d(0,0,0)" }], {
        duration: 200,
        easing: "cubic-bezier(0.7, 0, 0.84, 0)",
        fill: "forwards",
      });
    });
    const offRendered = router.subscribe("onRendered", (e) => {
      if (!e.pathChanged) return;
      scrollToTop(true);
      if (!covering) return;
      covering = false;
      const cover = anim;
      const reveal = () => {
        anim = el.animate([{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(0,-100%,0)" }], {
          duration: 260,
          delay: 60,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards",
        });
        anim.onfinish = () => (el.style.visibility = "hidden");
      };
      if (cover && cover.playState === "running") cover.onfinish = reveal;
      else reveal();
    });
    return () => {
      offBefore();
      offRendered();
      anim?.cancel();
    };
  }, [router]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="sn-grain pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-sn-navy-deep"
      style={{ visibility: "hidden", transform: "translate3d(0,100%,0)" }}
    >
      <img src={sinnova.logoMark} alt="" width={96} height={96} className="size-20 opacity-90" />
    </div>
  );
}
