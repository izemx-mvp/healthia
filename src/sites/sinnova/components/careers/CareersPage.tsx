import { Briefcase, MapPin, Plus } from "lucide-react";
import { useState } from "react";

import { jobs, type Job } from "../../data/jobs";
import { PageHero } from "../common/PageHero";
import { SnButton } from "../common/SnButton";
import { ApplyDialog } from "./ApplyDialog";

/** /ma/recrutement — expandable offers + application modal. */
export function CareersPage() {
  const [job, setJob] = useState<Job | null>(null);
  return (
    <>
      <PageHero
        eyebrow="Recrutement"
        crumbs={[{ label: "Recrutement" }]}
        lines={["Construisons", <span key="b" className="text-sn-blue">Sinnova ensemble.</span>]}
        intro="Une équipe au contact des praticiens, avec l'appui d'un groupe qui connaît le métier. Voici nos offres ouvertes."
        image="recruitment"
      />
      <section aria-label="Offres d'emploi" className="mx-auto max-w-5xl px-6 pb-28">
        <ul className="space-y-3">
          {jobs.map((j) => (
            <li key={j.id}>
              <details className="sn-card group p-0 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 rounded-[30px] p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan">
                  <span className="min-w-0 flex-1">
                    <span className="block font-[family-name:var(--sn-font-display)] text-2xl font-black md:text-3xl">{j.title}</span>
                    <span className="mt-1 flex flex-wrap gap-x-4 text-sm text-sn-ink/65">
                      <span className="flex items-center gap-1.5"><MapPin className="size-3.5" /> {j.city}</span>
                      <span className="flex items-center gap-1.5"><Briefcase className="size-3.5" /> {j.contract}</span>
                    </span>
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-sn-sand-dark text-sn-navy transition-transform duration-300 group-open:rotate-45 group-open:bg-sn-navy group-open:text-white">
                    <Plus className="size-5" />
                  </span>
                </summary>
                <div className="grid gap-8 px-6 pb-6 md:grid-cols-2">
                  <p className="text-sn-ink/75 md:col-span-2">{j.summary}</p>
                  <div>
                    <h3 className="font-semibold">Vos missions</h3>
                    <ul className="mt-3 space-y-2 text-sn-ink/75">
                      {j.missions.map((m) => <li key={m} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-sn-cyan" />{m}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold">Votre profil</h3>
                    <ul className="mt-3 space-y-2 text-sn-ink/75">
                      {j.profile.map((m) => <li key={m} className="flex gap-3"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-sn-cyan" />{m}</li>)}
                    </ul>
                  </div>
                  <SnButton onClick={() => setJob(j)} className="w-fit">Postuler</SnButton>
                </div>
              </details>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sn-ink/65">
          Aucune offre ne correspond à votre profil ? Envoyez-nous une candidature spontanée.
        </p>
        <SnButton variant="outline" className="mt-4" onClick={() => setJob({ id: "spontanee", title: "Candidature spontanée", city: "Maroc", contract: "", summary: "", missions: [], profile: [] })}>
          Candidature spontanée
        </SnButton>
      </section>
      <ApplyDialog job={job} onClose={() => setJob(null)} />
    </>
  );
}
