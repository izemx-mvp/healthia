import { Minus, Plus, Trash2 } from "lucide-react";
import { useMemo } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { resolveCart } from "@/lib/cart-view";
import { useCart } from "@/lib/stores/cart";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

import { useSnHydrated } from "../../lib/ui-store";
import { PageHero } from "../common/PageHero";
import { mad } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnButtonA, SnButtonLink } from "../common/SnButton";
import { SnLink } from "../common/SnLink";

/** /ma/panier — detailed cart. */
export function CartPage() {
  const hydrated = useSnHydrated();
  const lines = useCart((s) => s.lines);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const { items, subtotal } = useMemo(() => resolveCart(lines, "ma"), [lines]);
  const wa = whatsappUrl(sinnova, orderMessage(sinnova, items.map((i) => ({ name: i.variant ? `${i.product.name} (${i.variant})` : i.product.name, reference: i.product.reference, quantity: i.quantity }))));

  return (
    <>
      <PageHero eyebrow="Panier" crumbs={[{ label: "Panier" }]} lines={["Votre panier."]} />
      <section aria-label="Contenu du panier" className="mx-auto max-w-7xl px-6 pb-28">
        {!hydrated ? (
          <div className="h-60" />
        ) : items.length === 0 ? (
          <div className="sn-card p-12 text-center">
            <p className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Votre panier est vide.</p>
            <p className="mt-2 text-sn-ink/70">Commencez par un protocole complet, ou saisissez vos références.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <SnButtonLink to="/ma/solutions">Voir les solutions</SnButtonLink>
              <SnButtonLink to="/ma/commande-rapide" variant="outline" arrow={false}>Commande rapide</SnButtonLink>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ul className="space-y-3">
                {items.map((i) => (
                  <li key={`${i.slug}-${i.variant ?? ""}`} className="sn-card flex flex-wrap items-center gap-4 p-3 pr-5 sm:flex-nowrap">
                    <ProductVisual product={i.product} className="size-24 shrink-0 rounded-[20px]" />
                    <div className="min-w-0 flex-1">
                      <SnLink to={`/ma/produit/${i.slug}`} className="font-semibold hover:underline">{i.product.name}</SnLink>
                      <p className="text-sm text-sn-ink/60">
                        Réf. {i.product.reference}
                        {i.variant ? ` · ${i.variant}` : ""} · {mad(i.unitPrice)} l'unité
                      </p>
                    </div>
                    <div className="inline-flex items-center rounded-full border border-sn-sand-dark bg-sn-sand-light">
                      <button type="button" className="grid size-10 place-items-center" aria-label={`Retirer un ${i.product.name}`} onClick={() => setQuantity(i.slug, i.variant, i.quantity - 1)}>
                        <Minus className="size-4" />
                      </button>
                      <span className="sn-num w-8 text-center font-semibold">{i.quantity}</span>
                      <button type="button" className="grid size-10 place-items-center" aria-label={`Ajouter un ${i.product.name}`} onClick={() => setQuantity(i.slug, i.variant, i.quantity + 1)}>
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <span className="sn-num w-28 text-right font-semibold">{mad(i.lineTotal)}</span>
                    <button type="button" onClick={() => remove(i.slug, i.variant)} aria-label={`Supprimer ${i.product.name}`} className="grid size-10 place-items-center rounded-full text-sn-ink/50 hover:bg-sn-sand-dark hover:text-sn-ink">
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={clear} className="mt-4 text-sm font-semibold text-sn-navy underline-offset-4 hover:underline">
                Vider le panier
              </button>
            </div>
            <aside aria-label="Total" className="sn-card h-fit p-6 lg:sticky lg:top-28 lg:col-span-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sn-ink/70">Sous-total</span>
                <span className="sn-num font-[family-name:var(--sn-font-display)] text-3xl font-black text-sn-navy">{mad(subtotal)}</span>
              </div>
              <p className="mt-2 text-sm text-sn-ink/60">Livraison en {sinnova.deliveryDelay} partout au Maroc ; les frais éventuels vous sont confirmés avec la commande.</p>
              <div className="mt-6 grid gap-2">
                <SnButtonLink to="/ma/commande" size="lg" className="w-full justify-between">Passer la commande</SnButtonLink>
                <SnButtonA href={wa} variant="outline" arrow={false} className="w-full">Commander via WhatsApp</SnButtonA>
              </div>
            </aside>
          </div>
        )}
      </section>
    </>
  );
}
