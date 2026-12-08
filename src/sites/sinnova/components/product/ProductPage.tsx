import { getManufacturer } from "@/data/manufacturers";
import type { Product } from "@/data/products";
import { getRelated } from "@/lib/catalog";

import { solutionsUsing } from "../../data/solutions";
import { ProductCard } from "../catalog/ProductCard";
import { SnLink } from "../common/SnLink";
import { SectionHeading } from "../common/SectionHeading";
import { StaggerGrid } from "../motion/StaggerGrid";
import { SolutionCard } from "../solutions/SolutionCard";
import { BuyBox } from "./BuyBox";
import { ProductBundle } from "./ProductBundle";
import { ProductGallery } from "./ProductGallery";
import { ProductTabs } from "./ProductTabs";

/** /ma/produit/:slug */
export function ProductPage({ product }: { product: Product }) {
  const brand = getManufacturer(product.brand);
  const usedIn = solutionsUsing(product.slug);
  const related = getRelated(product, "ma", 4);

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pt-28 md:pt-36">
        <nav aria-label="Fil d'Ariane" className="text-sm text-sn-ink/60">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><SnLink to="/ma" className="hover:text-sn-navy">Accueil</SnLink> ›</li>
            <li><SnLink to="/ma/catalogue" className="hover:text-sn-navy">Catalogue</SnLink> ›</li>
            {brand && (
              <li>
                <SnLink to="/ma/catalogue" search={{ marque: brand.slug }} className="hover:text-sn-navy">{brand.name}</SnLink> ›
              </li>
            )}
            <li aria-current="page" className="text-sn-ink">{product.name}</li>
          </ol>
        </nav>
      </div>

      <section aria-label="Produit" className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <ProductGallery product={product} />
        </div>
        <div className="lg:col-span-6">
          <BuyBox product={product} />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-20">
        <ProductTabs product={product} />
      </div>

      {usedIn.length > 0 && (
        <section aria-label="Utilisé dans ces solutions" className="mx-auto max-w-7xl px-6 pb-20">
          <SectionHeading eyebrow="Protocoles" lines={["Utilisé dans ces solutions."]} />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {usedIn.map((s) => (
              <SolutionCard key={s.slug} solution={s} />
            ))}
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-6 pb-20">
        <ProductBundle product={product} />
      </div>

      {related.length > 0 && (
        <section aria-label="Produits associés" className="mx-auto max-w-7xl px-6 pb-28">
          <SectionHeading eyebrow="À découvrir" lines={["Produits associés."]} />
          <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </StaggerGrid>
        </section>
      )}
    </>
  );
}
