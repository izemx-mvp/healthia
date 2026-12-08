import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { getLegal } from "@/data/legal";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/cgv")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Conditions générales de vente",
      description: "Conditions applicables aux commandes de produits dentaires professionnels.",
      path: "/cgv",
    }),
  component: CgvPage,
});

function CgvPage() {
  const brand = useBrand();
  return <LegalPage {...getLegal(brand, "cgv")} />;
}
