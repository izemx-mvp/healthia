/**
 * Every image slot of the Healthia site. A slot shows its file as soon as the file exists in
 * /public/images (detected automatically, see src/lib/images.ts); otherwise <BrandImage>
 * renders the SVG fallback, so the site never shows a broken image.
 */
import { hasImage, imageSize } from "@/lib/images";

import type { Product, ProductForm } from "./catalog/types";

export type FallbackKind = ProductForm | "enamel" | "ribbon" | "tooth" | "map";

export interface MediaSlot {
  src: string;
  alt: string;
  fallback: FallbackKind;
  /** CSS object-position: keeps the subject in frame when the image is cropped. */
  position?: string;
  /** Portrait variant served below 768px through <picture>. */
  mobileSrc?: string;
}

const slot = (
  src: string,
  alt: string,
  fallback: FallbackKind,
  extra: Partial<MediaSlot> = {},
): MediaSlot => ({
  src,
  alt,
  fallback,
  ...extra,
});

export const media = {
  "dz/hero": slot(
    "/images/dz/hero.webp",
    "Composition de produits dentaires sur un ruban bleu",
    "ribbon",
    {
      mobileSrc: "/images/dz/hero-mobile.webp",
      position: "72% 50%",
    },
  ),
  "dz/og": slot("/images/dz/og.jpg", "Healthia, produits dentaires professionnels", "ribbon"),
  "dz/promo-choice2": slot(
    "/images/dz/promo-choice2.webp",
    "Coffret Choice 2 et facettes en céramique",
    "kit",
    {
      position: "78% 50%",
    },
  ),
  "dz/pro-account": slot(
    "/images/dz/pro-account.webp",
    "Espace professionnel Healthia sur ordinateur",
    "enamel",
  ),
  "dz/mini-range": slot("/images/dz/mini-range.webp", "Produits BISCO au format Mini", "syringe"),
  "dz/events": slot(
    "/images/dz/events.webp",
    "Salle de formation prête pour un atelier pratique",
    "tooth",
  ),
  "dz/about-warehouse": slot(
    "/images/dz/about-warehouse.webp",
    "Stock de produits dentaires à Alger",
    "kit",
  ),
  "dz/about-delivery": slot(
    "/images/dz/about-delivery.webp",
    "Colis prêts pour la livraison dans les wilayas",
    "map",
  ),
  "dz/about-quality": slot(
    "/images/dz/about-quality.webp",
    "Contrôle des lots et des dates de péremption",
    "bottle",
  ),
  "dz/recruitment": slot(
    "/images/dz/recruitment.webp",
    "Espace de travail de l'équipe Healthia",
    "enamel",
  ),
  "dz/contact": slot("/images/dz/contact.webp", "Locaux de Healthia à Draria", "map"),
  "uses/adhesifs": slot(
    "/images/shared/uses/adhesifs.webp",
    "Adhésif dentaire appliqué à la microbrosse",
    "bottle",
  ),
  "uses/ciments": slot(
    "/images/shared/uses/ciments.webp",
    "Ciment résine en seringue automélangeuse",
    "syringe",
  ),
  "uses/primaires": slot(
    "/images/shared/uses/primaires.webp",
    "Primaire pour zircone et céramique",
    "bottle",
  ),
  "uses/protection-pulpaire": slot(
    "/images/shared/uses/protection-pulpaire.webp",
    "Matériau de coiffage pulpaire en seringue",
    "syringe",
  ),
  "uses/composites": slot(
    "/images/shared/uses/composites.webp",
    "Seringues de composite esthétique",
    "syringe",
  ),
  "uses/mordancage": slot(
    "/images/shared/uses/mordancage.webp",
    "Gel de mordançage et fraises de préparation",
    "bur",
  ),
  "uses/facettes": slot(
    "/images/shared/uses/facettes.webp",
    "Facettes en céramique prêtes au collage",
    "tooth",
  ),
  "brands/bisco": slot("/images/shared/brands/bisco.webp", "Produits BISCO", "bottle"),
  "brands/tokuyama": slot(
    "/images/shared/brands/tokuyama.webp",
    "Composites Tokuyama PALFIQUE",
    "syringe",
  ),
  "brands/komet": slot("/images/shared/brands/komet.webp", "Fraises Komet", "bur"),
} satisfies Record<string, MediaSlot>;

export type MediaKey = keyof typeof media;

/** True when the slot's file is in /public/images. */
export function isDelivered(m: MediaSlot | undefined): boolean {
  return hasImage(m?.src);
}

/** Pixel size of the slot's file (explicit width/height avoid layout shift). */
export function mediaSize(src: string): readonly [number, number] {
  return imageSize(src);
}

export function getMedia(key: string): MediaSlot | undefined {
  return (media as Record<string, MediaSlot>)[key];
}

export function productMedia(product: Product): MediaSlot {
  return {
    src: `/images/products/${product.slug}.webp`,
    alt: `${product.name}, ${product.packaging}`,
    fallback: product.form,
  };
}
