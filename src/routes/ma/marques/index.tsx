import { createFileRoute } from "@tanstack/react-router";

import { BrandsIndex } from "@/sites/sinnova/components/brands/BrandsIndex";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/marques/")({
  head: () =>
    snHead({
      title: "Nos marques — BISCO, Tokuyama Dental, Komet",
      description: "Sinnova importe en direct BISCO (États-Unis), Tokuyama Dental (Japon) et Komet (Allemagne) et les distribue partout au Maroc.",
      path: "/marques",
    }),
  component: BrandsIndex,
});
