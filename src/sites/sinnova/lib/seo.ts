import { sinnova } from "@/config/brands/sinnova";
import { imageSize } from "@/lib/images";

import { snMedia } from "../data/media";

interface SnHeadInput {
  title: string;
  description: string;
  /** Path after /ma, e.g. "/catalogue". Empty for the home page. */
  path?: string;
  /** Page-specific preview image (public path); defaults to /images/ma/og.jpg. */
  image?: string;
  type?: "website" | "product" | "article";
  noindex?: boolean;
  /** JSON-LD objects rendered as <script type="application/ld+json">. */
  jsonLd?: object[];
}

/** head() of every Sinnova page: title, description, Open Graph, canonical and favicon. */
export function snHead(input: SnHeadInput) {
  const title = input.title.includes("Sinnova") ? input.title : `${input.title} | Sinnova`;
  const url = `${sinnova.siteUrl}/ma${input.path ?? ""}`;
  const imagePath = input.image ?? snMedia.og.src;
  const [ogWidth, ogHeight] = imageSize(imagePath, [1200, 630]);
  const image = `${sinnova.siteUrl}${imagePath}`;
  const meta = [
    { title },
    { name: "description", content: input.description },
    { property: "og:title", content: title },
    { property: "og:description", content: input.description },
    { property: "og:type", content: input.type ?? "website" },
    { property: "og:url", content: url },
    { property: "og:site_name", content: "Sinnova" },
    { property: "og:locale", content: "fr_MA" },
    { property: "og:image", content: image },
    { property: "og:image:width", content: String(ogWidth) },
    { property: "og:image:height", content: String(ogHeight) },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:image", content: image },
    ...(input.noindex ? [{ name: "robots", content: "noindex" }] : []),
  ];
  return {
    meta,
    // The favicon is declared once, by the /ma layout (src/routes/ma/route.tsx).
    links: [{ rel: "canonical", href: url }],
    ...(input.jsonLd
      ? { scripts: input.jsonLd.map((o) => ({ type: "application/ld+json", children: JSON.stringify(o) })) }
      : {}),
  };
}
