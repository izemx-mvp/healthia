import { createFileRoute, notFound } from "@tanstack/react-router";

import { getManufacturer } from "@/data/manufacturers";
import { BrandDetail } from "@/sites/sinnova/components/brands/BrandDetail";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/marques/$slug")({
  loader: ({ params }) => {
    const brand = getManufacturer(params.slug);
    if (!brand) throw notFound();
    return { brand };
  },
  head: ({ loaderData }) => {
    const b = loaderData?.brand;
    if (!b) return snHead({ title: "Marque introuvable", description: "Cette marque n'est pas distribuée par Sinnova.", noindex: true });
    return snHead({
      title: `${b.name} au Maroc — ${b.specialty}`,
      description: `${b.tagline} ${b.name}, importé en direct par Sinnova et livré en 24–72h partout au Maroc.`,
      path: `/marques/${b.slug}`,
    });
  },
  component: function BrandRoute() {
    const { brand } = Route.useLoaderData();
    return <BrandDetail brand={brand} />;
  },
});
