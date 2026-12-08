import { ShoppingBag, Trash2 } from "lucide-react";
import { useMemo } from "react";

import { BrandImage } from "@/components/common/BrandImage";
import { QuantityStepper } from "@/components/common/QuantityStepper";
import { SlideOver } from "@/components/common/SlideOver";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { resolveCart } from "@/lib/cart-view";
import { formatPrice } from "@/lib/format";
import { CountryLink } from "@/lib/links";
import { useAuth } from "@/lib/stores/auth";
import { cartCount, useCart } from "@/lib/stores/cart";
import { useUi } from "@/lib/stores/ui";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

export function CartDrawer() {
  const brand = useBrand();
  const open = useUi((s) => s.cartOpen);
  const setOpen = useUi((s) => s.setCartOpen);
  const lines = useCart((s) => s.lines);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const { isPro } = useAuth();
  const { items, subtotal } = useMemo(() => resolveCart(lines, brand.id), [lines, brand.id]);
  const count = cartCount(lines);
  const close = () => setOpen(false);

  const waMessage = orderMessage(
    brand,
    items.map((l) => ({
      name: l.variant ? `${l.product.name} — ${l.variant}` : l.product.name,
      reference: l.product.reference,
      quantity: l.quantity,
    })),
  );

  const footer =
    items.length > 0 ? (
      <div className="space-y-3">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-muted-foreground">Sous-total ({count} article{count > 1 ? "s" : ""})</span>
          {isPro ? (
            <span className="font-display text-xl font-bold text-primary tabular-nums">{formatPrice(subtotal, brand)}</span>
          ) : (
            <CountryLink to="/compte/connexion" onClick={close} className="text-xs font-medium text-brand-secondary link-underline">
              Connectez-vous pour voir les prix
            </CountryLink>
          )}
        </div>
        <p className="text-xs text-muted-foreground">Livraison {brand.deliveryDelay} · frais confirmés à la validation.</p>
        <Button asChild size="lg" className="w-full">
          <CountryLink to="/commande" onClick={close}>
            Passer la commande
          </CountryLink>
        </Button>
        <Button asChild size="lg" variant="outline" className="w-full">
          <a href={whatsappUrl(brand, waMessage)} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon className="size-4" /> Commander via WhatsApp
          </a>
        </Button>
      </div>
    ) : undefined;

  return (
    <SlideOver
      open={open}
      onOpenChange={setOpen}
      title="Votre panier"
      description="Articles ajoutés au panier, quantités et sous-total."
      footer={footer}
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center px-8 py-16 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-brand-tint text-brand-secondary">
            <ShoppingBag className="size-7" strokeWidth={1.5} aria-hidden />
          </span>
          <p className="mt-5 font-display text-lg font-semibold text-primary">Votre panier est vide</p>
          <p className="mt-2 text-sm text-muted-foreground">Parcourez nos références BISCO, Tokuyama et Komet.</p>
          <Button asChild className="mt-6">
            <CountryLink to="/boutique" onClick={close}>
              Découvrir la boutique
            </CountryLink>
          </Button>
        </div>
      ) : (
        <ul className="divide-y">
          {items.map((l) => (
            <li key={`${l.slug}-${l.variant ?? ""}`} className="flex gap-4 px-5 py-4">
              <BrandImage product={l.product} alt="" className="size-20 shrink-0 rounded-xl bg-studio" fit="contain" />
              <div className="min-w-0 flex-1">
                <CountryLink
                  to={`/produit/${l.slug}`}
                  onClick={close}
                  className="line-clamp-2 text-sm font-semibold text-primary hover:text-brand-secondary"
                >
                  {l.product.name}
                </CountryLink>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Réf. {l.product.reference}
                  {l.variant && ` · ${l.variant}`}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <QuantityStepper size="sm" value={l.quantity} onChange={(q) => setQuantity(l.slug, l.variant, q)} />
                  {isPro && (
                    <span className="font-display text-sm font-bold text-primary tabular-nums">{formatPrice(l.lineTotal, brand)}</span>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(l.slug, l.variant)}
                    className="inline-flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-destructive"
                    aria-label={`Retirer ${l.product.name} du panier`}
                  >
                    <Trash2 className="size-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </SlideOver>
  );
}
