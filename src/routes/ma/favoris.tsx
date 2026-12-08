import { createFileRoute } from "@tanstack/react-router";

import { FavoritesPage } from "@/sites/sinnova/components/account/FavoritesPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/favoris")({
  head: () => snHead({ title: "Favoris", description: "Vos produits favoris Sinnova.", path: "/favoris", noindex: true }),
  component: FavoritesPage,
});
