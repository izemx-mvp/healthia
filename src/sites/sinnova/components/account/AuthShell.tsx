import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { sinnova } from "@/config/brands/sinnova";

import { RibbonSvg } from "../three/RibbonSvg";

const benefits = [
  "Vos commandes et factures au même endroit",
  "Recommande de vos habituels en un clic",
  `Livraison en ${sinnova.deliveryDelay} partout au Maroc`,
  "Invitations aux ateliers Sinnova Academy",
];

/** Split layout of the login and sign-up pages: navy benefits panel + form. */
export function AuthShell({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-3 pb-20 pt-24 md:px-6 md:pt-28 lg:grid-cols-2">
      <div data-theme="dark" className="sn-grain relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[32px] bg-sn-navy-deep p-8 text-white md:p-12 lg:min-h-[44rem]">
        <RibbonSvg className="absolute -right-20 -top-10 w-[30rem] opacity-50" />
        <p className="sn-eyebrow relative text-sn-mist">Espace professionnel</p>
        <p className="relative mt-4 font-[family-name:var(--sn-font-display)] text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
          Un compte, <span className="text-sn-cyan">tout votre cabinet.</span>
        </p>
        <ul className="relative mt-8 space-y-3">
          {benefits.map((b) => (
            <li key={b} className="flex items-center gap-3 text-white/85">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sn-cyan text-sn-navy-deep">
                <Check className="size-3.5" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div className="sn-card flex flex-col justify-center p-6 md:p-12">
        <h1 className="font-[family-name:var(--sn-font-display)] text-4xl font-black tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 text-sn-ink/70">{intro}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-8 rounded-[18px] bg-sn-sand-dark/60 px-4 py-3 text-xs text-sn-ink/65">
          Démonstration : le compte est enregistré dans ce navigateur uniquement, en attendant la connexion au serveur Sinnova.
        </p>
      </div>
    </section>
  );
}
