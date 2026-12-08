import { createFileRoute, notFound } from "@tanstack/react-router";
import { useRef } from "react";

import { ProductCarousel } from "@/components/catalog/ProductCarousel";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { BoughtTogether } from "@/components/product/BoughtTogether";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductTabs } from "@/components/product/ProductTabs";
import { getBrandOrDefault } from "@/config/brands";
import { getManufacturer } from "@/data/manufacturers";
import { isDelivered, productMedia } from "@/data/media";
import type { Product } from "@/data/products";
import { getUse } from "@/data/uses";
import { useBrand } from "@/lib/brand-context";
import { getProduct, getRelated } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

function productJsonLd(product: Product, country: string) {
  const brand = getBrandOrDefault(country);
  const media = productMedia(product);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.reference,
    description: product.shortDescription,
    brand: { "@type": "Brand", name: getManufacturer(product.brand)?.name },
    category: product.uses.map((u) => getUse(u)?.name).filter(Boolean).join(", "),
    url: `${brand.siteUrl}/${brand.id}/produit/${product.slug}`,
    ...(isDelivered(media) ? { image: `${brand.siteUrl}${media.src}` } : {}),
  };
}

export const Route = createFileRoute("/$country/produit/$slug")({
  beforeLoad: ({ params }) => {
    const brand = getBrandOrDefault(params.country);
    const product = getProduct(params.slug, brand.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params }) => {
    const product = getProduct(params.slug, getBrandOrDefault(params.country).id);
    if (!product) return pageHead(params.country, { title: "Produit introuvable", description: "", noindex: true });
    const m = productMedia(product);
    return {
      ...pageHead(params.country, {
        title: `${product.name} — ${getManufacturer(product.brand)?.name ?? ""}`,
        description: product.shortDescription,
        path: `/produit/${product.slug}`,
        type: "product",
        ...(isDelivered(m) ? { image: m.src } : {}),
      }),
      scripts: [{ type: "application/ld+json", children: JSON.stringify(productJsonLd(product, params.country)) }],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const brand = useBrand();
  const { product } = Route.useRouteContext();
  const imageRef = useRef<HTMLDivElement>(null);
  const related = getRelated(product, brand.id, 10);
  const manufacturer = getManufacturer(product.brand);

  return (
    <div key={product.slug}>
      <Container className="pt-6 sm:pt-8">
        <Breadcrumbs
          items={[
            { label: "Boutique", to: "/boutique" },
            ...(manufacturer ? [{ label: manufacturer.name, to: `/marques/${manufacturer.slug}` as const }] : []),
            { label: product.name },
          ]}
        />
      </Container>
      <Container className="grid gap-10 py-8 lg:grid-cols-2 lg:gap-14 lg:py-12">
        <ProductGallery product={product} imageRef={imageRef} />
        <ProductInfo product={product} imageRef={imageRef} />
      </Container>
      <Container className="space-y-16 pb-20">
        <ProductTabs product={product} />
        <BoughtTogether product={product} />
        {related.length > 0 && (
          <ProductCarousel
            products={related}
            label="Produits associés"
            header={<SectionHeader eyebrow="Vous aimerez aussi" title="Produits associés" />}
          />
        )}
      </Container>
    </div>
  );
}
