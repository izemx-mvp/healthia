import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { moroccoCities } from "@/config/brands/sinnova";
import { AuthError } from "@/lib/auth-service";
import { useAuth } from "@/lib/stores/auth";
import { hasErrors, isEmail, isPhone, required, type Errors } from "@/lib/validation";

import { SnButton } from "../common/SnButton";
import { SnInput, SnSelect } from "../common/SnField";
import { SnLink } from "../common/SnLink";
import { AuthShell } from "./AuthShell";

type Form = {
  nom: string;
  cabinet: string;
  specialite: string;
  ville: string;
  telephone: string;
  email: string;
  numeroOrdre: string;
  ice: string;
  password: string;
};

const specialties = ["Omnipratique", "Endodontie", "Prothèse", "Parodontologie", "Orthodontie", "Pédodontie", "Chirurgie orale", "Laboratoire de prothèse", "Autre"];

/** /ma/compte/inscription */
export function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState<Form>({ nom: "", cabinet: "", specialite: "", ville: "", telephone: "", email: "", numeroOrdre: "", ice: "", password: "" });
  const [errors, setErrors] = useState<Errors<Form>>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = required(v, ["nom", "cabinet", "specialite", "ville", "telephone", "email", "password"]);
    if (v.email && !isEmail(v.email)) errs.email = "Adresse e-mail invalide.";
    if (v.telephone && !isPhone(v.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    if (v.password && v.password.length < 8) errs.password = "8 caractères minimum.";
    if (v.ice && !/^\d{15}$/.test(v.ice.replace(/\s/g, ""))) errs.ice = "L'ICE comporte 15 chiffres.";
    setErrors(errs);
    if (hasErrors(errs)) {
      document.getElementById(`rg-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      await register({
        nom: v.nom.trim(),
        cabinet: v.cabinet.trim(),
        specialite: v.specialite,
        wilaya: v.ville,
        telephone: v.telephone.trim(),
        email: v.email.trim(),
        numeroOrdre: v.numeroOrdre.trim(),
        ...(v.ice ? { extra: { ice: v.ice.replace(/\s/g, "") } } : {}),
        password: v.password,
      });
      void navigate({ to: "/ma/compte" });
    } catch (err) {
      setFormError(err instanceof AuthError ? err.message : "Inscription impossible, réessayez.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Créer un compte pro" intro="Réservé aux chirurgiens-dentistes, cabinets, cliniques et laboratoires installés au Maroc.">
      <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
        {formError && (
          <p role="alert" className="rounded-[18px] bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">
            {formError}
          </p>
        )}
        <SnInput id="rg-nom" label="Nom et prénom" autoComplete="name" value={v.nom} onChange={set("nom")} error={errors.nom} />
        <SnInput id="rg-cabinet" label="Cabinet ou laboratoire" autoComplete="organization" value={v.cabinet} onChange={set("cabinet")} error={errors.cabinet} />
        <SnSelect id="rg-specialite" label="Spécialité" value={v.specialite} onChange={set("specialite")} error={errors.specialite}>
          <option value="">Choisir</option>
          {specialties.map((s) => <option key={s} value={s}>{s}</option>)}
        </SnSelect>
        <SnSelect id="rg-ville" label="Ville" value={v.ville} onChange={set("ville")} error={errors.ville}>
          <option value="">Choisir</option>
          {moroccoCities.map((c) => <option key={c} value={c}>{c}</option>)}
        </SnSelect>
        <SnInput id="rg-telephone" label="Téléphone" type="tel" autoComplete="tel" value={v.telephone} onChange={set("telephone")} error={errors.telephone} />
        <SnInput id="rg-email" label="E-mail" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
        <SnInput id="rg-numeroOrdre" label="N° d'inscription à l'Ordre (facultatif)" value={v.numeroOrdre} onChange={set("numeroOrdre")} />
        <SnInput id="rg-ice" label="ICE (facultatif)" inputMode="numeric" hint="15 chiffres, pour vos factures." value={v.ice} onChange={set("ice")} error={errors.ice} />
        <SnInput id="rg-password" label="Mot de passe" type="password" autoComplete="new-password" hint="8 caractères minimum." value={v.password} onChange={set("password")} error={errors.password} className="sm:col-span-2" />
        <SnButton type="submit" size="lg" disabled={busy} className="w-full justify-between sm:col-span-2">
          {busy ? "Création…" : "Créer mon compte"}
        </SnButton>
      </form>
      <p className="mt-6 text-sm text-sn-ink/70">
        Déjà inscrit ?{" "}
        <SnLink to="/ma/compte/connexion" className="font-semibold text-sn-navy underline underline-offset-4">
          Se connecter
        </SnLink>
      </p>
    </AuthShell>
  );
}
