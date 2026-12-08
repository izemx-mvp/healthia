import { useMemo, useState, type ReactNode } from "react";

import { moroccoCities, sinnova } from "@/config/brands/sinnova";
import { resolveCart } from "@/lib/cart-view";
import { useAuth } from "@/lib/stores/auth";
import { useCart } from "@/lib/stores/cart";
import { newOrderNumber, useOrders, type Order } from "@/lib/stores/orders";
import { hasErrors, isEmail, isPhone, required, type Errors } from "@/lib/validation";

import { useSnHydrated } from "../../lib/ui-store";
import { PageHero } from "../common/PageHero";
import { mad } from "../common/Price";
import { SnButton, SnButtonLink } from "../common/SnButton";
import { ChoiceCard, SnInput, SnSelect, SnTextarea } from "../common/SnField";
import { OrderConfirmation } from "./OrderConfirmation";

type Form = {
  cabinet: string;
  nom: string;
  telephone: string;
  email: string;
  ice: string;
  ville: string;
  adresse: string;
  note: string;
};

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="sn-card p-6 md:p-8">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-4">
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-sn-navy font-[family-name:var(--sn-font-display)] text-lg font-black text-white">{n}</span>
        <h2 className="font-[family-name:var(--sn-font-display)] text-2xl font-black md:text-3xl">{title}</h2>
      </div>
      <div className="mt-6">{children}</div>
    </fieldset>
  );
}

