import { healthia } from "./healthia";
import { sinnova } from "./sinnova";
import type { Brand, BrandId } from "./types";

export type { Brand, BrandId } from "./types";

/** Brand registry: one entry per country site. */
export const brands: Record<BrandId, Brand> = {
  dz: healthia,
  ma: sinnova,
};

export const defaultBrandId: BrandId = "dz";

export function isBrandId(value: string): value is BrandId {
  return Object.prototype.hasOwnProperty.call(brands, value);
}

export function getBrand(id: string): Brand | undefined {
  return isBrandId(id) ? brands[id] : undefined;
}

export function getBrandOrDefault(id: string | undefined): Brand {
  return (id ? getBrand(id) : undefined) ?? brands[defaultBrandId];
}
