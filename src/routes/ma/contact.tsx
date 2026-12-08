import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/sites/sinnova/components/contact/ContactPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/contact")({
  head: () =>
    snHead({
      title: "Contact",
      description: "Contactez Sinnova à Casablanca : téléphone, WhatsApp, e-mail et formulaire. Commandes, devis et conseils produits.",
      path: "/contact",
    }),
  component: ContactPage,
});
