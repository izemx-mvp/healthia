import { createFileRoute } from "@tanstack/react-router";

import { AuthShell } from "@/components/account/AuthShell";
import { RegisterForm } from "@/components/account/RegisterForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/compte/inscription")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Créer un compte professionnel",
      description: "Inscription réservée aux chirurgiens-dentistes, cliniques, laboratoires et étudiants : prix professionnels et commande rapide.",
      path: "/compte/inscription",
    }),
  component: () => (
    <AuthShell
      crumb="Inscription"
      title="Créer mon compte pro"
      intro="Quelques informations sur votre exercice pour activer vos prix professionnels."
    >
      <RegisterForm />
    </AuthShell>
  ),
});
