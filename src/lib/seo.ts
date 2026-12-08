import { getBrandOrDefault } from "@/config/brands";
import { getMedia, isDelivered } from "@/data/media";

interface PageHeadInput {
  title: string;
  description: string;
  /** Path after the country prefix, e.g. "/boutique". Empty for the home page. */
  path?: string;
  /** Absolute or public path of a page-specific preview image (only if the file exists). */
  image?: string;
  type?: "website" | "product" | "article";
  noindex?: boolean;
}

type MetaTag =
  { title: string } | { name: string; content: string } | { property: string; content: string };

/** Builds the head() of a page from the active brand. Every route calls it. */
export function pageHead(country: string | undefined, input: PageHeadInput) {
  const brand = getBrandOrDefault(country);
  const fullTitle = input.title.includes(brand.name)
    ? input.title
    : `${input.title} | ${brand.name}`;
  const url = `${brand.siteUrl}/${brand.id}${input.path ?? ""}`;
  const og = getMedia(`${brand.id}/og`);
  const image = input.image ?? (og && isDelivered(og) ? og.src : undefined);

  const meta: MetaTag[] = [
    { title: fullTitle },
    { name: "description", content: input.description },
    { property: "og:title", content: fullTitle },
    { property: "og:description", content: input.description },
    { property: "og:type", content: input.type ?? "website" },
    { property: "og:url", content: url },
    { property: "og:site_name", content: brand.name },
    { property: "og:locale", content: brand.locale.replace("-", "_") },
  ];
  if (image) {
    const abs = image.startsWith("http") ? image : `${brand.siteUrl}${image}`;
    meta.push({ property: "og:image", content: abs }, { name: "twitter:image", content: abs });
  }
  if (input.noindex) meta.push({ name: "robots", content: "noindex" });

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}
