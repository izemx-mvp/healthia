import { sinnova } from "@/config/brands/sinnova";
import type { Order } from "@/lib/stores/orders";
import { whatsappUrl } from "@/lib/whatsapp";

import { mad } from "../common/Price";
import { SnButtonA, SnButtonLink } from "../common/SnButton";

/** Confirmation with an animated check (stroke drawn with CSS, static with reduced motion). */
export function OrderConfirmation({ order }: { order: Order }) {
  const delivery = sinnova.deliveryOptions.find((d) => d.id === order.deliveryId);
  return (
    <section aria-label="Commande envoyée" className="mx-auto max-w-3xl px-6 pb-28 pt-36 text-center">
      <svg viewBox="0 0 120 120" className="mx-auto size-32" aria-hidden>
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--sn-sand-dark)" strokeWidth="6" />
        <circle cx="60" cy="60" r="54" fill="none" stroke="var(--sn-cyan)" strokeWidth="6" strokeLinecap="round" pathLength={1} className="sn-draw" style={{ transform: "rotate(-90deg)", transformOrigin: "center" }} />
        <path d="M38 62l15 15 30-33" fill="none" stroke="var(--sn-navy)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="sn-draw sn-draw-delay" />
      </svg>
      <p className="sn-eyebrow mt-8 justify-center text-sn-navy">Commande envoyée</p>
      <h1 className="sn-title mt-4">Merci, c'est noté.</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-sn-ink/75">
        Votre commande <strong className="sn-num text-sn-ink">{order.number}</strong> a bien été transmise. Notre équipe vous appelle pour confirmer la disponibilité et le créneau de {delivery?.kind === "pickup" ? "retrait" : "livraison"}.
      </p>
      <dl className="sn-card mx-auto mt-10 grid max-w-xl gap-4 p-6 text-left sm:grid-cols-3">
        <div>
          <dt className="text-sm text-sn-ink/60">Articles</dt>
          <dd className="sn-num text-xl font-semibold">{order.lines.reduce((n, l) => n + l.quantity, 0)}</dd>
        </div>
        <div>
          <dt className="text-sm text-sn-ink/60">Total</dt>
          <dd className="sn-num text-xl font-semibold">{order.total !== null ? mad(order.total) : "—"}</dd>
        </div>
        <div>
          <dt className="text-sm text-sn-ink/60">{delivery?.kind === "pickup" ? "Retrait" : "Livraison"}</dt>
          <dd className="text-xl font-semibold">{delivery?.delay ?? sinnova.deliveryDelay}</dd>
        </div>
      </dl>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <SnButtonLink to="/ma/compte">Suivre mes commandes</SnButtonLink>
        <SnButtonA href={whatsappUrl(sinnova, `Bonjour Sinnova, je viens de passer la commande ${order.number}.`)} variant="outline" arrow={false}>
          Nous écrire sur WhatsApp
        </SnButtonA>
      </div>
    </section>
  );
}
