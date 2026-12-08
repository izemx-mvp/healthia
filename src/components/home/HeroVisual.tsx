import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

import { readBrandPalette, hasWebGL, type BrandPalette } from "@/lib/brand-colors";
import { cn } from "@/lib/utils";

import { HeroCards } from "./HeroCards";
import { HeroStatic } from "./HeroStatic";

const HeroScene = lazy(() => import("./HeroScene"));

/**
 * Right side of the hero. The static visual is server-rendered; on capable desktops the
 * WebGL scene is loaded after hydration and fades in over it. Product cards stay HTML.
 */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [palette, setPalette] = useState<BrandPalette | null>(null);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const capable =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      hasWebGL();
    if (!capable) return;
    setPalette(readBrandPalette(el));
    const io = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div className={cn("transition-opacity duration-700", ready && "opacity-0")}>
        <HeroStatic />
      </div>
      {palette && (
        <div className={cn("absolute inset-[-8%] transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
          <Suspense fallback={null}>
            <SceneMount onReady={() => setReady(true)}>
              <HeroScene palette={palette} active={inView} />
            </SceneMount>
          </Suspense>
        </div>
      )}
      <HeroCards />
    </div>
  );
}

function SceneMount({ children, onReady }: { children: ReactNode; onReady: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onReady, 120);
    return () => window.clearTimeout(id);
  }, [onReady]);
  return <>{children}</>;
}
