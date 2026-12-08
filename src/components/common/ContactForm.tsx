import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { isEmail, isPhone } from "@/lib/validation";
import { whatsappUrl } from "@/lib/whatsapp";

import { SelectField, TextAreaField, TextField } from "./FormField";
import { WhatsappIcon } from "./SocialIcons";

const SUBJECTS = ["Conseil produit", "Commande et livraison", "Espace professionnel", "Événements et formations", "Autre demande"];

const EMPTY = { nom: "", cabinet: "", telephone: "", email: "", zone: "", sujet: "", message: "" };

/** Contact form (frontend only): shows a confirmation and offers to forward the message on WhatsApp. */
export function ContactForm() {
  const brand = useBrand();
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!v.nom.trim()) errs["nom"] = "Ce champ est obligatoire.";
    if (!isPhone(v.telephone)) errs["telephone"] = "Numéro de téléphone invalide.";
    if (!isEmail(v.email)) errs["email"] = "Adresse e-mail invalide.";
    if (!v.sujet) errs["sujet"] = "Choisissez un sujet.";
    if (v.message.trim().length < 10) errs["message"] = "Votre message est trop court.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="glass-card rounded-3xl p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-success" strokeWidth={1.5} aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-primary">Message envoyé</h2>
        <p className="mt-2 text-muted-foreground">Merci {v.nom}. Nous vous répondons dans les meilleurs délais.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a
              href={whatsappUrl(brand, `Bonjour ${brand.name}, ${v.sujet.toLowerCase()} — ${v.message} (${v.nom}, ${v.cabinet}, ${v.zone}, ${v.telephone})`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsappIcon className="size-4" /> Envoyer aussi sur WhatsApp
            </a>
          </Button>
          <Button variant="outline" onClick={() => { setV(EMPTY); setSent(false); }}>
            Nouveau message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 glass-card rounded-3xl p-6 sm:grid-cols-2 sm:p-8">
      <TextField label="Nom et prénom" required autoComplete="name" value={v.nom} onChange={set("nom")} error={errors["nom"]} />
      <TextField label="Cabinet / clinique" autoComplete="organization" value={v.cabinet} onChange={set("cabinet")} />
      <TextField label="Téléphone" required type="tel" autoComplete="tel" value={v.telephone} onChange={set("telephone")} error={errors["telephone"]} />
      <TextField label="E-mail" required type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors["email"]} />
      <SelectField label={brand.deliveryZoneLabel} options={brand.deliveryZones} value={v.zone} onChange={set("zone")} />
      <SelectField label="Sujet" required options={SUBJECTS} value={v.sujet} onChange={set("sujet")} error={errors["sujet"]} />
      <TextAreaField label="Message" required value={v.message} onChange={set("message")} error={errors["message"]} className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <Button type="submit" size="lg">
          <Send strokeWidth={1.5} /> Envoyer le message
        </Button>
      </div>
    </form>
  );
}
