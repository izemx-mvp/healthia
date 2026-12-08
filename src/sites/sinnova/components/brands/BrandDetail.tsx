import type { Manufacturer } from "@/data/manufacturers";
import { getProducts, getProductsBySlugs } from "@/lib/catalog";

import { ProductCard } from "../catalog/ProductCard";
import { PageHero } from "../common/PageHero";
import { SectionHeading } from "../common/SectionHeading";
import { SnButtonLink } from "../common/SnButton";
import { FadeUp } from "../motion/FadeUp";
import { StaggerGrid } from "../motion/StaggerGrid";

/** /ma/marques/:slug */
export function BrandDetail({ brand }: { brand: Manufacturer }) {
  const key = getProductsBySlugs(brand.keyProducts, "ma");
  const count = getProducts("ma").filter((p) => p.brand === brand.slug).length;
  return (
    <>
      <PageHero
        dark
        eyebrow={`${brand.country} · ${brand.city}`}
        crumbs={[{ label: "Marques", to: "/ma/marques" }, { label: brand.name }]}
        lines={[brand.name]}
        intro={brand.tagline}
        image={`brand/${brand.slug}` as "brand/bisco"}
      />
      <section aria-label="Histoire" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="sn-eyebrow text-sn-navy">Spécialité</p>
          <p className="mt-5 font-[family-name:var(--sn-font-display)] text-4xl font-black leading-tight tracking-tight">{brand.specialty}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {brand.specialties.map((s) => (
              <li key={s} className="rounded-full border border-sn-sand-dark bg-sn-sand-light px-4 py-2 text-sm font-medium">{s}</li>
            ))}
          </ul>
        </div>
        <FadeUp className="space-y-5 text-lg leading-relaxed text-sn-ink/80 lg:col-span-6 lg:col-start-7">
          {brand.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <SnButtonLink to="/ma/catalogue" search={{ marque: brand.slug }} className="mt-4">
            {`Voir les ${count} produits ${brand.shortName}`}
          </SnButtonLink>
        </FadeUp>
      </section>
      {key.length > 0 && (
        <section aria-label="Produits phares" className="mx-auto max-w-7xl px-6 pb-28">
          <SectionHeading eyebrow="Produits phares" lines={[`L'essentiel ${brand.shortName}.`]} />
          <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {key.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </StaggerGrid>
        </section>
      )}
    </>
  );
}
