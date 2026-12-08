import { createFileRoute } from "@tanstack/react-router";

import { AccountDashboard } from "@/sites/sinnova/components/account/AccountDashboard";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/compte/")({
  head: () => snHead({ title: "Mon compte", description: "Votre espace professionnel Sinnova : commandes, favoris, habituels.", path: "/compte", noindex: true }),
  component: AccountDashboard,
});
