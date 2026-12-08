import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/sites/sinnova/components/help/FaqPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/faq")({
  head: () =>
    snHead({
      title: "Questions fréquentes — commande, livraison, paiement",
      description: "Toutes les réponses sur la commande, le compte pro, la livraison partout au Maroc, le paiement, la facturation avec ICE et les produits.",
      path: "/faq",
    }),
  component: FaqPage,
});
