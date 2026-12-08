import { SelectField, TextField } from "@/components/common/FormField";
import { useBrand } from "@/lib/brand-context";

import type { CheckoutData, CheckoutErrors } from "./checkout-types";

interface Props {
  data: CheckoutData;
  errors: CheckoutErrors;
  onChange: (patch: Partial<CheckoutData>) => void;
}

export function ContactStep({ data, errors, onChange }: Props) {
  const brand = useBrand();
  return (
    <fieldset className="grid gap-5 sm:grid-cols-2">
      <legend className="sr-only">Coordonnées</legend>
      <TextField
        label="Cabinet / clinique"
        required
        autoComplete="organization"
        value={data.cabinet}
        error={errors["cabinet"]}
        onChange={(e) => onChange({ cabinet: e.target.value })}
        className="sm:col-span-2"
      />
      <TextField label="Nom et prénom" required autoComplete="name" value={data.nom} error={errors["nom"]} onChange={(e) => onChange({ nom: e.target.value })} />
      <TextField
        label="Téléphone"
        required
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        placeholder="05 XX XX XX XX"
        value={data.telephone}
        error={errors["telephone"]}
        onChange={(e) => onChange({ telephone: e.target.value })}
      />
      <TextField
        label="E-mail"
        type="email"
        autoComplete="email"
        value={data.email}
        error={errors["email"]}
        onChange={(e) => onChange({ email: e.target.value })}
        hint="Pour recevoir le récapitulatif de commande."
      />
      <SelectField
        label={brand.deliveryZoneLabel}
        required
        options={brand.deliveryZones}
        value={data.zone}
        error={errors["zone"]}
        onChange={(e) => onChange({ zone: e.target.value })}
      />
      {brand.checkoutExtraFields.map((f) => (
        <TextField
          key={f.name}
          label={f.label}
          required={f.required}
          {...(f.placeholder ? { placeholder: f.placeholder } : {})}
          value={data.extra[f.name] ?? ""}
          error={errors[`extra.${f.name}`]}
          onChange={(e) => onChange({ extra: { ...data.extra, [f.name]: e.target.value } })}
        />
      ))}
      <TextField
        label="Adresse"
        required
        autoComplete="street-address"
        value={data.adresse}
        error={errors["adresse"]}
        onChange={(e) => onChange({ adresse: e.target.value })}
        className="sm:col-span-2"
      />
    </fieldset>
  );
}
