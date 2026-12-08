import type { BrandId } from "@/config/brands";

export type ManufacturerSlug = "bisco" | "tokuyama" | "komet";

export type UseSlug =
  | "adhesifs"
  | "ciments"
  | "primaires"
  | "protection-pulpaire"
  | "composites"
  | "mordancage"
  | "facettes";

/** Komet instrument type. */
export type BurType = "diamant" | "carbure";

/** Drives the SVG fallback illustration when no product photo exists yet. */
export type ProductForm = "syringe" | "bottle" | "kit" | "bur";

export interface ProductVariant {
  /** e.g. "Teinte", "Conditionnement", "Diamètre (1/10 mm)" */
  label: string;
  options: string[];
}

/**
 * Catalogue item. Structured to be swapped for an API / Odoo export later:
 * keep it flat, serialisable, with prices and availability per country.
 */
export interface Product {
  id: string;
  slug: string;
  name: string;
  reference: string;
  brand: ManufacturerSlug;
  uses: UseSlug[];
  type?: BurType;
  form: ProductForm;
  shades: string[];
  packaging: string;
  variants: ProductVariant[];
  shortDescription: string;
  description: string;
  indications: string[];
  instructions: string[];
  specs: Record<string, string>;
  /** Professional price per country, in the country's currency, before promotion. */
  prices: Partial<Record<BrandId, number>>;
  availability: Record<BrandId, boolean>;
  isNew: boolean;
  isPromo: boolean;
  promoPercent?: number;
  isMini: boolean;
  inStock: boolean;
  related: string[];
  boughtTogether: string[];
  /** Higher first in "En vedette" sort. */
  featured: number;
}

export type ProductInput = Pick<
  Product,
  "slug" | "name" | "reference" | "brand" | "uses" | "form" | "packaging" | "shortDescription" | "description"
> &
  Partial<Omit<Product, "id">>;

export function defineProduct(input: ProductInput): Product {
  return {
    id: input.slug,
    shades: [],
    variants: [],
    indications: [],
    instructions: [],
    specs: {},
    prices: {},
    availability: { dz: true, ma: true },
    isNew: false,
    isPromo: false,
    isMini: false,
    inStock: true,
    related: [],
    boughtTogether: [],
    featured: 0,
    ...input,
  };
}
