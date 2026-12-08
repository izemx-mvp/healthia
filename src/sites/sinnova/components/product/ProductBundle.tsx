import { Plus } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/data/products";
import { getPrice, getProductsBySlugs } from "@/lib/catalog";
import { useCart } from "@/lib/stores/cart";

import { defaultVariant } from "../../lib/protocol";
import { mad } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnButton } from "../common/SnButton";
import { SnLink } from "../common/SnLink";

/** "Souvent commandés ensemble": the product + its usual companions, one click for all. */
export function ProductBundle({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const items = [product, ...getProductsBySlugs(product.boughtTogether, "ma").filter((p) => p.inStock)].slice(0, 3);
  if (items.length < 2) return null;
  const total = items.reduce((s, p) => s + (getPrice(p, "ma")?.final ?? 0), 0);

  return (
    <section aria-labelledby="sn-bundle" className="sn-card p-6 md:p-8">
      <h2 id="sn-bundle" className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Souvent commandés ensemble</h2>
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center">
        <ul className="flex flex-1 flex-wrap items-center gap-3">
          {items.map((p, i) => (
            <li key={p.slug} className="flex items-center gap-3">
              {i > 0 && <Plus aria-hidden className="size-5 text-sn-ink/40" />}
              <SnLink to={`/ma/produit/${p.slug}`} className="flex w-44 flex-col gap-2 rounded-[20px] p-2 hover:bg-white">
                <ProductVisual product={p} className="aspect-square w-full rounded-[16px]" />
                <span className="line-clamp-2 text-sm font-semibold">{p.name}</span>
                <span className="sn-num text-sm text-sn-ink/70">{mad(getPrice(p, "ma")?.final ?? 0)}</span>
              </SnLink>
            </li>
          ))}
        </ul>
        <div className="lg:w-72">
          <p className="text-sn-ink/70">Total des {items.length} produits</p>
          <p className="sn-num font-[family-name:var(--sn-font-display)] text-4xl font-black text-sn-navy">{mad(total)}</p>
          <SnButton
            className="mt-4 w-full"
            onClick={() => {
              for (const p of items) add(p.slug, 1, defaultVariant(p));
              toast.success(`${items.length} produits ajoutés au panier`);
            }}
          >
            Tout ajouter au panier
          </SnButton>
        </div>
      </div>
    </section>
  );
}
