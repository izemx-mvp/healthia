import { getProductsBySlugs } from "@/lib/catalog";
import { useWishlist } from "@/lib/stores/wishlist";
import { Heart } from "lucide-react";

import { useSnHydrated } from "../../lib/ui-store";
import { ProductCard } from "../catalog/ProductCard";
import { PageHero } from "../common/PageHero";
import { SnButtonLink } from "../common/SnButton";

/** /ma/favoris */
export function FavoritesPage() {
  const hydrated = useSnHydrated();
  const slugs = useWishlist((s) => s.slugs);
  const remove = useWishlist((s) => s.remove);
  const products = getProductsBySlugs(slugs, "ma");

  return (
    <>
      <PageHero eyebrow="Favoris" crumbs={[{ label: "Favoris" }]} lines={["Vos favoris."]} intro="Les produits que vous gardez sous la main, enregistrés dans ce navigateur." />
      <section aria-label="Produits favoris" className="mx-auto max-w-7xl px-6 pb-28">
        {!hydrated ? (
          <div className="h-60" />
        ) : products.length === 0 ? (
          <div className="sn-card p-12 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-sn-sand-dark text-sn-navy"><Heart className="size-6" /></span>
            <p className="mt-5 font-[family-name:var(--sn-font-display)] text-3xl font-black">Aucun favori pour l'instant.</p>
            <p className="mt-2 text-sn-ink/70">Touchez le cœur sur une fiche produit pour la retrouver ici.</p>
            <SnButtonLink to="/ma/catalogue" className="mt-8">Parcourir le catalogue</SnButtonLink>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p) => (
              <li key={p.slug} className="relative">
                <ProductCard product={p} />
                <button
                  type="button"
                  onClick={() => remove(p.slug)}
                  aria-label={`Retirer ${p.name} des favoris`}
                  className="absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full bg-white/90 text-sn-navy shadow"
                >
                  <Heart className="size-4 fill-sn-cyan text-sn-cyan" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
