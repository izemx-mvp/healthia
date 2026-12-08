import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { ProductCard } from "@/components/catalog/ProductCard";
import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Reveal } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import { manufacturers } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { countByBrand, getProductsBySlugs } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/$country/marques/")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Nos marques : BISCO, Tokuyama Dental, Komet",
      description:
        "Découvrez les fabricants que nous importons : BISCO (adhésion, collage), Tokuyama Dental (composites) et Komet (instruments rotatifs).",
      path: "/marques",
    }),
  component: BrandsPage,
});

function BrandsPage() {
  const brand = useBrand();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Marques" }]}
        eyebrow="Importateur officiel"
        title="Nos marques"
        description="Trois fabricants reconnus, importés en direct et disponibles en stock, avec une traçabilité complète de chaque lot."
      />
      <Container className="space-y-20 py-16 sm:py-20">
        {manufacturers.map((m, i) => {
          const keyProducts = getProductsBySlugs(m.keyProducts, brand.id).slice(0, 3);
          return (
            <section key={m.slug} aria-labelledby={`m-${m.slug}`} className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
              <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                <BrandImage slot={`brands/${m.slug}`} alt="" className="scan-hover aspect-[4/3] rounded-[1.75rem] bg-studio ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80" sizes="(min-width: 1024px) 40vw, 100vw" />
              </Reveal>
              <Reveal>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-secondary tabular-nums">
                  {String(i + 1).padStart(2, "0")} · {m.specialty}
                </p>
                <h2 id={`m-${m.slug}`} className="mt-3 text-4xl font-extrabold text-primary">{m.name}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden /> {m.city}, {m.country} ·{" "}
                  {countByBrand(brand.id, m.slug)} références
                </p>
                {m.story.map((p) => (
                  <p key={p} className="mt-4 text-muted-foreground">{p}</p>
                ))}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {m.specialties.map((s) => (
                    <li key={s} className="rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-primary">{s}</li>
                  ))}
                </ul>
                <Button asChild className="mt-6">
                  <CountryLink to={`/marques/${m.slug}`}>
                    Voir la gamme {m.shortName} <ArrowRight strokeWidth={1.5} />
                  </CountryLink>
                </Button>
              </Reveal>
              {keyProducts.length > 0 && (
                <div className="lg:col-span-2">
                  <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-primary">Produits clés</h3>
                  <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
                    {keyProducts.map((p) => (
                      <li key={p.slug}><ProductCard product={p} /></li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          );
        })}
      </Container>
    </>
  );
}
