import { Upload } from "lucide-react";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import type { JobOffer } from "@/data/jobs";
import { isEmail, isPhone } from "@/lib/validation";

import { FormDialog } from "./FormDialog";
import { TextAreaField, TextField } from "./FormField";

const MAX_MB = 5;

export function JobApplyDialog({ job }: { job: JobOffer }) {
  const fileId = useId();
  const [v, setV] = useState({ nom: "", telephone: "", email: "", message: "" });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!v.nom.trim()) e["nom"] = "Ce champ est obligatoire.";
    if (!isPhone(v.telephone)) e["telephone"] = "Numéro de téléphone invalide.";
    if (!isEmail(v.email)) e["email"] = "Adresse e-mail invalide.";
    if (!file) e["cv"] = "Joignez votre CV (PDF ou Word).";
    else if (file.size > MAX_MB * 1024 * 1024) e["cv"] = `Fichier trop volumineux (${MAX_MB} Mo maximum).`;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <FormDialog
      trigger={<Button>Postuler</Button>}
      title="Candidature"
      description={`${job.title} — ${job.location}`}
      submitLabel="Envoyer ma candidature"
      successTitle="Candidature reçue"
      successText="Merci ! Nous étudions votre profil et revenons vers vous rapidement."
      onSubmit={validate}
    >
      <TextField label="Nom et prénom" required value={v.nom} onChange={set("nom")} error={errors["nom"]} autoComplete="name" />
      <TextField label="Téléphone" required type="tel" value={v.telephone} onChange={set("telephone")} error={errors["telephone"]} autoComplete="tel" />
      <TextField label="E-mail" required type="email" value={v.email} onChange={set("email")} error={errors["email"]} autoComplete="email" />
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fileId} className="text-sm font-medium text-primary">
          CV<span className="text-destructive" aria-hidden> *</span>
        </label>
        <label
          htmlFor={fileId}
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-input bg-card px-4 py-4 text-sm transition-colors hover:border-brand-secondary has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
        >
          <Upload className="size-5 text-brand-secondary" strokeWidth={1.5} aria-hidden />
          <span className="flex-1 truncate text-muted-foreground">{file ? file.name : `PDF ou Word, ${MAX_MB} Mo maximum`}</span>
          <input
            id={fileId}
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            className="sr-only"
            aria-invalid={Boolean(errors["cv"])}
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>
        {errors["cv"] && <p className="text-xs font-medium text-destructive">{errors["cv"]}</p>}
      </div>
      <TextAreaField label="Message" value={v.message} onChange={set("message")} placeholder="Quelques mots sur votre parcours et vos motivations." />
    </FormDialog>
  );
}
