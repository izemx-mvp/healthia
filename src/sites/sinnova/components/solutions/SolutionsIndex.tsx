import { useNavigate } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

import { disciplines, solutions, type Discipline } from "../../data/solutions";
import { PageHero } from "../common/PageHero";
import { StaggerGrid } from "../motion/StaggerGrid";
import { SolutionCard } from "./SolutionCard";

/** /ma/solutions: discipline chips and the six protocol cards. */
export function SolutionsIndex({ discipline }: { discipline?: Discipline }) {
  const navigate = useNavigate();
  const list = discipline ? solutions.filter((s) => s.discipline === discipline) : solutions;
  const chips: { id?: Discipline; label: string }[] = [{ label: "Toutes" }, ...disciplines];

  return (
    <>
      <PageHero
        eyebrow="Solutions cliniques"
        crumbs={[{ label: "Solutions" }]}
        lines={["Achetez par protocole,", <span key="b" className="text-sn-blue">pas par hasard.</span>]}
        intro="Six protocoles du quotidien, décrits étape par étape avec les produits recommandés, des alternatives et des conseils. Ajoutez tout le protocole au panier en un clic."
      />
      <section aria-label="Liste des solutions" className="mx-auto max-w-7xl px-6 pb-28">
        <div role="group" aria-label="Filtrer par discipline" className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-2">
          {chips.map((c) => {
            const active = c.id === discipline;
            return (
              <button
                key={c.label}
                type="button"
                aria-pressed={active}
                onClick={() => void navigate({ to: "/ma/solutions", search: c.id ? { discipline: c.id } : {}, replace: true, resetScroll: false })}
                className={cn(
                  "h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition-colors",
                  active ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light text-sn-ink hover:border-sn-navy/40",
                )}
              >
                {c.label}
                <span className={cn("sn-num ml-2 text-xs", active ? "text-sn-cyan" : "text-sn-ink/50")}>
                  {c.id ? solutions.filter((s) => s.discipline === c.id).length : solutions.length}
                </span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {list.length} solution{list.length > 1 ? "s" : ""}
        </p>
        <StaggerGrid key={discipline ?? "all"} className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <SolutionCard key={s.slug} solution={s} index={solutions.indexOf(s)} />
          ))}
        </StaggerGrid>
      </section>
    </>
  );
}
