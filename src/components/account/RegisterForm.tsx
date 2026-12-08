import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { SelectField, TextField } from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { AuthError, type RegisterInput } from "@/lib/auth-service";
import { useBrand } from "@/lib/brand-context";
import { CountryLink, useCountryNavigate } from "@/lib/links";
import { useAuth } from "@/lib/stores/auth";
import { isEmail, isPhone } from "@/lib/validation";

const SPECIALTIES = [
  "Chirurgien-dentiste omnipraticien",
  "Orthodontiste",
  "Parodontiste",
  "Endodontiste",
  "Prothésiste dentaire (laboratoire)",
  "Clinique dentaire",
  "Étudiant(e) en médecine dentaire",
];

const EMPTY: RegisterInput = {
  nom: "",
  cabinet: "",
  specialite: "",
  wilaya: "",
  telephone: "",
  email: "",
  numeroOrdre: "",
  password: "",
  extra: {},
};

export function RegisterForm() {
  const brand = useBrand();
  const { register } = useAuth();
  const navigate = useCountryNavigate();
  const [v, setV] = useState<RegisterInput>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterInput, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const set = (k: Exclude<keyof RegisterInput, "extra">) => (e: { target: { value: string } }) =>
    setV((s) => ({ ...s, [k]: e.target.value }));
  const extraFields = brand.checkoutExtraFields.filter((f) => f.onSignup);
  const [extraErrors, setExtraErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Partial<Record<keyof RegisterInput, string>> = {};
    (
      ["nom", "cabinet", "specialite", "wilaya", "telephone", "email", "numeroOrdre"] as const
    ).forEach((k) => {
      if (!v[k].trim()) e[k] = "Ce champ est obligatoire.";
    });
    if (v.email && !isEmail(v.email)) e.email = "Adresse e-mail invalide.";
    if (v.telephone && !isPhone(v.telephone)) e.telephone = "Numéro de téléphone invalide.";
    if (v.password.length < 8) e.password = "8 caractères minimum.";
    const ee: Record<string, string> = {};
    for (const f of extraFields) {
      const value = (v.extra?.[f.name] ?? "").trim();
      if (f.required && !value) ee[f.name] = "Ce champ est obligatoire.";
      // The Moroccan ICE has exactly 15 digits.
      if (f.name === "ice" && value && !/^\d{15}$/.test(value.replace(/\s/g, "")))
        ee[f.name] = "L'ICE comporte 15 chiffres.";
    }
    setErrors(e);
    setExtraErrors(ee);
    return Object.keys(e).length === 0 && Object.keys(ee).length === 0;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!validate()) return;
    setPending(true);
    try {
      await register(v);
      toast.success("Compte créé", {
        description: "Les prix professionnels sont maintenant visibles.",
      });
      void navigate("/compte");
    } catch (err) {
      setFormError(
        err instanceof AuthError ? err.message : "Inscription impossible pour le moment.",
      );
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <TextField
        label="Nom et prénom"
        required
        autoComplete="name"
        value={v.nom}
        onChange={set("nom")}
        error={errors.nom}
      />
      <TextField
        label="Cabinet / clinique / laboratoire"
        required
        autoComplete="organization"
        value={v.cabinet}
        onChange={set("cabinet")}
        error={errors.cabinet}
      />
      <SelectField
        label="Spécialité"
        required
        options={SPECIALTIES}
        value={v.specialite}
        onChange={set("specialite")}
        error={errors.specialite}
      />
      <SelectField
        label={brand.deliveryZoneLabel}
        required
        options={brand.deliveryZones}
        value={v.wilaya}
        onChange={set("wilaya")}
        error={errors.wilaya}
      />
      <TextField
        label="Téléphone"
        required
        type="tel"
        autoComplete="tel"
        value={v.telephone}
        onChange={set("telephone")}
        error={errors.telephone}
      />
      <TextField
        label="E-mail"
        required
        type="email"
        autoComplete="email"
        value={v.email}
        onChange={set("email")}
        error={errors.email}
      />
      <TextField
        label="Numéro d'ordre"
        required
        value={v.numeroOrdre}
        onChange={set("numeroOrdre")}
        error={errors.numeroOrdre}
        hint="Numéro d'inscription à l'ordre ou carte d'étudiant."
      />
      {extraFields.map((f) => (
        <TextField
          key={f.name}
          label={f.label}
          required={f.required}
          inputMode={f.name === "ice" ? "numeric" : undefined}
          {...(f.placeholder ? { placeholder: f.placeholder } : {})}
          value={v.extra?.[f.name] ?? ""}
          onChange={(e) => setV((s) => ({ ...s, extra: { ...s.extra, [f.name]: e.target.value } }))}
          error={extraErrors[f.name]}
        />
      ))}
      <TextField
        label="Mot de passe"
        required
        type="password"
        autoComplete="new-password"
        value={v.password}
        onChange={set("password")}
        error={errors.password}
        hint="8 caractères minimum."
      />
      {formError && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive sm:col-span-2"
        >
          {formError}
        </p>
      )}
      <div className="sm:col-span-2">
        <Button type="submit" size="lg" className="w-full" disabled={pending}>
          {pending ? "Création du compte…" : "Créer mon compte pro"}
        </Button>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Déjà inscrit ?{" "}
          <CountryLink
            to="/compte/connexion"
            className="font-semibold text-brand-secondary link-underline"
          >
            Se connecter
          </CountryLink>
        </p>
      </div>
    </form>
  );
}
