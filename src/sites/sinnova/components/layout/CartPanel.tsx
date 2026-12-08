import * as Dialog from "@radix-ui/react-dialog";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useMemo } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { getProductsBySlugs } from "@/lib/catalog";
import { resolveCart } from "@/lib/cart-view";
import { useCart } from "@/lib/stores/cart";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

import { defaultVariant } from "../../lib/protocol";
import { useSnUi } from "../../lib/ui-store";
import { mad } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnButtonA, SnButtonLink } from "../common/SnButton";
import { SnLink } from "../common/SnLink";

/** Slide-in cart: lines, "Complétez votre protocole", subtotal, order and WhatsApp buttons. */
export function CartPanel() {
  const open = useSnUi((s) => s.cartOpen);
  const set = useSnUi((s) => s.set);
  const lines = useCart((s) => s.lines);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const add = useCart((s) => s.add);
  const { items, subtotal } = useMemo(() => resolveCart(lines, "ma"), [lines]);
  const close = () => set({ cartOpen: false });

  const suggestions = useMemo(() => {
    const inCart = new Set(items.map((i) => i.product.slug));
    const slugs = [...new Set(items.flatMap((i) => i.product.boughtTogether))].filter((s) => !inCart.has(s));
    return getProductsBySlugs(slugs, "ma").filter((p) => p.inStock).slice(0, 3);
  }, [items]);

  const wa = whatsappUrl(
    sinnova,
    orderMessage(
      sinnova,
      items.map((i) => ({ name: i.variant ? `${i.product.name} (${i.variant})` : i.product.name, reference: i.product.reference, quantity: i.quantity })),
    ),
  );

  return (
    <Dialog.Root open={open} onOpenChange={(v) => set({ cartOpen: v })}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-sn-navy-deep/45 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-[91] flex w-full max-w-md flex-col bg-sn-sand shadow-2xl data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:duration-500 sm:inset-y-3 sm:right-3 sm:rounded-[32px]"
        >
          <div className="flex items-center justify-between px-6 pb-4 pt-6">
            <Dialog.Title className="font-[family-name:var(--sn-font-display)] text-3xl font-black tracking-tight text-sn-ink">
              Votre panier
            </Dialog.Title>
            <Dialog.Close className="grid size-11 place-items-center rounded-full bg-sn-navy text-white" aria-label="Fermer le panier">
              <X className="size-5" />
            </Dialog.Close>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-sn-sand-dark text-sn-navy">
                <ShoppingBag className="size-7" />
              </span>
              <p className="text-lg font-semibold text-sn-ink">Votre panier est vide.</p>
              <p className="text-sn-ink/70">Commencez par un protocole complet, ou saisissez vos références.</p>
              <div className="mt-2 flex flex-col gap-2">
                <SnButtonLink to="/ma/solutions" className="w-full">Voir les solutions</SnButtonLink>
                <SnLink to="/ma/commande-rapide" onClick={close} className="text-sm font-semibold text-sn-navy underline-offset-4 hover:underline">
                  Commande rapide
                </SnLink>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto overscroll-contain px-6" data-lenis-prevent>
                <ul className="divide-y divide-sn-sand-dark">
                  {items.map((i) => (
                    <li key={`${i.slug}-${i.variant ?? ""}`} className="flex gap-4 py-4">
                      <ProductVisual product={i.product} className="size-20 shrink-0 rounded-2xl" />
                      <div className="min-w-0 flex-1">
                        <SnLink to={`/ma/produit/${i.slug}`} onClick={close} className="line-clamp-2 font-semibold leading-snug text-sn-ink hover:underline">
                          {i.product.name}
                        </SnLink>
                        <p className="mt-0.5 text-xs text-sn-ink/60">
                          Réf. {i.product.reference}
                          {i.variant ? ` · ${i.variant}` : ""}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-sn-sand-dark bg-sn-sand-light">
                            <button type="button" className="grid size-8 place-items-center" aria-label={`Retirer un ${i.product.name}`} onClick={() => setQuantity(i.slug, i.variant, i.quantity - 1)}>
                              <Minus className="size-3.5" />
                            </button>
                            <span className="sn-num w-7 text-center text-sm font-semibold" aria-live="polite">{i.quantity}</span>
                            <button type="button" className="grid size-8 place-items-center" aria-label={`Ajouter un ${i.product.name}`} onClick={() => setQuantity(i.slug, i.variant, i.quantity + 1)}>
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <span className="sn-num font-semibold text-sn-ink">{mad(i.lineTotal)}</span>
                        </div>
                      </div>
                      <button type="button" onClick={() => remove(i.slug, i.variant)} aria-label={`Supprimer ${i.product.name}`} className="self-start p-1 text-sn-ink/45 hover:text-sn-ink">
                        <Trash2 className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                {suggestions.length > 0 && (
                  <section aria-labelledby="sn-complete" className="mb-6 mt-2 rounded-[24px] bg-sn-sand-light p-4 ring-1 ring-sn-sand-dark">
                    <h3 id="sn-complete" className="sn-eyebrow text-sn-navy">Complétez votre protocole</h3>
                    <ul className="mt-3 space-y-2">
                      {suggestions.map((p) => {
                        const v = defaultVariant(p);
                        return (
                          <li key={p.slug} className="flex items-center gap-3">
                            <ProductVisual product={p} className="size-12 shrink-0 rounded-xl" />
                            <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</span>
                            <button
                              type="button"
                              onClick={() => add(p.slug, 1, v)}
                              aria-label={`Ajouter ${p.name} au panier`}
                              className="grid size-9 shrink-0 place-items-center rounded-full bg-sn-navy text-white hover:bg-sn-navy-deep"
                            >
                              <Plus className="size-4" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                )}
              </div>
              <div className="border-t border-sn-sand-dark px-6 pb-6 pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sn-ink/70">Sous-total</span>
                  <span className="sn-num font-[family-name:var(--sn-font-display)] text-2xl font-black text-sn-ink">{mad(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-sn-ink/60">Livraison en {sinnova.deliveryDelay} partout au Maroc ; frais éventuels confirmés avec la commande.</p>
                <div className="mt-4 grid gap-2">
                  <span onClickCapture={close} className="contents">
                    <SnButtonLink to="/ma/commande" size="lg" className="w-full justify-between">
                      Commander
                    </SnButtonLink>
                  </span>
                  <SnButtonA href={wa} variant="outline" arrow={false} className="w-full">
                    Commander via WhatsApp
                  </SnButtonA>
                  <SnLink to="/ma/panier" onClick={close} className="mt-1 text-center text-sm font-semibold text-sn-navy underline-offset-4 hover:underline">
                    Voir le panier détaillé
                  </SnLink>
                </div>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
