import { journal } from "../../data/journal";
import { SectionHeading } from "../common/SectionHeading";
import { SnButtonLink } from "../common/SnButton";
import { ArticleCard } from "../journal/ArticleCard";
import { StaggerGrid } from "../motion/StaggerGrid";

/** Home — the three latest clinical guides from the Journal. */
export function JournalTeaser() {
  const latest = [...journal].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section aria-label="Le Journal" className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Le Journal"
          lines={["Guides cliniques,", <span key="b" className="text-sn-blue">écrits pour le fauteuil.</span>]}
          intro="Des repères concrets pour choisir et utiliser vos matériaux, par l'équipe technique Sinnova."
        />
        <SnButtonLink to="/ma/journal" variant="outline">
          Tout le Journal
        </SnButtonLink>
      </div>
      <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-3">
        {latest.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </StaggerGrid>
    </section>
  );
}
