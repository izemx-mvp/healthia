import { ArrowUpRight } from "lucide-react";

import { manufacturers } from "@/data/manufacturers";
import { countByBrand } from "@/lib/catalog";

import { PageHero } from "../common/PageHero";
import { SiteImage } from "../common/SiteImage";
import { SnLink } from "../common/SnLink";
import { StaggerGrid } from "../motion/StaggerGrid";

/** /ma/marques */
export function BrandsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Marques"
        crumbs={[{ label: "Marques" }]}
        lines={["Trois fabricants,", <span key="b" className="text-sn-blue">importés en direct.</span>]}
        intro="Sinnova travaille directement avec BISCO, Tokuyama Dental et Komet : des produits authentiques, des lots traçables et des conseils d'utilisation fidèles aux fabricants."
      />
      <section aria-label="Nos marques" className="mx-auto max-w-7xl px-6 pb-28">
        <StaggerGrid className="grid gap-4 lg:grid-cols-3">
          {manufacturers.map((m) => (
            <article key={m.slug} className="sn-card group relative flex flex-col overflow-hidden p-3">
              <SiteImage slot={`brand/${m.slug}` as "brand/bisco"} sizes="(min-width: 1024px) 400px, 100vw" className="aspect-[16/9] w-full" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" />
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sn-blue">
                  {m.country} · {m.city}
                </p>
                <h2 className="mt-2 font-[family-name:var(--sn-font-display)] text-4xl font-black tracking-tight">
                  <SnLink to={`/ma/marques/${m.slug}`} className="after:absolute after:inset-0">
                    {m.name}
                  </SnLink>
                </h2>
                <p className="mt-2 text-sn-ink/70">{m.tagline}</p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="sn-num text-sm text-sn-ink/60">{countByBrand("ma", m.slug)} produits · {m.specialty}</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sn-navy text-white transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
