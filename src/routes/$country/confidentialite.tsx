import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { getLegal } from "@/data/legal";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/confidentialite")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Politique de confidentialité",
      description: "Comment nous collectons, utilisons et protégeons vos données personnelles.",
      path: "/confidentialite",
    }),
  component: ConfidentialitePage,
});

function ConfidentialitePage() {
  const brand = useBrand();
  return <LegalPage {...getLegal(brand, "confidentialite")} />;
}
