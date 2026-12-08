import { ArrowUpRight } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { ScanReveal } from "@/components/common/ScanReveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TiltCard } from "@/components/common/TiltCard";
import { manufacturers } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { countByBrand } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";

/** Three large glass brand cards: full-bleed photo revealed by a light scan, mono readouts. */
export function BrandStrip() {
  const brand = useBrand();

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="brands-title">
      <Container>
        <SectionHeader
          number="01"
          eyebrow="Nos marques"
          title={
            <span id="brands-title">
              Trois fabricants de <span className="text-brand-gradient">référence mondiale</span>
            </span>
          }
          description="Nous importons en direct chaque gamme, avec un stock local et une traçabilité complète des lots."
        />
        <RevealGroup as="ul" className="mt-14 grid gap-5 md:grid-cols-3">
          {manufacturers.map((m, i) => (
            <RevealItem as="li" key={m.slug}>
              <TiltCard className="h-full rounded-[1.75rem]">
                <CountryLink
                  to={`/marques/${m.slug}`}
                  className="glass-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-2 transition-shadow duration-500 hover:shadow-brand-lg"
                >
                  <ScanReveal delay={i * 0.12} className="overflow-hidden rounded-[1.35rem]">
                    <div className="scan-hover relative">
                      <BrandImage
                        slot={`brands/${m.slug}`}
                        alt=""
                        className="aspect-[4/3] bg-studio"
                        sizes="(min-width: 768px) 33vw, 100vw"
                        imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-midnight/80 px-2.5 py-1 text-readout text-white backdrop-blur">
                        {String(i + 1).padStart(2, "0")} / 03
                      </span>
                      <span className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-white/90 text-primary shadow-brand backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white">
                        <ArrowUpRight className="size-5" strokeWidth={1.5} aria-hidden />
                      </span>
                    </div>
                  </ScanReveal>
                  <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
                    <h3 className="font-display text-3xl font-extrabold tracking-tight text-primary">{m.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{m.specialty}</p>
                    <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-brand-secondary/10 pt-4 font-mono text-[11px]">
                      <div>
                        <dt className="text-brand-secondary/70">ORIGINE</dt>
                        <dd className="mt-0.5 font-semibold text-primary">{m.country}</dd>
                      </div>
                      <div>
                        <dt className="text-brand-secondary/70">RÉF.</dt>
                        <dd className="mt-0.5 font-semibold text-primary tabular-nums">{countByBrand(brand.id, m.slug)}</dd>
                      </div>
                      <div>
                        <dt className="text-brand-secondary/70">STATUT</dt>
                        <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-primary">
                          <span className="size-1.5 rounded-full bg-success" aria-hidden />
                          Stock
                        </dd>
                      </div>
                    </dl>
                  </div>
                </CountryLink>
              </TiltCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
