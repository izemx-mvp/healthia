import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { RibbonArt } from "@/components/common/RibbonArt";

const PERKS = [
  "Prix professionnels sur tout le catalogue",
  "Historique et nouvelle commande en un clic",
  "Coordonnées pré-remplies à la commande",
  "Fiches techniques regroupées",
];

/** Split layout for login and sign-up. */
export function AuthShell({ title, intro, crumb, children }: { title: string; intro: string; crumb: string; children: ReactNode }) {
  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Espace pro", to: "/compte" }, { label: crumb }]} />
      <div className="mt-6 grid overflow-hidden rounded-[2rem] border bg-card shadow-brand lg:grid-cols-[1fr_1.1fr]">
        <div className="relative hidden overflow-hidden bg-primary p-10 text-white lg:block">
          <RibbonArt className="absolute -bottom-10 -left-20 h-80 w-[700px] opacity-40" />
          <div className="relative">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-accent">Espace professionnel</p>
            <p className="mt-4 font-display text-3xl font-bold leading-tight">Réservé aux praticiens, cliniques, laboratoires et étudiants.</p>
            <ul className="mt-8 space-y-3 text-sm text-white/85">
              {PERKS.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <CheckCircle2 className="size-4 text-brand-accent" strokeWidth={1.5} aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl font-extrabold text-primary">{title}</h1>
          <p className="mt-2 text-muted-foreground">{intro}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </Container>
  );
}
