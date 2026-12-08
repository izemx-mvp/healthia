import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";
import { cn } from "@/lib/utils";

import { DesktopNav } from "./DesktopNav";
import { HeaderActions } from "./HeaderActions";

/** Sticky glass header that compresses on scroll, with a cyan light line underneath. */
export function SiteHeader() {
  const brand = useBrand();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow] duration-500",
        scrolled
          ? "glass shadow-[0_18px_40px_-28px] shadow-brand-primary/40"
          : "bg-background/80 backdrop-blur-sm",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between gap-4 transition-[height] duration-500",
          scrolled ? "h-[60px] lg:h-16" : "h-[68px] lg:h-20",
        )}
      >
        <CountryLink to="" aria-label={`${brand.name}, accueil`} className="shrink-0">
          <BrandLogo
            className={cn(
              "w-auto transition-[height] duration-500",
              scrolled ? "h-7 sm:h-8" : "h-8 sm:h-9 lg:h-10",
            )}
          />
        </CountryLink>
        <DesktopNav />
        <HeaderActions />
      </Container>
      <span
        aria-hidden
        className={cn(
          "absolute inset-x-0 bottom-0 h-px transition-opacity duration-500",
          scrolled ? "beam opacity-70" : "bg-border opacity-100",
        )}
      />
    </header>
  );
}
