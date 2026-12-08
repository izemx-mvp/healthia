import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/sites/sinnova/components/about/AboutPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/a-propos")({
  head: () =>
    snHead({
      title: "À propos de Sinnova",
      description: "Sinnova importe et distribue au Maroc BISCO, Tokuyama Dental et Komet : notre histoire, notre chaîne d'approvisionnement et nos engagements.",
      path: "/a-propos",
    }),
  component: AboutPage,
});
