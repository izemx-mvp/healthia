import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

import { WhatsappIcon } from "@/components/common/SocialIcons";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { formatDate, formatPrice } from "@/lib/format";
import { CountryLink } from "@/lib/links";
import type { Order } from "@/lib/stores/orders";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

export function OrderConfirmation({ order }: { order: Order }) {
  const brand = useBrand();
  const delivery = brand.deliveryOptions.find((d) => d.id === order.deliveryId);
  const payment = brand.paymentMethods.find((p) => p.id === order.paymentId);
  const wa = orderMessage(
    brand,
    order.lines.map((l) => ({ name: l.variant ? `${l.name} — ${l.variant}` : l.name, reference: l.reference, quantity: l.quantity })),
    `Bonjour ${brand.name}, je viens de passer la commande ${order.number} (${order.customer.cabinet}, ${order.customer.zone}) :`,
  );

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-2xl text-center">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-tint text-success">
        <CheckCircle2 className="size-8" strokeWidth={1.5} aria-hidden />
      </span>
      <h2 className="mt-6 text-3xl font-extrabold text-primary sm:text-4xl">Merci, votre commande est enregistrée</h2>
      <p className="mt-3 text-muted-foreground">
        Commande <span className="font-semibold text-primary">{order.number}</span> du{" "}
        {formatDate(order.createdAt, brand.locale)}. Un conseiller vous appelle pour confirmer la disponibilité et la livraison.
      </p>

      <div className="mt-8 glass-card rounded-3xl p-6 text-left">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Livraison</dt>
            <dd className="font-semibold text-primary">{delivery?.label}</dd>
            <dd className="text-muted-foreground">{order.customer.adresse}, {order.customer.extra["commune"] ? `${order.customer.extra["commune"]}, ` : ""}{order.customer.zone}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Paiement</dt>
            <dd className="font-semibold text-primary">{payment?.label}</dd>
          </div>
        </dl>
        <ul className="mt-5 divide-y border-t">
          {order.lines.map((l) => (
            <li key={`${l.slug}-${l.variant ?? ""}`} className="flex justify-between gap-4 py-2.5 text-sm">
              <span>
                {l.quantity} × {l.name}
                {l.variant && <span className="text-muted-foreground"> — {l.variant}</span>}
              </span>
              {l.unitPrice !== null && <span className="tabular-nums">{formatPrice(l.unitPrice * l.quantity, brand)}</span>}
            </li>
          ))}
        </ul>
        {order.total !== null && (
          <p className="mt-3 flex justify-between border-t pt-3 font-display font-bold text-primary">
            <span>Total produits</span>
            <span className="tabular-nums">{formatPrice(order.total, brand)}</span>
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <a href={whatsappUrl(brand, wa)} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon className="size-4" /> Envoyer aussi sur WhatsApp
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <CountryLink to="/boutique">Continuer mes achats</CountryLink>
        </Button>
      </div>
    </motion.div>
  );
}
