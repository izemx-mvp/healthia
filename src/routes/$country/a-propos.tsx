import { createFileRoute } from "@tanstack/react-router";
import { Award, Plane, Truck, Warehouse } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { BrandValueIcon } from "@/components/common/BrandValueIcon";
import { Container } from "@/components/common/Container";
import { CountUp } from "@/components/common/CountUp";
import { PageHero } from "@/components/common/PageHero";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Timeline } from "@/components/common/Timeline";
import { FinalCta } from "@/components/home/FinalCta";
import { GroupBanner } from "@/components/home/GroupBanner";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/a-propos")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "À propos — importateur de produits dentaires",
      description:
        "Notre histoire, notre mission et nos engagements : authenticité, disponibilité et accompagnement des praticiens.",
      path: "/a-propos",
    }),
  component: AboutPage,
});

function AboutPage() {
  const brand = useBrand();
  const { about, coverage } = brand;
  const process = [
    {
      icon: Award,
      title: "Sélection",
      text: "Des fabricants reconnus pour la constance de leurs résultats cliniques.",
    },
    {
      icon: Plane,
      title: "Importation",
      text: "Achat direct, documents de conformité, contrôle à réception.",
    },
    {
      icon: Warehouse,
      title: "Stockage",
      text: "Conservation dans le respect des conditions du fabricant, suivi des lots et des dates.",
    },
    {
      icon: Truck,
      title: "Livraison",
      text: `Expédition ${coverage.phrase} en ${brand.deliveryDelay}.`,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "À propos" }]}
        eyebrow={brand.legalName}
        title={about.title}
        description={about.description}
      />

      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeader number="01" eyebrow={about.storyEyebrow} title={about.storyTitle} />
          <div className="mt-6 space-y-4 text-muted-foreground">
            {about.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <BrandImage
            slot={`${brand.id}/about-warehouse`}
            className="scan-hover aspect-[3/4] rounded-[1.75rem] bg-studio ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80"
          />
          <div className="mt-10 space-y-4">
            <BrandImage
              slot={`${brand.id}/about-quality`}
              className="scan-hover aspect-square rounded-[1.75rem] bg-studio ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80"
            />
            <BrandImage
              slot={`${brand.id}/about-delivery`}
              className="scan-hover aspect-square rounded-[1.75rem] bg-card ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80"
            />
          </div>
        </div>
      </Container>

      {/* Group membership (sister brands only). */}
      <GroupBanner />

      <section className="bg-brand-tint py-16 sm:py-20" aria-labelledby="values">
        <Container>
          <SectionHeader
            number="02"
            eyebrow="Mission et valeurs"
            title={<span id="values">Trois engagements</span>}
            {...(about.mission ? { description: about.mission } : {})}
          />
          <RevealGroup className="mt-10 grid gap-4 md:grid-cols-3">
            {about.values.map(({ icon, title, text }) => (
              <RevealItem key={title} className="glass-card rounded-3xl p-6">
                <BrandValueIcon icon={icon} className="size-7 text-brand-secondary" />
                <h3 className="mt-5 text-xl font-bold text-primary">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <Container className="py-16 sm:py-20">
        <SectionHeader
          number="03"
          eyebrow="Importation et traçabilité"
          title="Un processus en quatre étapes"
        />
        <div className="mt-12">
          <Timeline steps={process} />
        </div>
      </Container>

      <section className="bg-primary py-16 text-white" aria-label="Chiffres clés">
        <Container>
          <dl className="grid gap-8 text-center sm:grid-cols-3">
            {[
              { to: 500, prefix: "+", label: "références en stock" },
              { to: coverage.count, prefix: "", label: `${coverage.unit} livrées` },
              { to: 100, prefix: "", suffix: " %", label: "produits authentiques et traçables" },
            ].map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-5xl font-extrabold">
                  <CountUp to={f.to} prefix={f.prefix} suffix={f.suffix ?? ""} />
                </dd>
                <dd className="mt-2 text-sm text-white/75">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
