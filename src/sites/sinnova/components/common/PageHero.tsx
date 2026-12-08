import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import type { SnMediaKey } from "../../data/media";

import { FadeUp } from "../motion/FadeUp";
import { RevealText } from "../motion/RevealText";
import { SiteImage } from "./SiteImage";
import { SnLink } from "./SnLink";

export interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  lines: ReactNode[];
  intro?: ReactNode;
  crumbs?: Crumb[];
  dark?: boolean;
  children?: ReactNode;
  className?: string;
  /** Wide header image shown under the intro (eager: it is the page's hero image). */
  image?: SnMediaKey | undefined;
}

/** Inner-page header: breadcrumb, eyebrow, H1 revealed line by line, intro, optional slot. */
export function PageHero({ eyebrow, lines, intro, crumbs = [], dark = false, children, className, image }: PageHeroProps) {
  const all: Crumb[] = [{ label: "Accueil", to: "/ma" }, ...crumbs];
  return (
    <section
      {...(dark ? { "data-theme": "dark" } : {})}
      className={cn("relative overflow-hidden", dark ? "sn-grain bg-sn-navy-deep text-white" : "", className)}
    >
      {dark && <span aria-hidden className="sn-glow pointer-events-none absolute -right-40 -top-40 size-[50rem] opacity-60" />}
      <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-32 md:pb-20 md:pt-44">
        <nav aria-label="Fil d'Ariane">
          <ol className={cn("flex flex-wrap items-center gap-1.5 text-sm", dark ? "text-white/60" : "text-sn-ink/60")}>
            {all.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden className="size-3.5" />}
                {c.to && i < all.length - 1 ? (
                  <SnLink to={c.to} className={dark ? "hover:text-white" : "hover:text-sn-navy"}>
                    {c.label}
                  </SnLink>
                ) : (
                  <span aria-current="page" className={dark ? "text-white" : "text-sn-ink"}>
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className={cn("sn-eyebrow mt-10", dark ? "text-sn-mist" : "text-sn-navy")}>{eyebrow}</p>
        <RevealText as="h1" mode="intro" lines={lines} className={cn("sn-title mt-5 max-w-5xl md:text-[clamp(3rem,1.6rem+4.6vw,6.5rem)]", dark ? "text-white" : "text-sn-ink")} />
        {intro && (
          <FadeUp className={cn("mt-6 max-w-2xl text-lg leading-relaxed md:text-xl", dark ? "text-white/75" : "text-sn-ink/75")}>{intro}</FadeUp>
        )}
        {children}
        {image && (
          <FadeUp className="mt-12 md:mt-16">
            <SiteImage slot={image} priority sizes="(min-width: 1280px) 1232px, 100vw" alt="" className="aspect-[4/3] w-full rounded-[32px] sm:aspect-[16/9] lg:aspect-[21/9]" />
          </FadeUp>
        )}
      </div>
    </section>
  );
}
