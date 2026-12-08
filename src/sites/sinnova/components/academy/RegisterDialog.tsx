import * as Dialog from "@radix-ui/react-dialog";
import { Check, X } from "lucide-react";
import { useState } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { formatDate } from "@/lib/format";
import { useAuth } from "@/lib/stores/auth";
import { hasErrors, isEmail, isPhone, required, type Errors } from "@/lib/validation";

import type { Workshop } from "../../data/academy";
import { SnButton } from "../common/SnButton";
import { SnInput } from "../common/SnField";

type Form = { nom: string; telephone: string; email: string; cabinet: string };

/**
 * Workshop registration (mocked: the request is only confirmed on screen; the team
 * would receive it once the form is connected to a backend or e-mail service).
 */
export function RegisterDialog({ workshop, open, onOpenChange }: { workshop: Workshop | null; open: boolean; onOpenChange: (v: boolean) => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState<Form | null>(null);
  const [errors, setErrors] = useState<Errors<Form>>({});
  const [sent, setSent] = useState(false);
  const v: Form = form ?? { nom: user?.nom ?? "", telephone: user?.telephone ?? "", email: user?.email ?? "", cabinet: user?.cabinet ?? "" };
  const set = (k: keyof Form) => (e: { target: { value: string } }) => setForm({ ...v, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = required(v, ["nom", "telephone", "email"]);
    if (v.email && !isEmail(v.email)) errs.email = "Adresse e-mail invalide.";
    if (v.telephone && !isPhone(v.telephone)) errs.telephone = "Numéro de téléphone invalide.";
    setErrors(errs);
    if (!hasErrors(errs)) setSent(true);
  };

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) {
          setSent(false);
          setErrors({});
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-sn-navy-deep/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[91] max-h-[92dvh] w-[calc(100vw-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[32px] bg-sn-sand p-6 shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 md:p-8" data-lenis-prevent>
          <Dialog.Close className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-sn-sand-dark" aria-label="Fermer">
            <X className="size-4" />
          </Dialog.Close>
          {workshop && !sent && (
            <>
              <p className="sn-eyebrow text-sn-navy">{workshop.city} · {formatDate(workshop.date, sinnova.locale, { day: "numeric", month: "long", year: "numeric" })}</p>
              <Dialog.Title className="mt-3 pr-8 font-[family-name:var(--sn-font-display)] text-3xl font-black leading-tight">{workshop.title}</Dialog.Title>
              <Dialog.Description className="mt-2 text-sn-ink/70">Réservez votre place : notre équipe vous rappelle pour confirmer l'inscription et le tarif.</Dialog.Description>
              <form onSubmit={submit} noValidate className="mt-6 space-y-4">
                <SnInput id="ac-nom" label="Nom et prénom" autoComplete="name" value={v.nom} onChange={set("nom")} error={errors.nom} />
                <SnInput id="ac-cabinet" label="Cabinet (facultatif)" autoComplete="organization" value={v.cabinet} onChange={set("cabinet")} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <SnInput id="ac-telephone" label="Téléphone" type="tel" autoComplete="tel" value={v.telephone} onChange={set("telephone")} error={errors.telephone} />
                  <SnInput id="ac-email" label="E-mail" type="email" autoComplete="email" value={v.email} onChange={set("email")} error={errors.email} />
                </div>
                <SnButton type="submit" size="lg" className="w-full justify-between">Réserver ma place</SnButton>
              </form>
            </>
          )}
          {workshop && sent && (
            <div className="py-6 text-center" role="status">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-sn-navy text-sn-cyan">
                <Check className="size-8" />
              </span>
              <Dialog.Title className="mt-6 font-[family-name:var(--sn-font-display)] text-3xl font-black">Demande envoyée.</Dialog.Title>
              <Dialog.Description className="mt-3 text-sn-ink/70">
                Merci {v.nom.split(" ")[0]}. Nous vous appelons au {v.telephone} pour confirmer votre place à l'atelier du {formatDate(workshop.date, sinnova.locale, { day: "numeric", month: "long" })}.
              </Dialog.Description>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
