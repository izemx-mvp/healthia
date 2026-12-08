import { createFileRoute, notFound } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { ProductListing } from "@/components/catalog/ProductListing";
import { BrandImage } from "@/components/common/BrandImage";
import { PageHero } from "@/components/common/PageHero";
import { getManufacturer } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { getProducts } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/marques/$slug")({
  beforeLoad: ({ params }) => {
    const manufacturer = getManufacturer(params.slug);
    if (!manufacturer) throw notFound();
    return { manufacturer };
  },
  head: ({ params }) => {
    const m = getManufacturer(params.slug);
    return pageHead(params.country, {
      title: m ? `${m.name} — ${m.specialty}` : "Marque",
      description: m ? `${m.tagline} ${m.story[0] ?? ""}` : "Marque de produits dentaires.",
      path: `/marques/${params.slug}`,
    });
  },
  component: BrandPage,
});

function BrandPage() {
  const brand = useBrand();
  const { manufacturer: m } = Route.useRouteContext();
  const products = getProducts(brand.id).filter((p) => p.brand === m.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Marques", to: "/marques" }, { label: m.name }]}
        eyebrow={m.specialty}
        title={m.name}
        description={m.tagline}
        aside={
          <div className="hidden w-80 overflow-hidden glass-card rounded-3xl shadow-brand lg:block">
            <BrandImage slot={`brands/${m.slug}`} alt="" className="h-40 bg-studio" sizes="(min-width: 1024px) 33vw, 100vw" />
            <p className="flex items-center gap-2 px-5 py-4 text-sm text-muted-foreground">
              <MapPin className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />
              {m.city}, {m.country}
            </p>
          </div>
        }
      >
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{m.story.join(" ")}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {m.specialties.map((s) => (
            <li key={s} className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-primary">{s}</li>
          ))}
        </ul>
      </PageHero>
      <ProductListing key={m.slug} products={products} locks={{ brand: true }} />
    </>
  );
}
