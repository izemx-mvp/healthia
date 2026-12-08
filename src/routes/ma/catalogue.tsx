import { createFileRoute } from "@tanstack/react-router";

import { CatalogPage } from "@/sites/sinnova/components/catalog/CatalogPage";
import { validateCatalogSearch } from "@/sites/sinnova/lib/catalog-search";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/catalogue")({
  validateSearch: validateCatalogSearch,
  head: () =>
    snHead({
      title: "Catalogue — produits dentaires BISCO, Tokuyama, Komet",
      description:
        "Adhésifs, ciments, composites, protection pulpaire et fraises : le catalogue Sinnova avec les prix en MAD et la livraison en 24–72h partout au Maroc.",
      path: "/catalogue",
    }),
  component: function CataloguePage() {
    const search = Route.useSearch();
    return <CatalogPage search={search} />;
  },
});
