import { createFileRoute } from "@tanstack/react-router";

import { LoginForm } from "@/sites/sinnova/components/account/LoginForm";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/compte/connexion")({
  head: () => snHead({ title: "Connexion", description: "Connectez-vous à votre espace professionnel Sinnova.", path: "/compte/connexion", noindex: true }),
  component: LoginForm,
});
