import { createFileRoute } from "@tanstack/react-router";

import { AcademyPage } from "@/sites/sinnova/components/academy/AcademyPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/academy")({
  head: () =>
    snHead({
      title: "Sinnova Academy — ateliers pratiques à Casablanca et Rabat",
      description: "Ateliers pratiques en petits groupes : collage de facettes, stratification antérieure, protection pulpaire, scellement de la zircone.",
      path: "/academy",
    }),
  component: AcademyPage,
});
