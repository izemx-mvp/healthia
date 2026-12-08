import { Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { BrandImage } from "@/components/common/BrandImage";
import { Button } from "@/components/ui/button";
import type { Product } from "@/data/products";
import { useBrand } from "@/lib/brand-context";
import { getPrice, getProductsBySlugs } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { CountryLink } from "@/lib/links";
import { useAuth } from "@/lib/stores/auth";
import { useCart } from "@/lib/stores/cart";
import { useUi } from "@/lib/stores/ui";
import { cn } from "@/lib/utils";

/** "Souvent achetés ensemble": the product + its companions, added in one click. */
export function BoughtTogether({ product }: { product: Product }) {
  const brand = useBrand();
  const { isPro } = useAuth();
  const add = useCart((s) => s.add);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const bundle = [product, ...getProductsBySlugs(product.boughtTogether, brand.id)].filter((p) => p.inStock);
  const [selected, setSelected] = useState(() => new Set(bundle.map((p) => p.slug)));
  if (bundle.length < 2) return null;

  const chosen = bundle.filter((p) => selected.has(p.slug));
  const total = chosen.reduce((s, p) => s + (getPrice(p, brand.id)?.final ?? 0), 0);

  const addAll = () => {
    chosen.forEach((p) => add(p.slug, 1, p.variants.length ? p.variants.map((v) => `${v.label} ${v.options[0]}`).join(", ") : undefined));
    toast.success(`${chosen.length} produits ajoutés au panier`, { action: { label: "Voir le panier", onClick: () => setCartOpen(true) } });
  };

  return (
    <section aria-labelledby="bundle-title" className="glass-card rounded-3xl p-6 sm:p-8">
      <h2 id="bundle-title" className="text-2xl font-bold text-primary">Souvent achetés ensemble</h2>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
        <ul className="flex flex-wrap items-center gap-3">
          {bundle.map((p, i) => (
            <li key={p.slug} className="flex items-center gap-3">
              {i > 0 && <Plus className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />}
              <label
                className={cn(
                  "flex w-40 cursor-pointer flex-col glass-card rounded-2xl p-3 transition-opacity sm:w-44",
                  !selected.has(p.slug) && "opacity-50",
                )}
              >
                <span className="flex items-start justify-between gap-2">
                  <BrandImage product={p} alt="" fit="contain" className="size-20 rounded-xl bg-studio" />
                  <input
                    type="checkbox"
                    checked={selected.has(p.slug)}
                    onChange={() =>
                      setSelected((s) => {
                        const n = new Set(s);
                        if (n.has(p.slug)) n.delete(p.slug);
                        else n.add(p.slug);
                        return n;
                      })
                    }
                    className="size-4 accent-[var(--brand-primary)]"
                    aria-label={`Inclure ${p.name}`}
                  />
                </span>
                <span className="mt-2 line-clamp-2 text-sm font-semibold text-primary">{p.name}</span>
                {i > 0 && (
                  <CountryLink to={`/produit/${p.slug}`} className="mt-1 text-xs text-brand-secondary link-underline">
                    Voir le produit
                  </CountryLink>
                )}
              </label>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl bg-card p-5 lg:w-64">
          <p className="text-sm text-muted-foreground">{chosen.length} produit{chosen.length > 1 ? "s" : ""} sélectionné{chosen.length > 1 ? "s" : ""}</p>
          {isPro && <p className="mt-1 font-display text-2xl font-bold text-primary tabular-nums">{formatPrice(total, brand)}</p>}
          <Button className="mt-4 w-full" onClick={addAll} disabled={chosen.length === 0}>
            <ShoppingBag strokeWidth={1.5} /> Ajouter la sélection
          </Button>
        </div>
      </div>
    </section>
  );
}
