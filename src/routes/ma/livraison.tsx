import { createFileRoute } from "@tanstack/react-router";

import { DeliveryPage } from "@/sites/sinnova/components/help/DeliveryPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/livraison")({
  head: () =>
    snHead({
      title: "Livraison et paiement — partout au Maroc en 24–72h",
      description: "Délais par ville, livraison au cabinet ou retrait à Casablanca, paiement à la livraison ou par virement, facture avec ICE.",
      path: "/livraison",
    }),
  component: DeliveryPage,
});
