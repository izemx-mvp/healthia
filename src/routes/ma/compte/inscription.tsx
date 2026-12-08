import { createFileRoute } from "@tanstack/react-router";

import { RegisterForm } from "@/sites/sinnova/components/account/RegisterForm";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/compte/inscription")({
  head: () =>
    snHead({
      title: "Créer un compte professionnel",
      description: "Créez votre compte pro Sinnova : commandes, factures avec ICE, habituels et invitations Academy.",
      path: "/compte/inscription",
    }),
  component: RegisterForm,
});
