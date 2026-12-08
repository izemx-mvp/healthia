import { getPrice, getProduct } from "@/lib/catalog";
import type { Product } from "@/data/products";

import type { ProtocolStep, Solution } from "../data/solutions";

export interface ProtocolLine {
  step: ProtocolStep;
  product: Product;
  quantity: number;
  unitPrice: number;
  /** Default variant (Komet diameter, first shade…) used when adding to the cart. */
  variant?: string;
}

/** Default variant of a product: first option of its first variant group. */
export function defaultVariant(product: Product): string | undefined {
  return product.variants[0]?.options[0];
}

/**
 * Resolves the protocol lines for Morocco. `choices` maps a step id to the chosen product
 * (main product or an alternative); `excluded` removes steps. Optional steps are excluded
 * unless listed in `included`.
 */
export function protocolLines(
  solution: Solution,
  opts: { choices?: Record<string, string>; excluded?: string[]; included?: string[] } = {},
): ProtocolLine[] {
  const lines: ProtocolLine[] = [];
  for (const step of solution.steps) {
    if (opts.excluded?.includes(step.id)) continue;
    if (step.optional && !opts.included?.includes(step.id)) continue;
    const slug = opts.choices?.[step.id] ?? step.product;
    const product = getProduct(slug, "ma");
    if (!product) continue;
    const unitPrice = getPrice(product, "ma")?.final ?? 0;
    const variant = defaultVariant(product);
    lines.push({ step, product, quantity: step.quantity ?? 1, unitPrice, ...(variant ? { variant } : {}) });
  }
  return lines;
}

export function protocolTotal(lines: ProtocolLine[]): number {
  return lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
}

/** "À partir de": recommended products of the required steps. */
export function protocolFrom(solution: Solution): number {
  return protocolTotal(protocolLines(solution));
}
