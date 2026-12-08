import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { getLegal } from "@/data/legal";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/mentions-legales")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Mentions légales",
      description: "Informations relatives à l'éditeur du site.",
      path: "/mentions-legales",
    }),
  component: MentionsLegalesPage,
});

function MentionsLegalesPage() {
  const brand = useBrand();
  return <LegalPage {...getLegal(brand, "mentions-legales")} />;
}
