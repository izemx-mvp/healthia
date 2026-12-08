import { Banknote, Building2, FileText, Landmark, PackageCheck, PhoneCall, Store, Truck } from "lucide-react";

import { sinnova } from "@/config/brands/sinnova";

import { PageHero } from "../common/PageHero";
import { SnButtonLink } from "../common/SnButton";
import { StaggerGrid } from "../motion/StaggerGrid";

/** Delivery estimate per city group, consistent with the chatbot note in the brand config. */
const ZONES = [
  { delay: "24h", title: "Grand Casablanca et axe Rabat–Kénitra", cities: ["Casablanca", "Mohammedia", "Rabat", "Salé", "Témara", "Kénitra"] },
  {
    delay: "48–72h",
    title: "Toutes les autres villes",
    cities: ["Marrakech", "Agadir", "Fès", "Meknès", "Tanger", "Tétouan", "Oujda", "Laâyoune", "Dakhla"],
  },
];

const STEPS = [
  { icon: PackageCheck, title: "Commande validée", text: "Vous recevez la confirmation avec le récapitulatif et le numéro de commande." },
  { icon: Building2, title: "Préparation à Casablanca", text: "Votre commande est préparée depuis notre stock, lot par lot." },
  { icon: Truck, title: "Expédition", text: "Vous êtes prévenu à l'expédition ; le livreur vous appelle avant de passer." },
  { icon: PhoneCall, title: "Réception au cabinet", text: "Vous réglez à la livraison ou par virement, facture jointe." },
];

/** /ma/livraison — delivery zones and delays, how an order travels, payment and invoicing. */
export function DeliveryPage() {
  const options = sinnova.deliveryOptions;
  const payments = sinnova.paymentMethods;
  return (
    <>
      <PageHero
        eyebrow="Livraison & paiement"
        crumbs={[{ label: "Livraison et paiement" }]}
        lines={["Partout au Maroc,", <span key="b" className="text-sn-blue">en 24 à 72h.</span>]}
        intro={`Nous livrons les cabinets, cliniques et laboratoires ${sinnova.countryPhrase}, depuis notre stock de Casablanca.`}
        image="about/delivery"
      />

      <section aria-labelledby="zones-t" className="mx-auto max-w-7xl px-6 py-20">
        <p className="sn-eyebrow text-sn-navy">Délais</p>
        <h2 id="zones-t" className="sn-title mt-4">Combien de temps pour être livré ?</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ZONES.map((z) => (
            <article key={z.title} className="sn-card p-8">
              <p className="sn-num font-[family-name:var(--sn-font-display)] text-6xl font-black text-sn-navy">{z.delay}</p>
              <h3 className="mt-3 text-xl font-semibold text-sn-ink">{z.title}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {z.cities.map((c) => (
                  <li key={c} className="rounded-full bg-sn-sand-dark/70 px-3 py-1 text-sm text-sn-ink/80">
                    {c}
                  </li>
                ))}
                {z.delay !== "24h" && <li className="rounded-full bg-sn-navy px-3 py-1 text-sm text-white">et toutes les autres villes</li>}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm text-sn-ink/60">Délais indicatifs en jours ouvrés, à compter de la confirmation de la commande.</p>
      </section>

      <section aria-labelledby="options-t" className="bg-sn-sand-light/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="sn-eyebrow text-sn-navy">Modes de livraison</p>
          <h2 id="options-t" className="sn-title mt-4">Au cabinet ou en retrait</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {options.map((o) => (
              <article key={o.id} className="sn-card flex gap-5 p-7">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sn-navy text-sn-cyan">
                  {o.kind === "pickup" ? <Store className="size-6" aria-hidden /> : <Truck className="size-6" aria-hidden />}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-sn-ink">{o.label}</h3>
                  <p className="mt-2 text-sn-ink/70">{o.description}</p>
                  <p className="sn-num mt-3 text-sm font-semibold text-sn-navy">{o.delay}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-t" className="mx-auto max-w-7xl px-6 py-20">
        <p className="sn-eyebrow text-sn-navy">Le parcours de votre colis</p>
        <h2 id="steps-t" className="sn-title mt-4">De notre stock à votre cabinet</h2>
        <StaggerGrid as="ol" className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="sn-card relative p-6">
              <span className="sn-num absolute right-6 top-6 text-sm text-sn-ink/40">{String(i + 1).padStart(2, "0")}</span>
              <Icon className="size-7 text-sn-blue" aria-hidden />
              <h3 className="mt-6 text-lg font-semibold text-sn-ink">{title}</h3>
              <p className="mt-2 text-sm text-sn-ink/70">{text}</p>
            </li>
          ))}
        </StaggerGrid>
      </section>

      <section aria-labelledby="pay-t" data-theme="dark" className="sn-grain relative overflow-hidden bg-sn-navy-deep py-20 text-white">
        <span aria-hidden className="sn-glow pointer-events-none absolute -left-40 top-0 size-[40rem] opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="sn-eyebrow text-sn-mist">Paiement et facturation</p>
          <h2 id="pay-t" className="sn-title mt-4 text-white">Payez comme vous préférez</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {payments.map((p) => (
              <article key={p.id} className="rounded-[28px] border border-white/10 bg-white/5 p-7">
                {p.id === "cod" ? <Banknote className="size-7 text-sn-cyan" aria-hidden /> : <Landmark className="size-7 text-sn-cyan" aria-hidden />}
                <h3 className="mt-5 text-xl font-semibold">{p.label}</h3>
                <p className="mt-2 text-white/70">{p.description}</p>
              </article>
            ))}
            <article className="rounded-[28px] border border-white/10 bg-white/5 p-7">
              <FileText className="size-7 text-sn-cyan" aria-hidden />
              <h3 className="mt-5 text-xl font-semibold">Facture avec ICE</h3>
              <p className="mt-2 text-white/70">Une facture au nom de votre cabinet ou de votre société, avec votre ICE, accompagne chaque commande.</p>
            </article>
          </div>
        </div>
      </section>

      <section aria-label="Aller plus loin" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-16">
        <p className="max-w-xl text-lg text-sn-ink/75">Une question sur une livraison en cours ou un envoi urgent ? Notre équipe vous répond.</p>
        <div className="flex flex-wrap gap-3">
          <SnButtonLink to="/ma/faq" variant="outline">Questions fréquentes</SnButtonLink>
          <SnButtonLink to="/ma/contact">Nous contacter</SnButtonLink>
        </div>
      </section>
    </>
  );
}