/** /ma/commande — one-page checkout with numbered sections; the order is saved in "ma:orders". */
export function CheckoutPage() {
  const hydrated = useSnHydrated();
  const { user } = useAuth();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const addOrder = useOrders((s) => s.addOrder);
  const { items, subtotal } = useMemo(() => resolveCart(lines, "ma"), [lines]);
  const [form, setForm] = useState<Form | null>(null);
  const [delivery, setDelivery] = useState(sinnova.deliveryOptions[0]?.id ?? "");
  const [payment, setPayment] = useState(sinnova.paymentMethods[0]?.id ?? "");
  const [errors, setErrors] = useState<Errors<Form>>({});
  const [done, setDone] = useState<Order | null>(null);

  // Prefilled from the pro account once stores are hydrated.
  const values: Form = form ?? {
    cabinet: user?.cabinet ?? "",
    nom: user?.nom ?? "",
    telephone: user?.telephone ?? "",
    email: user?.email ?? "",
    ice: user?.extra?.["ice"] ?? "",
    ville: user?.wilaya ?? "",
    adresse: "",
    note: "",
  };
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm({ ...values, [k]: e.target.value });
  const pickup = sinnova.deliveryOptions.find((d) => d.id === delivery)?.kind === "pickup";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Errors<Form> = required(values, pickup ? ["cabinet", "nom", "telephone", "email"] : ["cabinet", "nom", "telephone", "email", "ville", "adresse"]);
    if (values.telephone && !isPhone(values.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    if (values.email && !isEmail(values.email)) errs.email = "Adresse e-mail invalide.";
    if (values.ice && !/^\d{15}$/.test(values.ice.replace(/\s/g, ""))) errs.ice = "L'ICE comporte 15 chiffres.";
    setErrors(errs);
    if (hasErrors(errs)) {
      const first = Object.keys(errs)[0];
      document.getElementById(`co-${first}`)?.focus();
      return;
    }
    const order: Order = {
      number: newOrderNumber("SN"),
      createdAt: new Date().toISOString(),
      lines: items.map((i) => ({ slug: i.slug, name: i.product.name, reference: i.product.reference, quantity: i.quantity, unitPrice: i.unitPrice, ...(i.variant ? { variant: i.variant } : {}) })),
      customer: {
        cabinet: values.cabinet.trim(),
        nom: values.nom.trim(),
        telephone: values.telephone.trim(),
        email: values.email.trim(),
        zone: pickup ? "Casablanca" : values.ville,
        adresse: pickup ? "Retrait au dépôt" : values.adresse.trim(),
        extra: { ...(values.ice ? { ice: values.ice.replace(/\s/g, "") } : {}), ...(values.note ? { note: values.note.trim() } : {}) },
      },
      deliveryId: delivery,
      paymentId: payment,
      total: subtotal,
      status: "envoyée",
    };
    addOrder(order);
    clear();
    setDone(order);
    window.scrollTo({ top: 0 });
  };

  if (done) return <OrderConfirmation order={done} />;

  return (
    <>
      <PageHero eyebrow="Commande" crumbs={[{ label: "Panier", to: "/ma/panier" }, { label: "Commande" }]} lines={["Finaliser la commande."]} />
      <section aria-label="Formulaire de commande" className="mx-auto max-w-7xl px-6 pb-28">
        {!hydrated ? (
          <div className="h-60" />
        ) : items.length === 0 ? (
          <div className="sn-card p-12 text-center">
            <p className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Votre panier est vide.</p>
            <SnButtonLink to="/ma/catalogue" className="mt-6">Parcourir le catalogue</SnButtonLink>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <Step n={1} title="Vos coordonnées">
                <div className="grid gap-4 sm:grid-cols-2">
                  <SnInput id="co-cabinet" label="Cabinet, clinique ou laboratoire" autoComplete="organization" value={values.cabinet} onChange={set("cabinet")} error={errors.cabinet} />
                  <SnInput id="co-nom" label="Nom et prénom" autoComplete="name" value={values.nom} onChange={set("nom")} error={errors.nom} />
                  <SnInput id="co-telephone" label="Téléphone" type="tel" autoComplete="tel" placeholder="06 12 34 56 78" value={values.telephone} onChange={set("telephone")} error={errors.telephone} />
                  <SnInput id="co-email" label="E-mail" type="email" autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
                  <SnInput id="co-ice" label="ICE (facultatif)" inputMode="numeric" hint="Identifiant commun de l'entreprise, 15 chiffres, pour la facture." value={values.ice} onChange={set("ice")} error={errors.ice} className="sm:col-span-2" />
                </div>
              </Step>
              <Step n={2} title="Livraison">
                <div className="grid gap-3 sm:grid-cols-2">
                  {sinnova.deliveryOptions.map((d) => (
                    <ChoiceCard key={d.id} name="delivery" value={d.id} checked={delivery === d.id} onChange={() => setDelivery(d.id)} title={d.label} text={d.description} aside={<span className="sn-num text-sm font-semibold text-sn-navy">{d.delay}</span>} />
                  ))}
                </div>
                {!pickup && (
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <SnSelect id="co-ville" label="Ville" value={values.ville} onChange={set("ville")} error={errors.ville}>
                      <option value="">Choisir une ville</option>
                      {moroccoCities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </SnSelect>
                    <SnInput id="co-adresse" label="Adresse du cabinet" autoComplete="street-address" value={values.adresse} onChange={set("adresse")} error={errors.adresse} />
                  </div>
                )}
              </Step>
              <Step n={3} title="Paiement">
                <div className="grid gap-3 sm:grid-cols-2">
                  {sinnova.paymentMethods.map((p) => (
                    <ChoiceCard key={p.id} name="payment" value={p.id} checked={payment === p.id} onChange={() => setPayment(p.id)} title={p.label} text={p.description} />
                  ))}
                </div>
                <SnTextarea id="co-note" label="Remarque (facultatif)" placeholder="Horaires de réception, étage, consignes…" value={values.note} onChange={set("note")} className="mt-5" />
              </Step>
            </div>
            <aside aria-label="Récapitulatif" className="sn-card h-fit p-6 lg:sticky lg:top-28 lg:col-span-4">
              <h2 className="sn-eyebrow text-sn-navy">Récapitulatif</h2>
              <ul className="mt-5 max-h-80 space-y-3 overflow-y-auto pr-1" data-lenis-prevent>
                {items.map((i) => (
                  <li key={`${i.slug}-${i.variant ?? ""}`} className="flex justify-between gap-4 text-sm">
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{i.product.name}</span>
                      <span className="text-xs text-sn-ink/55">× {i.quantity}{i.variant ? ` · ${i.variant}` : ""}</span>
                    </span>
                    <span className="sn-num shrink-0">{mad(i.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-baseline justify-between border-t border-sn-sand-dark pt-5">
                <span className="text-sn-ink/70">Total</span>
                <span className="sn-num font-[family-name:var(--sn-font-display)] text-3xl font-black text-sn-navy">{mad(subtotal)}</span>
              </div>
              <p className="mt-2 text-xs text-sn-ink/55">Prix en MAD. Frais de livraison éventuels confirmés par téléphone avant expédition.</p>
              <SnButton type="submit" size="lg" className="mt-6 w-full justify-between">Envoyer la commande</SnButton>
              <p className="mt-3 text-xs text-sn-ink/55">Aucun paiement en ligne : vous réglez à la livraison ou par virement.</p>
            </aside>
          </form>
        )}
      </section>
    </>
  );
}
