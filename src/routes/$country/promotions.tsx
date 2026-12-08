import { createFileRoute } from "@tanstack/react-router";

import { ProductListing } from "@/components/catalog/ProductListing";
import { PageHero } from "@/components/common/PageHero";
import { useBrand } from "@/lib/brand-context";
import { getProducts } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/promotions")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Promotions en cours",
      description: "Les offres du moment sur les produits dentaires professionnels, dont la gamme Choice 2 de BISCO pour le collage des facettes.",
      path: "/promotions",
    }),
  component: PromotionsPage,
});

function PromotionsPage() {
  const brand = useBrand();
  const products = getProducts(brand.id).filter((p) => p.isPromo);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Promotions" }]}
        eyebrow="Offre en cours"
        title="Promotions"
        description="Remises appliquées automatiquement sur vos prix professionnels, dans la limite des stocks disponibles."
      />
      <ProductListing products={products} locks={{ promo: true }} />
    </>
  );
}
