import { createFileRoute } from "@tanstack/react-router";

import { CareersPage } from "@/sites/sinnova/components/careers/CareersPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/recrutement")({
  head: () =>
    snHead({
      title: "Recrutement",
      description: "Les offres d'emploi de Sinnova au Maroc : délégué scientifique, commercial terrain, préparateur de commandes.",
      path: "/recrutement",
    }),
  component: CareersPage,
});
