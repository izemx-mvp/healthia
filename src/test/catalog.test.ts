import { describe, expect, it } from "vitest";

import { healthia } from "@/config/brands/healthia";
import { sinnova } from "@/config/brands/sinnova";
import {
  applyFilters,
  countActiveFilters,
  emptyFilters,
  getPrice,
  getProducts,
  normalize,
  searchProducts,
  sortProducts,
} from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

/** Intl uses narrow no-break spaces: compare with plain spaces. */
const plain = (s: string) => s.replace(/[\u00a0\u202f]/g, " ");

describe("formatPrice", () => {
  it("formats Algerian dinars without decimals", () => {
    const out = plain(formatPrice(12500, healthia));
    expect(out).toContain("12 500");
    expect(out).toMatch(/DA|DZD/);
    expect(out).not.toMatch(/[.,]\d{2}\b/);
  });

  it("formats Moroccan dirhams for Sinnova (fr-MA groups thousands with a dot)", () => {
    const out = plain(formatPrice(1030, sinnova));
    expect(out).toBe("1.030 MAD");
    expect(out).not.toMatch(/DZD|\bDA\b/);
  });

  it("rounds to the unit", () => {
    expect(plain(formatPrice(999.6, healthia))).toContain("1 000");
  });
});

describe("catalogue filters", () => {
  const all = getProducts("dz");

  it("returns every product with empty filters", () => {
    expect(applyFilters(all, emptyFilters)).toHaveLength(all.length);
    expect(countActiveFilters(emptyFilters)).toBe(0);
  });

  it("filters by manufacturer", () => {
    const komet = applyFilters(all, { ...emptyFilters, brands: ["komet"] });
    expect(komet.length).toBeGreaterThan(0);
    expect(komet.every((p) => p.brand === "komet")).toBe(true);
  });

  it("combines manufacturer and use filters (AND across groups)", () => {
    const f = { ...emptyFilters, brands: ["bisco" as const], uses: ["ciments" as const] };
    const list = applyFilters(all, f);
    expect(list.length).toBeGreaterThan(0);
    expect(list.every((p) => p.brand === "bisco" && p.uses.includes("ciments"))).toBe(true);
    expect(countActiveFilters(f)).toBe(2);
  });

  it("keeps only promotions, new products or in-stock items when asked", () => {
    expect(applyFilters(all, { ...emptyFilters, promo: true }).every((p) => p.isPromo)).toBe(true);
    expect(applyFilters(all, { ...emptyFilters, isNew: true }).every((p) => p.isNew)).toBe(true);
    const inStock = applyFilters(all, { ...emptyFilters, inStock: true });
    expect(inStock.every((p) => p.inStock)).toBe(true);
    expect(inStock.length).toBeLessThan(all.length);
  });

  it("sorts by ascending price", () => {
    const sorted = sortProducts(all, "price-asc", "dz").map((p) => getPrice(p, "dz")?.final ?? 0);
    expect(sorted).toEqual([...sorted].sort((a, b) => a - b));
  });

  it("applies the promotion to the price", () => {
    const promo = all.find((p) => p.isPromo);
    const price = promo && getPrice(promo, "dz");
    expect(price?.percent).toBeGreaterThan(0);
    expect(price?.final).toBeLessThan(price?.regular ?? 0);
  });
});

describe("Moroccan catalogue", () => {
  const ma = getProducts("ma");

  it("sells the full catalogue with a MAD price for every product", () => {
    expect(ma).toHaveLength(getProducts("dz").length);
    expect(ma.every((p) => (p.prices.ma ?? 0) > 0)).toBe(true);
  });

  it("keeps the Choice 2 range at -30 % as the launch offer", () => {
    const promos = applyFilters(ma, { ...emptyFilters, promo: true });
    expect(promos.length).toBeGreaterThan(0);
    expect(promos.every((p) => p.slug.startsWith("choice-2") && p.promoPercent === 30)).toBe(true);
    const price = getPrice(promos[0]!, "ma");
    expect(price?.final).toBeLessThan(price?.regular ?? 0);
  });
});

describe("search", () => {
  it("ignores accents and case", () => {
    expect(normalize("Mordançage ÉMAIL")).toBe("mordancage email");
  });

  it("finds a product by name and by reference", () => {
    expect(searchProducts("theracal", "dz")[0]?.slug).toMatch(/theracal-lc/);
    expect(searchProducts("801", "dz").some((p) => p.brand === "komet")).toBe(true);
  });
});
