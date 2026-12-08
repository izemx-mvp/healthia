import { Outlet } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";

import { Toaster } from "@/components/ui/sonner";
import type { Brand } from "@/config/brands";
import { BrandProvider } from "@/lib/brand-context";
import { rehydrateBrandStores } from "@/lib/stores/create-brand-store";
import { useUi } from "@/lib/stores/ui";
import { useHtmlTheme } from "@/lib/use-html-theme";

import { CartDrawer } from "./CartDrawer";
import { FloatingButtons } from "./FloatingButtons";
import { MobileMenu } from "./MobileMenu";
import { PageTransition } from "./PageTransition";
import { SearchPalette } from "./SearchPalette";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TopBar } from "./TopBar";

const SmoothScroll = lazy(() => import("./SmoothScroll"));

/** Global layout of a country site: theme wrapper, chrome, overlays, then the page. */
export function BrandLayout({ brand }: { brand: Brand }) {
  const [smooth, setSmooth] = useState(false);
  useHtmlTheme({ brand: brand.id });

  useEffect(() => {
    void rehydrateBrandStores(brand.id).then(() => useUi.getState().setHydrated());
  }, [brand.id]);

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSmooth(ok);
  }, []);

  return (
    <BrandProvider brand={brand}>
      <div data-brand={brand.id} className="flex min-h-screen flex-col bg-background text-foreground">
        <a
          href="#contenu"
          className="sr-only z-[60] rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <TopBar />
        <SiteHeader />
        <main id="contenu" className="flex-1">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <SiteFooter />
        <CartDrawer />
        <SearchPalette />
        <MobileMenu />
        <FloatingButtons />
        <Toaster position="bottom-left" />
        {smooth && (
          <Suspense fallback={null}>
            <SmoothScroll />
          </Suspense>
        )}
      </div>
    </BrandProvider>
  );
}
