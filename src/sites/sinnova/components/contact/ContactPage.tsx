import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { cn } from "@/lib/utils";
import { hasErrors, isEmail, isPhone, required, type Errors } from "@/lib/validation";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

import { PageHero } from "../common/PageHero";
import { SiteImage } from "../common/SiteImage";
import { SnButton, SnButtonA } from "../common/SnButton";
import { SnInput, SnTextarea } from "../common/SnField";

const subjects = ["Commande", "Devis", "Conseil produit", "Academy", "Partenariat", "Autre"];
type Form = { nom: string; telephone: string; email: string; message: string };

/**
 * /ma/contact — pill subjects, form and map. The form is mocked (confirmation on screen):
 * WhatsApp and phone are the live channels until a backend receives messages.
 */
export function ContactPage() {
  const c = sinnova.contact;
  const [subject, setSubject] = useState(subjects[0]!);
  const [v, setV] = useState<Form>({ nom: "", telephone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors<Form>>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = required(v, ["nom", "telephone", "message"]);
    if (v.telephone && !isPhone(v.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    if (v.email && !isEmail(v.email)) errs.email = "Adresse e-mail invalide.";
    setErrors(errs);
    if (hasErrors(errs)) {
      document.getElementById(`ct-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setSent(true);
  };

  return (
    <>
      <PageHero eyebrow="Contact" crumbs={[{ label: "Contact" }]} lines={["Parlons de", <span key="b" className="text-sn-blue">votre cabinet.</span>]} intro="Une commande, un devis, un conseil d'utilisation : notre équipe de Casablanca vous répond." />
      <section aria-label="Nous contacter" className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 lg:grid-cols-12">
        <div className="sn-card p-6 md:p-10 lg:col-span-7">
          {sent ? (
            <div role="status" className="py-16 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-sn-navy text-sn-cyan"><Check className="size-8" /></span>
              <h2 className="mt-6 font-[family-name:var(--sn-font-display)] text-3xl font-black">Message bien reçu.</h2>
              <p className="mt-3 text-sn-ink/70">Merci {v.nom.split(" ")[0]}, nous vous rappelons au {v.telephone} aux heures d'ouverture.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <fieldset>
                <legend className="text-sm font-semibold">Sujet</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <label key={s} className={cn("inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sn-cyan", subject === s ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40")}>
                      <input type="radio" name="subject" value={s} checked={subject === s} onChange={() => setSubject(s)} className="sr-only" />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <SnInput id="ct-nom" label="Nom et prénom" autoComplete="name" value={v.nom} onChange={set("nom")} error={errors.nom} />
                <SnInput id="ct-telephone" label="Téléphone" type="tel" autoComplete="tel" value={v.telephone} onChange={set("telephone")} error={errors.telephone} />
                <SnInput id="ct-email" label="E-mail (facultatif)" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} className="sm:col-span-2" />
                <SnTextarea id="ct-message" label="Message" value={v.message} onChange={set("message")} error={errors.message} className="sm:col-span-2" />
              </div>
              <SnButton type="submit" size="lg" className="mt-6">Envoyer le message</SnButton>
            </form>
          )}
        </div>
        <aside aria-label="Coordonnées" data-theme="dark" className="sn-grain relative overflow-hidden rounded-[30px] bg-sn-navy-deep p-6 text-white md:p-10 lg:col-span-5">
          <SiteImage slot="contact" sizes="(min-width: 1024px) 440px, 100vw" className="-mx-3 -mt-3 mb-8 aspect-[16/9] rounded-[24px] md:-mx-6 md:-mt-6" />
          <ul className="space-y-5">
            <li className="flex gap-4"><MapPin className="mt-1 size-5 shrink-0 text-sn-cyan" /> {c.address}</li>
            <li className="flex gap-4"><Phone className="mt-1 size-5 shrink-0 text-sn-cyan" /> <a href={telHref(c.phone)} className="hover:underline">{c.phone}</a></li>
            <li className="flex gap-4"><Mail className="mt-1 size-5 shrink-0 text-sn-cyan" /> <a href={`mailto:${c.email}`} className="hover:underline">{c.email}</a></li>
            <li className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-sn-cyan" />
              <span>{c.hours.map((h) => <span key={h.days} className="block">{h.days} : {h.time}</span>)}</span>
            </li>
          </ul>
          <SnButtonA href={whatsappUrl(sinnova)} variant="cyan" className="mt-8">Écrire sur WhatsApp</SnButtonA>
          <div className="mt-8 overflow-hidden rounded-[24px] ring-1 ring-white/10">
            <iframe
              title="Plan d'accès Sinnova, Casablanca"
              src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full grayscale-[0.3]"
            />
          </div>
        </aside>
      </section>
    </>
  );
}
