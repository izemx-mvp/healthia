import { createFileRoute, notFound } from "@tanstack/react-router";

import { ProductListing } from "@/components/catalog/ProductListing";
import { BrandImage } from "@/components/common/BrandImage";
import { PageHero } from "@/components/common/PageHero";
import { UseIcon } from "@/components/common/UseIcon";
import { clinicalUses, getUse } from "@/data/uses";
import { useBrand } from "@/lib/brand-context";
import { getProducts } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/$country/utilisations/$slug")({
  beforeLoad: ({ params }) => {
    const use = getUse(params.slug);
    if (!use) throw notFound();
    return { use };
  },
  head: ({ params }) => {
    const u = getUse(params.slug);
    return pageHead(params.country, {
      title: u ? u.name : "Utilisation clinique",
      description: u?.description ?? "Produits dentaires par utilisation clinique.",
      path: `/utilisations/${params.slug}`,
    });
  },
  component: UsePage,
});

function UsePage() {
  const brand = useBrand();
  const { use } = Route.useRouteContext();
  const products = getProducts(brand.id).filter((p) => p.uses.includes(use.slug));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Boutique", to: "/boutique" }, { label: use.short }]}
        eyebrow="Utilisation clinique"
        title={use.name}
        description={use.description}
        aside={
          <span className="relative hidden w-72 lg:block">
            <BrandImage
              slot={`uses/${use.slug}`}
              alt=""
              priority
              sizes="288px"
              className="aspect-[4/3] rounded-[1.75rem] bg-studio ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80"
            />
            <span className="absolute -bottom-3 -left-3 flex size-14 items-center justify-center rounded-2xl bg-primary text-brand-accent shadow-brand">
              <UseIcon name={use.icon} className="size-7" />
            </span>
          </span>
        }
      >
        <nav
          aria-label="Autres utilisations"
          className="no-scrollbar -mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          {clinicalUses.map((u) => (
            <CountryLink
              key={u.slug}
              to={`/utilisations/${u.slug}`}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                u.slug === use.slug
                  ? "border-primary bg-primary text-white"
                  : "bg-card text-primary hover:border-brand-secondary/50",
              )}
            >
              {u.short}
            </CountryLink>
          ))}
        </nav>
      </PageHero>
      <ProductListing key={use.slug} products={products} locks={{ use: true }} />
    </>
  );
}
