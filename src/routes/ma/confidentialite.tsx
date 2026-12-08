import { createFileRoute } from "@tanstack/react-router";

import { SnLegalPage } from "@/sites/sinnova/components/legal/SnLegalPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/confidentialite")({
  head: () => snHead({ title: "Politique de confidentialité", description: "Comment Sinnova collecte, utilise et protège vos données personnelles, et comment exercer vos droits.", path: "/confidentialite" }),
  component: () => <SnLegalPage page="confidentialite" />,
});
