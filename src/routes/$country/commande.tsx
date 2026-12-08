import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

import { CheckoutFlow } from "@/components/checkout/CheckoutFlow";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/button";
import { CountryLink } from "@/lib/links";
import { pageHead } from "@/lib/seo";
import { useHydrated } from "@/lib/stores/ui";

export const Route = createFileRoute("/$country/commande")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Commande",
      description: "Finalisez votre commande de produits dentaires : coordonnées, livraison et paiement à la livraison.",
      path: "/commande",
      noindex: true,
    }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const hydrated = useHydrated();
  const empty = (
    <div className="mx-auto max-w-md py-10 text-center">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-tint text-brand-secondary">
        <ShoppingBag className="size-7" strokeWidth={1.5} aria-hidden />
      </span>
      <h2 className="mt-6 text-2xl font-bold text-primary">Votre panier est vide</h2>
      <p className="mt-2 text-muted-foreground">Ajoutez des produits pour passer commande.</p>
      <Button asChild className="mt-6">
        <CountryLink to="/boutique">Découvrir la boutique</CountryLink>
      </Button>
    </div>
  );

  return (
    <Container className="py-8 sm:py-12">
      <Breadcrumbs items={[{ label: "Commande" }]} />
      <h1 className="sr-only">Commande</h1>
      <div className="mt-6 min-h-[50vh]">
        {hydrated ? <CheckoutFlow onEmpty={empty} /> : <div className="h-96 animate-pulse rounded-3xl bg-muted" aria-hidden />}
      </div>
    </Container>
  );
}
