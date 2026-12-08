import { Building2, Check, FlaskConical, GraduationCap, Headset, Layers, Zap } from "lucide-react";
import { useState } from "react";

import { moroccoCities } from "@/config/brands/sinnova";
import { cn } from "@/lib/utils";
import { hasErrors, isEmail, isPhone, required, type Errors } from "@/lib/validation";

import { PageHero } from "../common/PageHero";
import { SnButton, SnButtonLink } from "../common/SnButton";
import { SnInput, SnSelect, SnTextarea } from "../common/SnField";
import { StaggerGrid } from "../motion/StaggerGrid";

const SERVICES = [
  {
    icon: Layers,
    title: "Achat par protocole",
    text: "Chaque solution clinique liste les produits étape par étape. Un clic ajoute tout le protocole au panier.",
    to: "/ma/solutions",
    cta: "Voir les solutions",
  },
  {
    icon: Zap,
    title: "Commande rapide",
    text: "Saisissez vos références, collez une liste depuis Excel ou recommandez vos produits habituels.",
    to: "/ma/commande-rapide",
    cta: "Commander par référence",
  },
  {
    icon: Headset,
    title: "Conseil technique",
    text: "Choix d'un adhésif, d'un ciment, d'une teinte ou d'une fraise : nos conseillers vous répondent par téléphone et WhatsApp.",
    to: "/ma/contact",
    cta: "Poser une question",
  },
  {
    icon: GraduationCap,
    title: "Sinnova Academy",
    text: "Des ateliers pratiques en petits groupes à Casablanca et à Rabat pour maîtriser les protocoles.",
    to: "/ma/academy",
    cta: "Voir les ateliers",
  },
];

const AUDIENCES = [
  { icon: Building2, title: "Cabinets", text: "Commandes simples, compte pro et réassort rapide de vos produits habituels." },
  { icon: Layers, title: "Cliniques et centres", text: "Un interlocuteur dédié et un devis pour vos besoins réguliers sur plusieurs fauteuils." },
  { icon: FlaskConical, title: "Laboratoires de prothèse", text: "Primaires, silanes et produits de préparation des intrados en céramique et en zircone." },
  { icon: GraduationCap, title: "Étudiants", text: "Les matériaux de référence pour les travaux pratiques et la préparation aux examens." },
];

type QuoteForm = { structure: string; nom: string; telephone: string; email: string; ville: string; besoin: string };
const empty: QuoteForm = { structure: "", nom: "", telephone: "", email: "", ville: "", besoin: "" };
const STRUCTURES = ["Cabinet", "Clinique ou centre dentaire", "Laboratoire de prothèse", "Faculté ou école", "Autre"];

