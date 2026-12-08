import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Container";
import { MonoLabel } from "./MonoLabel";
import { RibbonArt } from "./RibbonArt";
import { Ruler } from "./Ruler";
import { SpotlightGrid } from "./SpotlightGrid";

interface PageHeroProps {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
}

/** Inner-page header: cursor-lit grid, cyan halo, mono eyebrow, large H1 and a light beam. */
export function PageHero({ crumbs, eyebrow, title, description, children, aside, className }: PageHeroProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-enamel", className)}>
      <div aria-hidden className="absolute inset-0 -z-10 bg-brand-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div aria-hidden className="animate-glow absolute -right-32 -top-48 -z-10 size-[42rem] rounded-full bg-brand-halo" />
      <RibbonArt className="absolute -right-24 -top-10 -z-10 h-56 w-[620px] opacity-[0.16] sm:h-72" highlight={false} />
      <SpotlightGrid className="-z-10" />
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            {eyebrow && (
              <MonoLabel className="mb-5" pulse>
                {eyebrow}
              </MonoLabel>
            )}
            <h1 className="max-w-4xl text-balance text-[2.6rem] font-extrabold leading-[1] tracking-[-0.035em] text-primary sm:text-6xl lg:text-7xl">
              {title}
            </h1>
            {description && <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">{description}</p>}
            {children}
          </div>
          {aside}
        </div>
        <Ruler className="mt-12 max-w-md" />
      </Container>
      <span aria-hidden className="beam absolute inset-x-0 bottom-0 h-px opacity-70" />
    </section>
  );
}
