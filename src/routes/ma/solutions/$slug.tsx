import { createFileRoute, notFound } from "@tanstack/react-router";

import { getSolution } from "@/sites/sinnova/data/solutions";
import { SolutionDetail } from "@/sites/sinnova/components/solutions/SolutionDetail";
import { protocolFrom } from "@/sites/sinnova/lib/protocol";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/solutions/$slug")({
  loader: ({ params }) => {
    const solution = getSolution(params.slug);
    if (!solution) throw notFound();
    return { solution };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.solution;
    if (!s) return snHead({ title: "Solution introuvable", description: "Cette solution n'existe pas.", noindex: true });
    return snHead({
      title: `${s.name} — protocole et produits`,
      description: `${s.tagline} ${s.steps.length} étapes, produits BISCO, Tokuyama et Komet, à partir de ${protocolFrom(s)} MAD. Livraison 24–72h au Maroc.`,
      path: `/solutions/${s.slug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: s.name,
          description: s.intro,
          step: s.steps.map((st, i) => ({ "@type": "HowToStep", position: i + 1, name: st.title, text: st.description })),
        },
      ],
    });
  },
  component: function SolutionPage() {
    const { solution } = Route.useLoaderData();
    return <SolutionDetail solution={solution} />;
  },
});
