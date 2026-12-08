import type { BrandId } from "@/config/brands";
import type { Product } from "@/data/products";

import { getPrice, getProduct } from "./catalog";
import type { CartLine } from "./stores/cart";

export interface CartViewLine extends CartLine {
  product: Product;
  unitPrice: number;
  lineTotal: number;
}

/** Joins cart lines with catalogue data; drops products no longer sold in the country. */
export function resolveCart(lines: CartLine[], brandId: BrandId) {
  const items: CartViewLine[] = [];
  for (const line of lines) {
    const product = getProduct(line.slug, brandId);
    if (!product) continue;
    const unitPrice = getPrice(product, brandId)?.final ?? 0;
    items.push({ ...line, product, unitPrice, lineTotal: unitPrice * line.quantity });
  }
  const subtotal = items.reduce((s, l) => s + l.lineTotal, 0);
  return { items, subtotal };
}
