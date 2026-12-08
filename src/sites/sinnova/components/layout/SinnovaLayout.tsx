import { Outlet } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";

import { Toaster } from "@/components/ui/sonner";
import { sinnova } from "@/config/brands/sinnova";
import { BrandProvider } from "@/lib/brand-context";
import { rehydrateBrandStores } from "@/lib/stores/create-brand-store";
import { useHtmlTheme } from "@/lib/use-html-theme";

import { useSnUi } from "../../lib/ui-store";
import { CartPanel } from "./CartPanel";
import { FloatingActions } from "./FloatingActions";
import { Footer } from "./Footer";
import { MobileMenu } from "./MobileMenu";
import { Navbar } from "./Navbar";
import { PageTransition } from "./PageTransition";
import { ScrollProgress } from "./ScrollProgress";
import { SearchOverlay } from "./SearchOverlay";

// Client-only, lazy chunks: never loaded on mobile, with reduced motion or coarse pointers.
const SnSmoothScroll = lazy(() => import("./SnSmoothScroll"));
const CustomCursor = lazy(() => import("../motion/CustomCursor"));

/** Shell of the Sinnova site. Shared stores read the "ma:" keys through the brand context. */
export function SinnovaLayout({ children }: { children?: ReactNode }) {
  const [rich, setRich] = useState({ scroll: false, cursor: false });
  useHtmlTheme({ site: "sinnova" });

  useEffect(() => {
    void rehydrateBrandStores(sinnova.id).then(() => useSnUi.getState().set({ hydrated: true }));
    // Enables the intro pre-hide CSS (hero lines) only once JS runs.
    document.documentElement.classList.add("sn-js");
    const motionOk = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setRich({ scroll: motionOk, cursor: motionOk && fine });

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        useSnUi.getState().set({ searchOpen: true });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("sn-js");
      useSnUi.getState().set({ cartOpen: false, searchOpen: false, menuOpen: false, chatOpen: false });
    };
  }, []);

  return (
    <BrandProvider brand={sinnova}>
      <div className="sn-root relative flex min-h-screen flex-col">
        <a
          href="#contenu"
          className="sr-only z-[100] rounded-full bg-sn-navy px-5 py-2.5 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="contenu" className="flex-1">
          {children ?? <Outlet />}
        </main>
        <Footer />
        <CartPanel />
        <SearchOverlay />
        <MobileMenu />
        <FloatingActions />
        <PageTransition />
        <Toaster position="bottom-left" />
        {rich.scroll && (
          <Suspense fallback={null}>
            <SnSmoothScroll />
          </Suspense>
        )}
        {rich.cursor && (
          <Suspense fallback={null}>
            <CustomCursor />
          </Suspense>
        )}
      </div>
    </BrandProvider>
  );
}
