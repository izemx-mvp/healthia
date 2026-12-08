import { createFileRoute } from "@tanstack/react-router";

import { OfferPage } from "@/sites/sinnova/components/offer/OfferPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/offre-de-lancement")({
  head: () =>
    snHead({
      title: "Offre de lancement : -30 % sur la gamme Choice™ 2",
      description: "Ciment pour facettes Choice 2, pâtes d'essai et coffret complet BISCO à -30 % pour le lancement de Sinnova au Maroc, dans la limite des stocks.",
      path: "/offre-de-lancement",
    }),
  component: OfferPage,
});
