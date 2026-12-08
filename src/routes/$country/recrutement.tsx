import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Briefcase, MapPin, Target, Users } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { JobApplyDialog } from "@/components/common/JobApplyDialog";
import { PageHero } from "@/components/common/PageHero";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { getJobs } from "@/data/jobs";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/recrutement")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Recrutement — rejoignez l'équipe",
      description: "Délégué(e) médical(e), commercial(e) terrain, magasinier : découvrez nos offres d'emploi et postulez en ligne.",
      path: "/recrutement",
    }),
  component: JobsPage,
});

const CULTURE = [
  { icon: Target, title: "Exigence", text: "Nous travaillons pour des praticiens : précision et fiabilité guident chaque geste." },
  { icon: BookOpen, title: "Formation", text: "Formation produits continue, aux côtés des fabricants et de nos spécialistes." },
  { icon: Users, title: "Esprit d'équipe", text: "Une équipe à taille humaine, où chacun compte et prend des initiatives." },
];

function JobsPage() {
  const brand = useBrand();
  const jobs = getJobs(brand.id);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Recrutement" }]}
        eyebrow="Carrières"
        title="Rejoignez l'équipe"
        description={`Vous voulez contribuer à la qualité des soins dentaires ${brand.countryPhrase} ? Découvrez nos postes ouverts.`}
      />
      <Container className="grid gap-10 py-14 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <BrandImage slot={`${brand.id}/recruitment`} className="scan-hover aspect-[4/3] rounded-[1.75rem] ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80" />
        <div>
          <SectionHeader number="01" eyebrow="Notre culture" title="Ce qui nous anime" />
          <ul className="mt-8 space-y-5">
            {CULTURE.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-secondary">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold text-primary">{title}</span>
                  <span className="text-sm text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <section className="bg-brand-tint py-14 sm:py-20" aria-labelledby="jobs">
        <Container>
          <SectionHeader number="02" eyebrow={`${jobs.length} postes ouverts`} title={<span id="jobs">Offres d'emploi</span>} />
          <RevealGroup className="mt-10 grid gap-5">
            {jobs.map((j) => (
              <RevealItem key={j.id}>
                <article className="grid gap-6 glass-card rounded-3xl p-6 sm:p-8 lg:grid-cols-[1fr_1fr_auto]">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{j.title}</h3>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Briefcase className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />{j.contract}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />{j.location}</span>
                    </p>
                    <p className="mt-4 text-sm">{j.summary}</p>
                  </div>
                  <div className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-1">
                    <div>
                      <h4 className="font-semibold text-primary">Missions</h4>
                      <ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground marker:text-brand-accent">
                        {j.missions.map((m) => <li key={m}>{m}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary">Profil</h4>
                      <ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground marker:text-brand-accent">
                        {j.profile.map((m) => <li key={m}>{m}</li>)}
                      </ul>
                    </div>
                  </div>
                  <div className="lg:self-start">
                    <JobApplyDialog job={j} />
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
    </>
  );
}
