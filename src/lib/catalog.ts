import type { BrandId } from "@/config/brands";
import { getManufacturer } from "@/data/manufacturers";
import {
  products as allProducts,
  type BurType,
  type ManufacturerSlug,
  type Product,
  type UseSlug,
} from "@/data/products";

/* ---------- Access ---------- */

export function isAvailableIn(product: Product, brandId: BrandId): boolean {
  return product.availability[brandId] && product.prices[brandId] !== undefined;
}

export function getProducts(brandId: BrandId): Product[] {
  return allProducts.filter((p) => isAvailableIn(p, brandId));
}

export function getProduct(slug: string, brandId: BrandId): Product | undefined {
  const product = allProducts.find((p) => p.slug === slug);
  return product && isAvailableIn(product, brandId) ? product : undefined;
}

export function getProductsBySlugs(slugs: string[], brandId: BrandId): Product[] {
  return slugs
    .map((slug) => getProduct(slug, brandId))
    .filter((p): p is Product => p !== undefined);
}

export interface PriceInfo {
  regular: number;
  final: number;
  percent: number;
}

export function getPrice(product: Product, brandId: BrandId): PriceInfo | null {
  const regular = product.prices[brandId];
  if (regular === undefined) return null;
  const percent = product.isPromo ? (product.promoPercent ?? 0) : 0;
  const final = percent > 0 ? Math.round((regular * (100 - percent)) / 100 / 10) * 10 : regular;
  return { regular, final, percent };
}

/* ---------- Filters ---------- */

export interface CatalogFilters {
  brands: ManufacturerSlug[];
  uses: UseSlug[];
  types: BurType[];
  shades: string[];
  promo: boolean;
  isNew: boolean;
  inStock: boolean;
}

export const emptyFilters: CatalogFilters = {
  brands: [],
  uses: [],
  types: [],
  shades: [],
  promo: false,
  isNew: false,
  inStock: false,
};

export function applyFilters(list: Product[], f: CatalogFilters): Product[] {
  return list.filter(
    (p) =>
      (f.brands.length === 0 || f.brands.includes(p.brand)) &&
      (f.uses.length === 0 || p.uses.some((u) => f.uses.includes(u))) &&
      (f.types.length === 0 || (p.type !== undefined && f.types.includes(p.type))) &&
      (f.shades.length === 0 || p.shades.some((s) => f.shades.includes(s))) &&
      (!f.promo || p.isPromo) &&
      (!f.isNew || p.isNew) &&
      (!f.inStock || p.inStock),
  );
}

export function countActiveFilters(f: CatalogFilters): number {
  return (
    f.brands.length +
    f.uses.length +
    f.types.length +
    f.shades.length +
    Number(f.promo) +
    Number(f.isNew) +
    Number(f.inStock)
  );
}

export type SortKey = "featured" | "new" | "name" | "price-asc" | "price-desc";

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "En vedette" },
  { value: "new", label: "Nouveautés" },
  { value: "name", label: "Nom A–Z" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix décroissant" },
];

export function sortProducts(list: Product[], sort: SortKey, brandId: BrandId): Product[] {
  const price = (p: Product) => getPrice(p, brandId)?.final ?? 0;
  const byName = (a: Product, b: Product) => a.name.localeCompare(b.name, "fr");
  const sorted = [...list];
  switch (sort) {
    case "featured":
      return sorted.sort((a, b) => Number(b.inStock) - Number(a.inStock) || b.featured - a.featured || byName(a, b));
    case "new":
      return sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.featured - a.featured || byName(a, b));
    case "name":
      return sorted.sort(byName);
    case "price-asc":
      return sorted.sort((a, b) => price(a) - price(b));
    case "price-desc":
      return sorted.sort((a, b) => price(b) - price(a));
  }
}

/** Distinct shades available in a list, in first-seen order. */
export function shadeOptions(list: Product[]): string[] {
  return [...new Set(list.flatMap((p) => p.shades))];
}

export function countByBrand(brandId: BrandId, slug: ManufacturerSlug): number {
  return getProducts(brandId).filter((p) => p.brand === slug).length;
}

export function countByUse(brandId: BrandId, slug: UseSlug): number {
  return getProducts(brandId).filter((p) => p.uses.includes(slug)).length;
}

/* ---------- Related ---------- */

export function getRelated(product: Product, brandId: BrandId, limit = 8): Product[] {
  const explicit = getProductsBySlugs(product.related, brandId);
  const seen = new Set([product.slug, ...explicit.map((p) => p.slug)]);
  const score = (p: Product) =>
    (p.brand === product.brand ? 2 : 0) +
    p.uses.filter((u) => product.uses.includes(u)).length * 3 +
    (p.type && p.type === product.type ? 2 : 0) +
    p.featured / 10;
  const extra = getProducts(brandId)
    .filter((p) => !seen.has(p.slug))
    .map((p) => ({ p, s: score(p) }))
    .filter(({ s }) => s >= 3)
    .sort((a, b) => b.s - a.s)
    .map(({ p }) => p);
  return [...explicit, ...extra].slice(0, limit);
}

/* ---------- Search ---------- */

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/** Searches by name, reference and brand. Every word of the query must match. */
export function searchProducts(query: string, brandId: BrandId, limit = 8): Product[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return getProducts(brandId)
    .map((p) => {
      const name = normalize(p.name);
      const haystack = `${name} ${normalize(p.reference)} ${normalize(getManufacturer(p.brand)?.name ?? p.brand)}`;
      if (!words.every((w) => haystack.includes(w))) return null;
      const rank = (name.startsWith(words[0] ?? "") ? 2 : 0) + (name.includes(normalize(query)) ? 1 : 0);
      return { p, rank };
    })
    .filter((x): x is { p: Product; rank: number } => x !== null)
    .sort((a, b) => b.rank - a.rank || b.p.featured - a.p.featured)
    .slice(0, limit)
    .map(({ p }) => p);
}
