import { createFileRoute } from "@tanstack/react-router";

import { SnLegalPage } from "@/sites/sinnova/components/legal/SnLegalPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/mentions-legales")({
  head: () => snHead({ title: "Mentions légales", description: "Mentions légales du site Sinnova : éditeur, hébergement, propriété intellectuelle.", path: "/mentions-legales" }),
  component: () => <SnLegalPage page="mentions-legales" />,
});
