import { Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { sinnova } from "@/config/brands/sinnova";
import { getManufacturer } from "@/data/manufacturers";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/stores/cart";
import { useWishlist } from "@/lib/stores/wishlist";
import { cn } from "@/lib/utils";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

import { useSnHydrated, useSnUi } from "../../lib/ui-store";
import { ProductBadges } from "../catalog/ProductBadges";
import { Price } from "../common/Price";
import { SnButton, SnButtonA } from "../common/SnButton";
import { SnLink } from "../common/SnLink";

/** Buy box: brand, name, price, variant, quantity, add to cart, WhatsApp, favourites. */
export function BuyBox({ product }: { product: Product }) {
  const brand = getManufacturer(product.brand);
  const group = product.variants[0];
  const [variant, setVariant] = useState(group?.options[0]);
  const [qty, setQty] = useState(1);
  const add = useCart((s) => s.add);
  const hydrated = useSnHydrated();
  const fav = useWishlist((s) => s.slugs.includes(product.slug));
  const toggleFav = useWishlist((s) => s.toggle);
  const setUi = useSnUi((s) => s.set);

  const addToCart = () => {
    add(product.slug, qty, variant);
    toast.success(`${qty} × ${product.name} ajouté${qty > 1 ? "s" : ""} au panier`, {
      ...(variant ? { description: variant } : {}),
      action: { label: "Voir le panier", onClick: () => setUi({ cartOpen: true }) },
    });
  };

  const wa = whatsappUrl(sinnova, orderMessage(sinnova, [{ name: variant ? `${product.name} (${variant})` : product.name, reference: product.reference, quantity: qty }]));

  return (
    <div>
      <ProductBadges product={product} />
      {brand && (
        <SnLink to={`/ma/marques/${brand.slug}`} className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.16em] text-sn-blue hover:underline">
          {brand.name}
        </SnLink>
      )}
      <h1 className="mt-2 font-[family-name:var(--sn-font-display)] text-4xl font-black leading-[0.95] tracking-tight text-sn-ink md:text-6xl">{product.name}</h1>
      <p className="mt-3 text-sn-ink/60">
        Réf. <span className="sn-num font-medium text-sn-ink">{product.reference}</span> · {product.packaging}
      </p>
      <p className="mt-5 text-lg leading-relaxed text-sn-ink/80">{product.shortDescription}</p>
      <Price product={product} size="lg" className="mt-6" />

      {group && (
        <fieldset className="mt-7">
          <legend className="text-sm font-semibold">{group.label}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {group.options.map((o) => (
              <label
                key={o}
                className={cn(
                  "inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sn-cyan",
                  variant === o ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40",
                )}
              >
                <input type="radio" name="variant" value={o} checked={variant === o} onChange={() => setVariant(o)} className="sr-only" />
                {o}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div className="inline-flex h-14 items-center rounded-full border border-sn-sand-dark bg-sn-sand-light">
          <button type="button" className="grid size-14 place-items-center" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuer la quantité">
            <Minus className="size-4" />
          </button>
          <label htmlFor="sn-qty" className="sr-only">Quantité</label>
          <input
            id="sn-qty"
            inputMode="numeric"
            value={qty}
            onChange={(e) => setQty(Math.min(99, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))}
            className="sn-num w-10 bg-transparent text-center font-semibold outline-none"
          />
          <button type="button" className="grid size-14 place-items-center" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Augmenter la quantité">
            <Plus className="size-4" />
          </button>
        </div>
        <SnButton size="lg" onClick={addToCart} disabled={!product.inStock} className="flex-1" icon={<ShoppingBag className="size-5" />}>
          {product.inStock ? "Ajouter au panier" : "Bientôt disponible"}
        </SnButton>
        <button
          type="button"
          onClick={() => {
            const on = toggleFav(product.slug);
            toast(on ? "Ajouté aux favoris" : "Retiré des favoris");
          }}
          aria-pressed={hydrated && fav}
          aria-label={hydrated && fav ? "Retirer des favoris" : "Ajouter aux favoris"}
          className="grid size-14 place-items-center rounded-full border border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40"
        >
          <Heart className={cn("size-5", hydrated && fav && "fill-sn-cyan text-sn-cyan")} />
        </button>
      </div>
      <SnButtonA href={wa} variant="outline" arrow={false} className="mt-3 w-full">
        Commander via WhatsApp
      </SnButtonA>

      <ul className="mt-8 grid gap-3 text-sm text-sn-ink/75 sm:grid-cols-2">
        <li className="flex items-start gap-3 rounded-[20px] bg-sn-sand-light p-4 ring-1 ring-sn-sand-dark">
          <Truck className="mt-0.5 size-4 shrink-0 text-sn-blue" /> {sinnova.deliveryText}
        </li>
        <li className="flex items-start gap-3 rounded-[20px] bg-sn-sand-light p-4 ring-1 ring-sn-sand-dark">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sn-blue" /> Import direct, lot traçable, facture avec ICE.
        </li>
      </ul>
    </div>
  );
}
