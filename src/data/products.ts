/**
 * Catalogue shared by every brand site. Prices and availability are set per country.
 * Swap this module for an API / Odoo export later: keep the `Product` shape.
 */
import { biscoBondingProducts } from "./catalog/bisco-bonding";
import { biscoRestorativeProducts } from "./catalog/bisco-restorative";
import { kometProducts } from "./catalog/komet";
import { tokuyamaProducts } from "./catalog/tokuyama";
import type { Product } from "./catalog/types";

export type {
  BurType,
  ManufacturerSlug,
  Product,
  ProductForm,
  ProductVariant,
  UseSlug,
} from "./catalog/types";

export const products: Product[] = [
  ...tokuyamaProducts,
  ...biscoBondingProducts,
  ...biscoRestorativeProducts,
  ...kometProducts,
];
