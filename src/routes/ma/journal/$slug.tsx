import { createFileRoute, notFound } from "@tanstack/react-router";

import { sinnova } from "@/config/brands/sinnova";
import { getArticle } from "@/sites/sinnova/data/journal";
import { snMedia } from "@/sites/sinnova/data/media";
import { ArticlePage } from "@/sites/sinnova/components/journal/ArticlePage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/journal/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.article;
    if (!a) return snHead({ title: "Article introuvable", description: "Cet article n'existe pas.", noindex: true });
    const image = snMedia[a.cover].src;
    return snHead({
      title: a.title,
      description: a.excerpt,
      path: `/journal/${a.slug}`,
      type: "article",
      image,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          description: a.excerpt,
          datePublished: a.date,
          image: `${sinnova.siteUrl}${image}`,
          author: { "@type": "Organization", name: "Sinnova" },
          publisher: { "@type": "Organization", name: "Sinnova", logo: { "@type": "ImageObject", url: `${sinnova.siteUrl}${sinnova.logo}` } },
        },
      ],
    });
  },
  component: function JournalArticleRoute() {
    const { article } = Route.useLoaderData();
    return <ArticlePage article={article} />;
  },
});
