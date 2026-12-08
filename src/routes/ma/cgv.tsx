import { createFileRoute } from "@tanstack/react-router";

import { SnLegalPage } from "@/sites/sinnova/components/legal/SnLegalPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/cgv")({
  head: () => snHead({ title: "Conditions générales de vente", description: "Conditions générales de vente de Sinnova : commandes, prix en MAD, livraison, paiement, retours.", path: "/cgv" }),
  component: () => <SnLegalPage page="cgv" />,
});
