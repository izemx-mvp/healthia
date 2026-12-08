import { createFileRoute } from "@tanstack/react-router";

import { CheckoutPage } from "@/sites/sinnova/components/checkout/CheckoutPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/commande")({
  head: () => snHead({ title: "Commande", description: "Finalisez votre commande Sinnova : livraison 24–72h partout au Maroc.", path: "/commande", noindex: true }),
  component: CheckoutPage,
});
