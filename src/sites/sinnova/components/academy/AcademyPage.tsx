import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { useState } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

import { workshops, type AcademyCity, type Workshop } from "../../data/academy";
import { getSolution } from "../../data/solutions";
import { PageHero } from "../common/PageHero";
import { SiteImage } from "../common/SiteImage";
import { SnButton } from "../common/SnButton";
import { SnLink } from "../common/SnLink";
import { StaggerGrid } from "../motion/StaggerGrid";
import { RegisterDialog } from "./RegisterDialog";

/** /ma/academy — workshops in Casablanca and Rabat, registration modal. */
export function AcademyPage() {
  const [city, setCity] = useState<AcademyCity | "all">("all");
  const [selected, setSelected] = useState<Workshop | null>(null);
  const list = city === "all" ? workshops : workshops.filter((w) => w.city === city);

  return (
    <>
      <PageHero
        dark
        eyebrow="Sinnova Academy"
        crumbs={[{ label: "Academy" }]}
        lines={["Apprendre le geste,", <span key="b" className="text-sn-cyan">pas seulement le produit.</span>]}
        intro="Ateliers pratiques en petits groupes à Casablanca et à Rabat : théorie courte, beaucoup de pratique sur modèles, autour des protocoles du quotidien."
        image="academy/academy"
      />
      <section aria-label="Prochains ateliers" className="mx-auto max-w-7xl px-6 py-20">
        <div role="group" aria-label="Filtrer par ville" className="flex flex-wrap gap-2">
          {(["all", "Casablanca", "Rabat"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={city === c}
              onClick={() => setCity(c)}
              className={cn("h-11 rounded-full border px-5 text-sm font-semibold", city === c ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40")}
            >
              {c === "all" ? "Toutes les villes" : c}
            </button>
          ))}
        </div>
        <StaggerGrid key={city} className="mt-10 grid gap-4 lg:grid-cols-2">
          {list.map((w) => {
            const sol = w.solution ? getSolution(w.solution) : undefined;
            return (
              <article key={w.id} className="sn-card flex flex-col p-6 md:p-8">
                <SiteImage
                  slot={w.city === "Rabat" ? "academy/rabat" : "academy/casablanca"}
                  alt=""
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="-mx-3 -mt-3 mb-6 aspect-[16/7] rounded-[24px] md:-mx-5 md:-mt-5"
                />
                <div className="flex items-start gap-5">
                  <div className="grid size-20 shrink-0 place-items-center rounded-[22px] bg-sn-navy text-center text-white">
                    <span>
                      <span className="sn-num block text-3xl font-black leading-none">{formatDate(w.date, sinnova.locale, { day: "2-digit" })}</span>
                      <span className="block text-xs uppercase tracking-wider text-sn-cyan">{formatDate(w.date, sinnova.locale, { month: "short", year: "numeric" })}</span>
                    </span>
                  </div>
                  <div>
                    <h2 className="font-[family-name:var(--sn-font-display)] text-2xl font-black leading-tight md:text-3xl">{w.title}</h2>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-sn-ink/65">
                      <li className="flex items-center gap-1.5"><MapPin className="size-3.5" /> {w.city}</li>
                      <li className="flex items-center gap-1.5"><Clock className="size-3.5" /> {w.time}</li>
                      <li className="flex items-center gap-1.5"><Users className="size-3.5" /> {w.seats} places</li>
                    </ul>
                  </div>
                </div>
                <p className="mt-5 text-sn-ink/75">{w.summary}</p>
                <ul className="mt-5 space-y-2">
                  {w.programme.map((p) => (
                    <li key={p} className="flex gap-3 text-sm">
                      <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-sn-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
                  <p className="flex items-center gap-2 text-sm text-sn-ink/60">
                    <CalendarDays className="size-4" /> {w.format}
                  </p>
                  <SnButton onClick={() => setSelected(w)}>S'inscrire</SnButton>
                </div>
                {sol && (
                  <p className="mt-4 text-sm text-sn-ink/60">
                    Protocole travaillé :{" "}
                    <SnLink to={`/ma/solutions/${sol.slug}`} className="font-semibold text-sn-navy underline underline-offset-4">{sol.name}</SnLink>
                  </p>
                )}
              </article>
            );
          })}
        </StaggerGrid>
        <p className="mt-10 max-w-2xl text-sm text-sn-ink/60">
          Le programme détaillé, le nom des formateurs et le tarif vous sont communiqués à l'inscription. Ateliers en français.
        </p>
      </section>
      <RegisterDialog workshop={selected} open={selected !== null} onOpenChange={(o) => !o && setSelected(null)} />
    </>
  );
}
