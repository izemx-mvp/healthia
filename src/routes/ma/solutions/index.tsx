import { createFileRoute } from "@tanstack/react-router";

import { disciplines, type Discipline } from "@/sites/sinnova/data/solutions";
import { SolutionsIndex } from "@/sites/sinnova/components/solutions/SolutionsIndex";
import { snHead } from "@/sites/sinnova/lib/seo";

const isDiscipline = (v: unknown): v is Discipline => disciplines.some((d) => d.id === v);

export const Route = createFileRoute("/ma/solutions/")({
  validateSearch: (search: Record<string, unknown>): { discipline?: Discipline } =>
    isDiscipline(search["discipline"]) ? { discipline: search["discipline"] } : {},
  head: () =>
    snHead({
      title: "Solutions cliniques — achetez par protocole",
      description:
        "Restauration antérieure et postérieure, facettes, scellement zircone, coiffage pulpaire, réparation intraorale : les protocoles complets avec les produits BISCO, Tokuyama et Komet, prix en MAD.",
      path: "/solutions",
    }),
  component: function SolutionsPage() {
    const { discipline } = Route.useSearch();
    return <SolutionsIndex {...(discipline ? { discipline } : {})} />;
  },
});
