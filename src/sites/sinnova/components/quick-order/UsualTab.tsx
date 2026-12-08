import { toast } from "sonner";

import { getProduct } from "@/lib/catalog";
import { useCart } from "@/lib/stores/cart";
import { useOrders } from "@/lib/stores/orders";
import type { Product } from "@/data/products";

import { defaultVariant } from "../../lib/protocol";
import { useSnHydrated } from "../../lib/ui-store";
import { AddControl } from "../catalog/AddControl";
import { Price } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnButton, SnButtonLink } from "../common/SnButton";

/** "Mes habituels": products from previous orders on this browser, most ordered first. */
export function UsualTab() {
  const hydrated = useSnHydrated();
  const orders = useOrders((s) => s.orders);
  const add = useCart((s) => s.add);

  const counts = new Map<string, { product: Product; times: number; qty: number }>();
  for (const o of orders) {
    for (const l of o.lines) {
      const p = getProduct(l.slug, "ma");
      if (!p) continue;
      const c = counts.get(p.slug) ?? { product: p, times: 0, qty: 0 };
      c.times += 1;
      c.qty += l.quantity;
      counts.set(p.slug, c);
    }
  }
  const usual = [...counts.values()].sort((a, b) => b.times - a.times || b.qty - a.qty);

  if (!hydrated) return <div className="h-40" />;
  if (usual.length === 0) {
    return (
      <div className="rounded-[28px] border-2 border-dashed border-sn-sand-dark p-10 text-center">
        <p className="font-[family-name:var(--sn-font-display)] text-2xl font-black">Pas encore d'habituels.</p>
        <p className="mx-auto mt-2 max-w-md text-sn-ink/70">Après votre première commande, vos produits apparaîtront ici pour être recommandés en un clic.</p>
        <SnButtonLink to="/ma/catalogue" className="mt-6">Parcourir le catalogue</SnButtonLink>
      </div>
    );
  }

  return (
    <div>
      <ul className="grid gap-2 md:grid-cols-2">
        {usual.map(({ product: p, times }) => (
          <li key={p.slug} className="sn-card flex items-center gap-4 p-3 pr-4">
            <ProductVisual product={p} className="size-16 shrink-0 rounded-[18px]" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{p.name}</p>
              <p className="text-xs text-sn-ink/60">
                Réf. {p.reference} · commandé {times} fois
              </p>
              <Price product={p} className="text-sm" />
            </div>
            <AddControl product={p} />
          </li>
        ))}
      </ul>
      <SnButton
        className="mt-6"
        onClick={() => {
          for (const u of usual) if (u.product.inStock) add(u.product.slug, 1, defaultVariant(u.product));
          toast.success("Vos habituels ont été ajoutés au panier");
        }}
      >
        Tout recommander
      </SnButton>
    </div>
  );
}
