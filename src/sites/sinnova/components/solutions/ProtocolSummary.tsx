import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { sinnova } from "@/config/brands/sinnova";
import { useCart } from "@/lib/stores/cart";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

import type { Solution } from "../../data/solutions";
import { protocolTotal, type ProtocolLine } from "../../lib/protocol";
import { useSnUi } from "../../lib/ui-store";
import { mad } from "../common/Price";
import { SnButton, SnButtonA } from "../common/SnButton";

/** Sticky summary of the protocol: lines, total, add-all and WhatsApp buttons. */
export function ProtocolSummary({ solution, lines }: { solution: Solution; lines: ProtocolLine[] }) {
  const add = useCart((s) => s.add);
  const setUi = useSnUi((s) => s.set);
  const [added, setAdded] = useState(false);
  const total = protocolTotal(lines);
  const count = lines.reduce((n, l) => n + l.quantity, 0);

  const addAll = () => {
    for (const l of lines) if (l.product.inStock) add(l.product.slug, l.quantity, l.variant);
    setAdded(true);
    toast.success("Protocole ajouté au panier", {
      description: `${solution.name} · ${count} article${count > 1 ? "s" : ""}`,
      action: { label: "Voir le panier", onClick: () => setUi({ cartOpen: true }) },
    });
    window.setTimeout(() => setAdded(false), 2200);
  };

  const wa = whatsappUrl(
    sinnova,
    orderMessage(
      sinnova,
      lines.map((l) => ({ name: l.variant ? `${l.product.name} (${l.variant})` : l.product.name, reference: l.product.reference, quantity: l.quantity })),
      `Bonjour Sinnova, je souhaite commander le protocole « ${solution.name} » :`,
    ),
  );

  return (
    <aside aria-label="Récapitulatif du protocole" className="sn-card p-6 lg:sticky lg:top-28">
      <p className="sn-eyebrow text-sn-navy">Votre protocole</p>
      <ul className="mt-5 space-y-3">
        {lines.map((l) => (
          <li key={l.step.id} className="flex items-baseline justify-between gap-4 text-sm">
            <span className="min-w-0">
              <span className="block truncate font-medium text-sn-ink">{l.product.name}</span>
              <span className="block text-xs text-sn-ink/55">{l.step.title}</span>
            </span>
            <span className="sn-num shrink-0 text-sn-ink">
              {l.quantity > 1 && <span className="text-sn-ink/55">{l.quantity} × </span>}
              {mad(l.unitPrice)}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-baseline justify-between border-t border-sn-sand-dark pt-5">
        <span className="text-sn-ink/70">
          Total <span className="text-sm">({count} article{count > 1 ? "s" : ""})</span>
        </span>
        <span className="sn-num font-[family-name:var(--sn-font-display)] text-3xl font-black text-sn-navy" aria-live="polite">
          {mad(total)}
        </span>
      </div>
      <div className="mt-6 grid gap-2">
        <SnButton
          onClick={addAll}
          disabled={lines.length === 0}
          size="lg"
          className="h-auto min-h-14 w-full justify-between py-2 text-left leading-tight"
          icon={added ? <Check className="size-5 text-sn-cyan" /> : <ShoppingBag className="size-5" />}
        >
          {added ? "Ajouté au panier" : "Ajouter tout le protocole au panier"}
        </SnButton>
        <SnButtonA href={wa} variant="outline" arrow={false} className="w-full">
          Commander via WhatsApp
        </SnButtonA>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-sn-ink/55">
        Les fraises Komet sont ajoutées dans leur premier diamètre ; modifiable dans le panier ou sur la fiche produit. Suivez toujours le mode d'emploi du fabricant.
      </p>
    </aside>
  );
}
