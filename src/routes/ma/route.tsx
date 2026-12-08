import { createFileRoute } from "@tanstack/react-router";

import { sinnova } from "@/config/brands/sinnova";

import { SinnovaLayout } from "@/sites/sinnova/components/layout/SinnovaLayout";
import { SnNotFound } from "@/sites/sinnova/components/common/SnNotFound";

/**
 * Sinnova (/ma): standalone site. Static "ma" routes take priority over Healthia's $country.
 * All UI lives in src/sites/sinnova; only stores, catalogue helpers, formatPrice, shadcn
 * primitives and the Sinnova brand config are shared with Healthia.
 */
export const Route = createFileRoute("/ma")({
  head: () => ({
    // Defaults (also used by the 404); every page overrides title and description via snHead().
    meta: [
      { title: "Sinnova | Produits dentaires au Maroc" },
      { name: "description", content: "Sinnova importe et distribue au Maroc BISCO, Tokuyama Dental et Komet." },
      { name: "author", content: "SINNOVA SARL" },
      { name: "theme-color", content: "#F4EEE6" },
    ],
    links: [
      { rel: "icon", href: sinnova.favicon, type: "image/png" },
      { rel: "apple-touch-icon", href: sinnova.favicon },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Nunito+Sans:wght@800;900&display=swap",
      },
    ],
  }),
  component: () => <SinnovaLayout />,
  notFoundComponent: () => <SnNotFound />,
});
