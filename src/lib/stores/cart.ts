import { useStore } from "zustand";

import { useBrand } from "@/lib/brand-context";

import { createBrandStore } from "./create-brand-store";

export interface CartLine {
  slug: string;
  quantity: number;
  variant?: string;
}

interface CartState {
  lines: CartLine[];
  add: (slug: string, quantity?: number, variant?: string) => void;
  setQuantity: (slug: string, variant: string | undefined, quantity: number) => void;
  remove: (slug: string, variant: string | undefined) => void;
  clear: () => void;
}

const same = (l: CartLine, slug: string, variant: string | undefined) =>
  l.slug === slug && l.variant === variant;

export const getCartStore = createBrandStore<CartState>("cart", (set) => ({
  lines: [],
  add: (slug, quantity = 1, variant) =>
    set((s) => {
      const existing = s.lines.find((l) => same(l, slug, variant));
      if (existing) {
        return {
          lines: s.lines.map((l) =>
            same(l, slug, variant) ? { ...l, quantity: Math.min(99, l.quantity + quantity) } : l,
          ),
        };
      }
      const line: CartLine = variant ? { slug, quantity, variant } : { slug, quantity };
      return { lines: [...s.lines, line] };
    }),
  setQuantity: (slug, variant, quantity) =>
    set((s) => ({
      lines:
        quantity <= 0
          ? s.lines.filter((l) => !same(l, slug, variant))
          : s.lines.map((l) => (same(l, slug, variant) ? { ...l, quantity: Math.min(99, quantity) } : l)),
    })),
  remove: (slug, variant) => set((s) => ({ lines: s.lines.filter((l) => !same(l, slug, variant)) })),
  clear: () => set({ lines: [] }),
}));

export function useCart<T>(selector: (s: CartState) => T): T {
  const brand = useBrand();
  return useStore(getCartStore(brand.id), selector);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((n, l) => n + l.quantity, 0);
}
