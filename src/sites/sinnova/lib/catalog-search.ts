import type { BurType, ManufacturerSlug, UseSlug } from "@/data/catalog/types";
import { emptyFilters, sortOptions, type CatalogFilters, type SortKey } from "@/lib/catalog";

/** URL search params of /ma/catalogue (all optional, comma-separated lists). */
export interface CatalogSearch {
  q?: string;
  marque?: string;
  usage?: string;
  type?: string;
  promo?: "1";
  nouveau?: "1";
  stock?: "1";
  tri?: SortKey;
  vue?: "liste";
}

/** Partial update of the search (undefined removes a param). */
export type CatalogPatch = { [K in keyof CatalogSearch]?: CatalogSearch[K] | undefined };

const BRANDS: ManufacturerSlug[] = ["bisco", "tokuyama", "komet"];
const USES: UseSlug[] = ["adhesifs", "ciments", "primaires", "protection-pulpaire", "composites", "mordancage", "facettes"];
const TYPES: BurType[] = ["diamant", "carbure"];

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
const list = <T extends string>(v: unknown, allowed: T[]): T[] =>
  (str(v)?.split(",") ?? []).filter((x): x is T => (allowed as string[]).includes(x));

export function validateCatalogSearch(raw: Record<string, unknown>): CatalogSearch {
  const out: CatalogSearch = {};
  const q = str(raw["q"]);
  if (q) out.q = q.slice(0, 80);
  const m = list(raw["marque"], BRANDS);
  if (m.length) out.marque = m.join(",");
  const u = list(raw["usage"], USES);
  if (u.length) out.usage = u.join(",");
  const t = list(raw["type"], TYPES);
  if (t.length) out.type = t.join(",");
  if (raw["promo"] === "1" || raw["promo"] === 1) out.promo = "1";
  if (raw["nouveau"] === "1" || raw["nouveau"] === 1) out.nouveau = "1";
  if (raw["stock"] === "1" || raw["stock"] === 1) out.stock = "1";
  const tri = str(raw["tri"]);
  if (tri && sortOptions.some((o) => o.value === tri)) out.tri = tri as SortKey;
  if (raw["vue"] === "liste") out.vue = "liste";
  return out;
}

export function filtersFromSearch(s: CatalogSearch): CatalogFilters {
  return {
    ...emptyFilters,
    brands: list(s.marque, BRANDS),
    uses: list(s.usage, USES),
    types: list(s.type, TYPES),
    promo: s.promo === "1",
    isNew: s.nouveau === "1",
    inStock: s.stock === "1",
  };
}

/** Patch for the URL from filters (empty values removed). */
export function searchFromFilters(f: CatalogFilters): CatalogPatch {
  return {
    marque: f.brands.length ? f.brands.join(",") : undefined,
    usage: f.uses.length ? f.uses.join(",") : undefined,
    type: f.types.length ? f.types.join(",") : undefined,
    promo: f.promo ? "1" : undefined,
    nouveau: f.isNew ? "1" : undefined,
    stock: f.inStock ? "1" : undefined,
  };
}

export const filterOptions = {
  brands: [
    { value: "bisco" as const, label: "BISCO" },
    { value: "tokuyama" as const, label: "Tokuyama Dental" },
    { value: "komet" as const, label: "Komet" },
  ],
  uses: [
    { value: "adhesifs" as const, label: "Adhésifs" },
    { value: "ciments" as const, label: "Ciments & scellement" },
    { value: "primaires" as const, label: "Primaires" },
    { value: "protection-pulpaire" as const, label: "Protection pulpaire" },
    { value: "composites" as const, label: "Composites" },
    { value: "mordancage" as const, label: "Mordançage & préparation" },
    { value: "facettes" as const, label: "Facettes" },
  ],
  types: [
    { value: "diamant" as const, label: "Fraises diamantées" },
    { value: "carbure" as const, label: "Fraises carbure" },
  ],
};
