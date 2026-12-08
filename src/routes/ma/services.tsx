import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/sites/sinnova/components/help/ServicesPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/services")({
  head: () =>
    snHead({
      title: "Services aux professionnels — devis, conseil, formation",
      description: "Achat par protocole, commande rapide, conseil technique, Sinnova Academy et demande de devis pour cabinets, cliniques et laboratoires.",
      path: "/services",
    }),
  component: ServicesPage,
});