/** /ma/services — services for professionals, who we serve, and a quote request (frontend only). */
export function ServicesPage() {
  const [kind, setKind] = useState(STRUCTURES[0]!);
  const [v, setV] = useState<QuoteForm>(empty);
  const [errors, setErrors] = useState<Errors<QuoteForm>>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof QuoteForm) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = required(v, ["structure", "nom", "telephone", "ville", "besoin"]);
    if (v.telephone && !isPhone(v.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    if (v.email && !isEmail(v.email)) errs.email = "Adresse e-mail invalide.";
    setErrors(errs);
    if (hasErrors(errs)) {
      document.getElementById(`dv-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Services aux professionnels"
        crumbs={[{ label: "Services pro" }]}
        lines={["Plus qu'un catalogue,", <span key="b" className="text-sn-blue">un partenaire.</span>]}
        intro="Achat par protocole, commande rapide, conseil technique et formation : tout ce qu'il faut pour équiper votre cabinet sans perdre de temps."
      />

      <section aria-label="Nos services" className="mx-auto max-w-7xl px-6 pb-20">
        <StaggerGrid className="grid gap-5 md:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, text, to, cta }, i) => (
            <article key={title} className={cn("sn-card flex flex-col p-8", i === 0 && "md:row-span-1")}>
              <span className="grid size-14 place-items-center rounded-2xl bg-sn-navy text-sn-cyan">
                <Icon className="size-6" aria-hidden />
              </span>
              <h2 className="mt-6 font-[family-name:var(--sn-font-display)] text-3xl font-extrabold text-sn-ink">{title}</h2>
              <p className="mt-3 max-w-md text-sn-ink/70">{text}</p>
              <SnButtonLink to={to} variant="outline" className="mt-8 self-start">
                {cta}
              </SnButtonLink>
            </article>
          ))}
        </StaggerGrid>
      </section>

      <section aria-labelledby="aud-t" data-theme="dark" className="sn-grain relative overflow-hidden bg-sn-navy-deep py-24 text-white">
        <span aria-hidden className="sn-glow pointer-events-none absolute -right-40 -top-40 size-[44rem] opacity-60" />
        <div className="relative mx-auto max-w-7xl px-6">
          <p className="sn-eyebrow text-sn-mist">Pour qui</p>
          <h2 id="aud-t" className="sn-title mt-4 text-white">
            Chaque structure, <span className="text-sn-cyan">son accompagnement.</span>
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[28px] border border-white/10 bg-white/5 p-7">
                <Icon className="size-7 text-sn-cyan" aria-hidden />
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="devis" aria-labelledby="devis-t" className="mx-auto grid max-w-7xl scroll-mt-28 gap-12 px-6 py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="sn-eyebrow text-sn-navy">Demande de devis</p>
          <h2 id="devis-t" className="sn-title mt-4">Équipez votre structure</h2>
          <p className="mt-5 text-lg text-sn-ink/70">
            Ouverture d'un cabinet, réassort régulier pour une clinique, besoins d'un laboratoire : décrivez votre besoin, un conseiller revient vers vous avec une proposition.
          </p>
          <ul className="mt-8 space-y-3 text-sn-ink/80">
            {["Réponse par téléphone ou WhatsApp", "Proposition adaptée à vos volumes", "Facture avec ICE"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-full bg-sn-cyan text-sn-navy-deep">
                  <Check className="size-3.5" aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="sn-card p-6 md:p-10 lg:col-span-7">
          {sent ? (
            <div role="status" className="py-16 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-sn-navy text-sn-cyan">
                <Check className="size-8" aria-hidden />
              </span>
              <h3 className="mt-6 font-[family-name:var(--sn-font-display)] text-3xl font-black">Demande bien reçue.</h3>
              <p className="mt-3 text-sn-ink/70">
                Merci {v.nom.split(" ")[0]}, un conseiller vous contacte au {v.telephone} pour préparer votre devis.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-semibold">Type de structure</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {STRUCTURES.map((s) => (
                    <label
                      key={s}
                      className={cn(
                        "inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sn-cyan",
                        kind === s ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40",
                      )}
                    >
                      <input type="radio" name="kind" value={s} checked={kind === s} onChange={() => setKind(s)} className="sr-only" />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>
              <SnInput id="dv-structure" label="Nom de la structure" value={v.structure} onChange={set("structure")} error={errors.structure} autoComplete="organization" />
              <SnInput id="dv-nom" label="Nom et prénom" value={v.nom} onChange={set("nom")} error={errors.nom} autoComplete="name" />
              <SnInput id="dv-telephone" label="Téléphone" type="tel" value={v.telephone} onChange={set("telephone")} error={errors.telephone} autoComplete="tel" />
              <SnInput id="dv-email" label="E-mail (facultatif)" type="email" value={v.email} onChange={set("email")} error={errors.email} autoComplete="email" />
              <SnSelect id="dv-ville" label="Ville" value={v.ville} onChange={set("ville")} error={errors.ville} className="sm:col-span-2">
                <option value="">Choisir une ville</option>
                {moroccoCities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </SnSelect>
              <SnTextarea
                id="dv-besoin"
                label="Votre besoin"
                value={v.besoin}
                onChange={set("besoin")}
                error={errors.besoin}
                placeholder="Produits, quantités, fréquence de commande, nombre de fauteuils…"
                className="sm:col-span-2"
              />
              <div className="sm:col-span-2">
                <SnButton type="submit" size="lg">
                  Envoyer ma demande
                </SnButton>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
