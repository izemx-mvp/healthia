import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { ProductCard } from "@/components/catalog/ProductCard";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { getProductsBySlugs } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";
import { pageHead } from "@/lib/seo";
import { useHydrated } from "@/lib/stores/ui";
import { useWishlist } from "@/lib/stores/wishlist";

export const Route = createFileRoute("/$country/favoris")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Mes favoris",
      description: "Les produits que vous avez enregistrés.",
      path: "/favoris",
      noindex: true,
    }),
  component: WishlistPage,
});

function WishlistPage() {
  const brand = useBrand();
  const hydrated = useHydrated();
  const slugs = useWishlist((s) => s.slugs);
  const products = hydrated ? getProductsBySlugs(slugs, brand.id) : [];

  return (
    <>
      <PageHero crumbs={[{ label: "Favoris" }]} title="Mes favoris" description="Retrouvez ici les produits enregistrés avec le cœur." />
      <Container className="py-12">
        {!hydrated ? (
          <div className="h-64 animate-pulse rounded-3xl bg-muted" aria-hidden />
        ) : products.length === 0 ? (
          <div className="mx-auto max-w-md py-10 text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-tint text-brand-secondary">
              <Heart className="size-7" strokeWidth={1.5} aria-hidden />
            </span>
            <h2 className="mt-6 text-2xl font-bold text-primary">Aucun favori pour le moment</h2>
            <p className="mt-2 text-muted-foreground">Touchez le cœur d'un produit pour l'ajouter à cette liste.</p>
            <Button asChild className="mt-6">
              <CountryLink to="/boutique">Découvrir la boutique</CountryLink>
            </Button>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug}><ProductCard product={p} /></li>
            ))}
          </ul>
        )}
      </Container>
    </>
  );
}
