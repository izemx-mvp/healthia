import { useState } from "react";

import { cn } from "@/lib/utils";

import { journal, journalCategories, type JournalCategory } from "../../data/journal";
import { PageHero } from "../common/PageHero";
import { SnButtonLink } from "../common/SnButton";
import { StaggerGrid } from "../motion/StaggerGrid";
import { ArticleCard } from "./ArticleCard";

/** /ma/journal — featured article, category pills and the article grid. */
export function JournalIndex() {
  const [category, setCategory] = useState<JournalCategory | "Tous">("Tous");
  const sorted = [...journal].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  const list = category === "Tous" ? rest : sorted.filter((a) => a.category === category);

  return (
    <>
      <PageHero
        eyebrow="Le Journal"
        crumbs={[{ label: "Journal" }]}
        lines={["Guides cliniques,", <span key="b" className="text-sn-blue">protocoles et conseils.</span>]}
        intro="Des articles courts et concrets pour bien choisir et bien utiliser vos matériaux : adhésion, esthétique, prothèse, protection pulpaire et instruments."
      />

      {featured && category === "Tous" && (
        <section aria-label="À la une" className="mx-auto max-w-7xl px-6">
          <ArticleCard article={featured} large />
        </section>
      )}

      <section aria-label="Tous les articles" className="mx-auto max-w-7xl px-6 pb-24 pt-14">
        <div role="group" aria-label="Filtrer par thème" className="flex flex-wrap gap-2">
          {(["Tous", ...journalCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                "inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan",
                category === c ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        {list.length > 0 ? (
          <StaggerGrid key={category} className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </StaggerGrid>
        ) : (
          <p className="mt-10 text-sn-ink/70">Aucun article dans ce thème pour le moment.</p>
        )}

        <div className="sn-card mt-16 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-[family-name:var(--sn-font-display)] text-2xl font-extrabold text-sn-ink">Une question sur un protocole ?</p>
            <p className="mt-2 text-sn-ink/70">Nos conseillers vous répondent, et la Sinnova Academy vous fait pratiquer.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SnButtonLink to="/ma/academy" variant="outline">Voir l'Academy</SnButtonLink>
            <SnButtonLink to="/ma/contact">Poser une question</SnButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
