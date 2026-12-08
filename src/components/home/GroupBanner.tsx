import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import { brands } from "@/config/brands";
import { useBrand } from "@/lib/brand-context";

/** Group membership ("Membre du groupe Healthia"). Rendered only when the brand config has `group`. */
export function GroupBanner() {
  const brand = useBrand();
  const group = brand.group;
  if (!group) return null;
  const parent = brands[group.parentId];

  return (
    <section className="py-16 sm:py-20" aria-labelledby="group-title">
      <Container>
        <Reveal className="grid gap-10 rounded-[2rem] border bg-brand-tint p-8 sm:p-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="flex h-24 flex-1 items-center justify-center rounded-2xl bg-card px-4 shadow-brand sm:h-28">
              <BrandLogo className="h-10 sm:h-12" />
            </span>
            <X className="size-6 shrink-0 text-brand-secondary" strokeWidth={1.5} aria-label="et" />
            <span className="flex h-24 flex-1 items-center justify-center rounded-2xl bg-card px-4 shadow-brand sm:h-28">
              <img
                src={parent.logo}
                alt={parent.name}
                width={parent.logoWidth}
                height={parent.logoHeight}
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </span>
          </div>
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-secondary">
              {group.eyebrow}
            </p>
            <h2 id="group-title" className="mt-3 text-3xl font-extrabold text-primary sm:text-4xl">
              {group.title}
            </h2>
            <p className="mt-4 text-muted-foreground">{group.text}</p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/$country" params={{ country: parent.id }}>
                {group.linkLabel} <ArrowUpRight strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
