import { createFileRoute } from "@tanstack/react-router";

import { AuthShell } from "@/components/account/AuthShell";
import { LoginForm } from "@/components/account/LoginForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/compte/connexion")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Connexion à l'espace pro",
      description: "Connectez-vous pour voir vos prix professionnels, vos commandes et vos favoris.",
      path: "/compte/connexion",
    }),
  component: () => (
    <AuthShell crumb="Connexion" title="Connexion" intro="Accédez à vos prix professionnels et à l'historique de vos commandes.">
      <LoginForm />
    </AuthShell>
  ),
});
