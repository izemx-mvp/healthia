import { Package, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { formatDate, formatPrice } from "@/lib/format";
import { CountryLink } from "@/lib/links";
import { useCart } from "@/lib/stores/cart";
import { useOrders, type Order } from "@/lib/stores/orders";
import { useUi } from "@/lib/stores/ui";

export function RecentOrders() {
  const brand = useBrand();
  const orders = useOrders((s) => s.orders);
  const add = useCart((s) => s.add);
  const setCartOpen = useUi((s) => s.setCartOpen);

  const reorder = (o: Order) => {
    o.lines.forEach((l) => add(l.slug, l.quantity, l.variant));
    toast.success("Commande ajoutée au panier", { description: o.number });
    setCartOpen(true);
  };

  if (orders.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed p-8 text-center">
        <Package className="mx-auto size-8 text-brand-secondary" strokeWidth={1.5} aria-hidden />
        <p className="mt-3 font-semibold text-primary">Aucune commande pour le moment</p>
        <Button asChild variant="outline" size="sm" className="mt-4">
          <CountryLink to="/boutique">Parcourir la boutique</CountryLink>
        </Button>
      </div>
    );
  }

  return (
    <ul className="divide-y glass-card rounded-2xl">
      {orders.slice(0, 6).map((o) => (
        <li key={o.number} className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
          <div className="min-w-0 flex-1">
            <p className="font-display font-bold text-primary">{o.number}</p>
            <p className="text-xs text-muted-foreground">
              {formatDate(o.createdAt, brand.locale)} · {o.lines.reduce((n, l) => n + l.quantity, 0)} article(s)
              {o.total !== null && ` · ${formatPrice(o.total, brand)}`}
            </p>
            <p className="mt-1 truncate text-xs text-muted-foreground">{o.lines.map((l) => l.name).join(", ")}</p>
          </div>
          <span className="rounded-full bg-brand-tint px-2.5 py-1 text-xs font-semibold capitalize text-primary">{o.status}</span>
          <Button size="sm" variant="outline" onClick={() => reorder(o)}>
            <RotateCcw strokeWidth={1.5} /> Recommander
          </Button>
        </li>
      ))}
    </ul>
  );
}
