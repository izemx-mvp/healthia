import { BrandImage } from "@/components/common/BrandImage";
import { useBrand } from "@/lib/brand-context";
import type { CartViewLine } from "@/lib/cart-view";
import { formatPrice } from "@/lib/format";
import { CountryLink } from "@/lib/links";

export function OrderSummary({ items, subtotal, showPrices }: { items: CartViewLine[]; subtotal: number; showPrices: boolean }) {
  const brand = useBrand();
  return (
    <aside className="glass-card rounded-3xl p-6 lg:sticky lg:top-28" aria-label="Récapitulatif">
      <h2 className="font-display text-lg font-bold text-primary">Récapitulatif</h2>
      <ul className="mt-4 divide-y">
        {items.map((l) => (
          <li key={`${l.slug}-${l.variant ?? ""}`} className="flex items-center gap-3 py-3">
            <span className="relative">
              <BrandImage product={l.product} alt="" fit="contain" className="size-14 rounded-xl bg-studio" />
              <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white tabular-nums">
                {l.quantity}
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-primary">{l.product.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{l.variant ?? `Réf. ${l.product.reference}`}</span>
            </span>
            {showPrices && <span className="text-sm font-semibold tabular-nums text-primary">{formatPrice(l.lineTotal, brand)}</span>}
          </li>
        ))}
      </ul>
      <div className="mt-4 space-y-2 border-t pt-4 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Livraison</span>
          <span className="text-right text-muted-foreground">Confirmée par téléphone</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-semibold text-primary">Sous-total</span>
          {showPrices ? (
            <span className="font-display text-xl font-bold tabular-nums text-primary">{formatPrice(subtotal, brand)}</span>
          ) : (
            <CountryLink to="/compte/connexion" className="text-xs font-medium text-brand-secondary link-underline">
              Connectez-vous pour voir les prix
            </CountryLink>
          )}
        </div>
      </div>
    </aside>
  );
}
