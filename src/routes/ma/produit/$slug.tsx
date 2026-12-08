import { createFileRoute, notFound } from "@tanstack/react-router";

import { sinnova } from "@/config/brands/sinnova";
import { getManufacturer } from "@/data/manufacturers";
import { productMedia } from "@/data/media";
import { hasImage } from "@/lib/images";
import { getPrice, getProduct } from "@/lib/catalog";
import { ProductPage } from "@/sites/sinnova/components/product/ProductPage";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/produit/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug, "ma");
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return snHead({ title: "Produit introuvable", description: "Ce produit n'est pas disponible au Maroc.", noindex: true });
    const price = getPrice(p, "ma");
    const brand = getManufacturer(p.brand)?.name ?? p.brand;
    const media = productMedia(p);
    return snHead({
      title: `${p.name} (${p.reference}) — ${brand}`,
      description: `${p.shortDescription} ${p.packaging}. Prix en MAD, livraison 24–72h partout au Maroc.`,
      path: `/produit/${p.slug}`,
      type: "product",
      ...(hasImage(media.src) ? { image: media.src } : {}),
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          sku: p.reference,
          description: p.description,
          brand: { "@type": "Brand", name: brand },
          ...(hasImage(media.src) ? { image: `${sinnova.siteUrl}${media.src}` } : {}),
          ...(price
            ? {
                offers: {
                  "@type": "Offer",
                  price: price.final,
                  priceCurrency: "MAD",
                  availability: p.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                  url: `${sinnova.siteUrl}/ma/produit/${p.slug}`,
                  seller: { "@type": "Organization", name: "Sinnova" },
                },
              }
            : {}),
        },
      ],
    });
  },
  component: function ProductRoute() {
    const { product } = Route.useLoaderData();
    return <ProductPage key={product.slug} product={product} />;
  },
});
