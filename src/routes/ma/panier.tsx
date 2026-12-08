import { createFileRoute } from "@tanstack/react-router";

import { CartPage } from "@/sites/sinnova/components/checkout/CartPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/panier")({
  head: () => snHead({ title: "Panier", description: "Votre panier Sinnova.", path: "/panier", noindex: true }),
  component: CartPage,
});
