import { lazy, Suspense, useEffect, useState } from "react";

import { hasImage } from "@/lib/images";

import { snMedia } from "../../data/media";
import { SiteImage } from "../common/SiteImage";
import { RibbonSvg } from "./RibbonSvg";

const HeroScene = lazy(() => import("./HeroScene"));

function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Hero visual: hero.webp (hero-mobile.webp below 768px) — or the SVG ribbon until delivered —
 * is always rendered (SSR, mobile, reduced motion, no WebGL); on capable desktops the R3F scene
 * is lazy-loaded and fades in over it. The image sits on the right so the headline stays clear.
 */
export function HeroVisual() {
  const [use3d, setUse3d] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches && webglAvailable();
    if (!ok) return;
    // Wait for the browser to be idle so the 3D chunk never competes with the first paint.
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(() => setUse3d(true)) : window.setTimeout(() => setUse3d(true), 600);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {hasImage(snMedia.hero.src) ? (
        <div className={`absolute inset-0 transition-opacity duration-1000 md:left-[44%] ${ready ? "md:opacity-0" : ""}`}>
          <SiteImage
            slot="hero"
            priority
            alt=""
            sizes="(min-width: 768px) 62vw, 100vw"
            className="size-full rounded-none bg-transparent opacity-45 md:opacity-100"
            position="50% 40%"
          />
          {/* Blend the image into the navy field behind the headline. */}
          <span className="absolute inset-0 bg-gradient-to-b from-sn-navy-deep/70 via-transparent to-sn-navy-deep md:bg-gradient-to-r md:from-sn-navy-deep md:via-sn-navy-deep/10 md:to-transparent" />
        </div>
      ) : (
        <RibbonSvg
          className={`absolute -right-24 top-24 w-[34rem] opacity-60 transition-opacity duration-1000 md:right-0 md:top-1/2 md:w-[46rem] md:-translate-y-1/2 md:opacity-90 lg:right-[4%] ${ready ? "md:opacity-0" : ""}`}
        />
      )}
      {use3d && (
        <Suspense fallback={null}>
          <div className={`absolute inset-y-0 right-0 w-full transition-opacity duration-1000 lg:w-[62%] ${ready ? "opacity-100" : "opacity-0"}`}>
            <HeroScene onReady={() => setReady(true)} />
          </div>
        </Suspense>
      )}
    </div>
  );
}
