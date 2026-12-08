import { createFileRoute } from "@tanstack/react-router";

import { QuickOrderPage } from "@/sites/sinnova/components/quick-order/QuickOrderPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/commande-rapide")({
  head: () =>
    snHead({
      title: "Commande rapide par référence",
      description:
        "Commandez vos produits dentaires par référence : saisie avec autocomplétion, liste collée depuis Excel (référence;quantité) ou recommande de vos produits habituels.",
      path: "/commande-rapide",
    }),
  component: QuickOrderPage,
});
