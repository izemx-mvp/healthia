import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { DentalEvent } from "@/data/events";
import { useBrand } from "@/lib/brand-context";
import { isEmail, isPhone } from "@/lib/validation";
import { whatsappUrl } from "@/lib/whatsapp";

import { FormDialog } from "./FormDialog";
import { SelectField, TextField } from "./FormField";
import { WhatsappIcon } from "./SocialIcons";

export function EventSignupDialog({ event }: { event: DentalEvent }) {
  const brand = useBrand();
  const [v, setV] = useState({ nom: "", cabinet: "", telephone: "", email: "", zone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!v.nom.trim()) e["nom"] = "Ce champ est obligatoire.";
    if (!isPhone(v.telephone)) e["telephone"] = "Numéro de téléphone invalide.";
    if (v.email && !isEmail(v.email)) e["email"] = "Adresse e-mail invalide.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <FormDialog
      trigger={<Button>S'inscrire</Button>}
      title="Inscription"
      description={event.title}
      submitLabel="Envoyer mon inscription"
      successTitle="Inscription envoyée"
      successText="Notre équipe vous recontacte pour confirmer votre place."
      onSubmit={validate}
      footer={
        <Button asChild variant="outline">
          <a
            href={whatsappUrl(brand, `Bonjour ${brand.name}, je m'inscris à « ${event.title} » (${event.city}, ${event.date}). ${v.nom}, ${v.cabinet}, ${v.telephone}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappIcon className="size-4" /> Confirmer aussi sur WhatsApp
          </a>
        </Button>
      }
    >
      <TextField label="Nom et prénom" required value={v.nom} onChange={set("nom")} error={errors["nom"]} autoComplete="name" />
      <TextField label="Cabinet / établissement" value={v.cabinet} onChange={set("cabinet")} autoComplete="organization" />
      <TextField label="Téléphone" required type="tel" value={v.telephone} onChange={set("telephone")} error={errors["telephone"]} autoComplete="tel" />
      <TextField label="E-mail" type="email" value={v.email} onChange={set("email")} error={errors["email"]} autoComplete="email" />
      <SelectField label={brand.deliveryZoneLabel} options={brand.deliveryZones} value={v.zone} onChange={set("zone")} />
    </FormDialog>
  );
}
