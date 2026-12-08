import { getProducts, normalize } from "@/lib/catalog";
import type { Product } from "@/data/products";

export interface ParsedLine {
  /** Raw line as pasted. */
  raw: string;
  reference: string;
  quantity: number;
  product?: Product;
  error?: "format" | "quantite" | "introuvable";
}

const refKey = (ref: string) => normalize(ref).replace(/[^a-z0-9]/g, "");

/** Finds a Moroccan product by reference (case, spaces, dots and dashes ignored) or slug. */
export function findByReference(reference: string): Product | undefined {
  const key = refKey(reference);
  if (!key) return undefined;
  return getProducts("ma").find((p) => refKey(p.reference) === key || refKey(p.slug) === key);
}

/**
 * Parses a pasted list: one line per product, "référence;quantité". Tabs, commas and
 * spaces are accepted as separators too (Excel copies use tabs); quantity defaults to 1.
 * Empty lines are ignored.
 */
export function parseOrderList(text: string): ParsedLine[] {
  const out: ParsedLine[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const raw = rawLine.trim();
    if (!raw) continue;
    const explicit = /^(.+?)\s*[;\t,]\s*(\S*)$/.exec(raw);
    const spaced = explicit ? null : /^(.+?)\s+(\d+)$/.exec(raw);
    const m = explicit ?? spaced;
    const reference = (m?.[1] ?? raw).trim();
    const qtyText = m ? (m[2] ?? "") : "1";
    if (!reference) {
      out.push({ raw, reference, quantity: 0, error: "format" });
      continue;
    }
    const quantity = /^\d+$/.test(qtyText) ? Number(qtyText) : NaN;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      out.push({ raw, reference, quantity: 0, error: "quantite" });
      continue;
    }
    const product = findByReference(reference);
    out.push(product ? { raw, reference, quantity, product } : { raw, reference, quantity, error: "introuvable" });
  }
  return out;
}
