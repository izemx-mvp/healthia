import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { ProductListing } from "@/components/catalog/ProductListing";
import { PageHero } from "@/components/common/PageHero";
import { useBrand } from "@/lib/brand-context";
import { getProducts } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

interface BoutiqueSearch {
  q?: string;
}

export const Route = createFileRoute("/$country/boutique")({
  validateSearch: (search: Record<string, unknown>): BoutiqueSearch =>
    typeof search["q"] === "string" && search["q"].trim() ? { q: search["q"].trim().slice(0, 80) } : {},
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Boutique — tous les produits dentaires",
      description:
        "Adhésifs, ciments, primaires, composites et fraises : tout le catalogue BISCO, Tokuyama Dental et Komet, avec filtres par marque, utilisation et teinte.",
      path: "/boutique",
    }),
  component: BoutiquePage,
});

function BoutiquePage() {
  const brand = useBrand();
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const products = getProducts(brand.id);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Boutique" }]}
        eyebrow="Catalogue professionnel"
        title="Boutique"
        description={`${products.length} références BISCO, Tokuyama Dental et Komet, en stock et livrées en ${brand.deliveryDelay}.`}
      />
      <ProductListing
        products={products}
        query={q}
        onClearQuery={() => void navigate({ search: {} })}
      />
    </>
  );
}
