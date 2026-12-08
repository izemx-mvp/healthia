import { createFileRoute, notFound } from "@tanstack/react-router";

import { NotFoundView } from "@/components/common/NotFoundView";
import { BrandLayout } from "@/components/layout/BrandLayout";
import { getBrand } from "@/config/brands";

export const Route = createFileRoute("/$country")({
  beforeLoad: ({ params }) => {
    // Healthia only: Sinnova (/ma) is a standalone site with static routes in src/routes/ma.
    const brand = params.country === "dz" ? getBrand(params.country) : undefined;
    if (!brand) throw notFound();
    return { brand };
  },
  // Favicon, author and default title come from the root head (brand read from the URL).
  head: () => ({ meta: [{ name: "theme-color", content: "white" }] }),
  component: CountryLayout,
  notFoundComponent: () => <NotFoundView />,
});

function CountryLayout() {
  const { brand } = Route.useRouteContext();
  // Keyed by brand: switching /dz ↔ /ma remounts the layout, so everything that reads
  // the brand once on mount (3D palette, stores, smooth scroll) starts fresh.
  return <BrandLayout key={brand.id} brand={brand} />;
}
