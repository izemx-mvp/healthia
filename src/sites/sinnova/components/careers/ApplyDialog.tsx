import * as Dialog from "@radix-ui/react-dialog";
import { Check, X } from "lucide-react";
import { useState } from "react";

import { hasErrors, isEmail, isPhone, required, type Errors } from "@/lib/validation";

import type { Job } from "../../data/jobs";
import { SnButton } from "../common/SnButton";
import { SnInput, SnTextarea } from "../common/SnField";

type Form = { nom: string; telephone: string; email: string; lien: string; message: string };
const empty: Form = { nom: "", telephone: "", email: "", lien: "", message: "" };

/** Application modal (mocked: nothing is uploaded or sent; confirmation on screen). */
export function ApplyDialog({ job, onClose }: { job: Job | null; onClose: () => void }) {
  const [v, setV] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors<Form>>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = required(v, ["nom", "telephone", "email", "message"]);
    if (v.email && !isEmail(v.email)) errs.email = "Adresse e-mail invalide.";
    if (v.telephone && !isPhone(v.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    setErrors(errs);
    if (!hasErrors(errs)) setSent(true);
  };

  return (
    <Dialog.Root
      open={job !== null}
      onOpenChange={(o) => {
        if (o) return;
        onClose();
        setSent(false);
        setV(empty);
        setErrors({});
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-sn-navy-deep/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[32px] bg-sn-sand p-6 shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 md:p-8" data-lenis-prevent>
          <Dialog.Close className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-sn-sand-dark" aria-label="Fermer">
            <X className="size-4" />
          </Dialog.Close>
          {sent ? (
            <div role="status" className="py-8 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-sn-navy text-sn-cyan"><Check className="size-8" /></span>
              <Dialog.Title className="mt-6 font-[family-name:var(--sn-font-display)] text-3xl font-black">Candidature reçue.</Dialog.Title>
              <Dialog.Description className="mt-3 text-sn-ink/70">Merci {v.nom.split(" ")[0]}. Si votre profil correspond, nous vous contactons rapidement.</Dialog.Description>
            </div>
          ) : (
            <>
              <p className="sn-eyebrow text-sn-navy">Postuler</p>
              <Dialog.Title className="mt-3 pr-8 font-[family-name:var(--sn-font-display)] text-3xl font-black">{job?.title}</Dialog.Title>
              <Dialog.Description className="mt-2 text-sn-ink/70">{job?.city}{job?.contract ? ` · ${job.contract}` : ""}</Dialog.Description>
              <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                <SnInput id="ap-nom" label="Nom et prénom" autoComplete="name" value={v.nom} onChange={set("nom")} error={errors.nom} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <SnInput id="ap-telephone" label="Téléphone" type="tel" autoComplete="tel" value={v.telephone} onChange={set("telephone")} error={errors.telephone} />
                  <SnInput id="ap-email" label="E-mail" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
                </div>
                <SnInput id="ap-lien" label="Lien vers votre CV ou LinkedIn (facultatif)" type="url" value={v.lien} onChange={set("lien")} />
                <SnTextarea id="ap-message" label="Votre motivation" value={v.message} onChange={set("message")} error={errors.message} />
                <SnButton type="submit" size="lg" className="w-full justify-between">Envoyer ma candidature</SnButton>
              </form>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
