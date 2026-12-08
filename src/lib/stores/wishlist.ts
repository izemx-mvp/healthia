import { useStore } from "zustand";

import { useBrand } from "@/lib/brand-context";

import { createBrandStore } from "./create-brand-store";

interface WishlistState {
  slugs: string[];
  toggle: (slug: string) => boolean;
  remove: (slug: string) => void;
}

export const getWishlistStore = createBrandStore<WishlistState>("wishlist", (set, get) => ({
  slugs: [],
  toggle: (slug) => {
    const has = get().slugs.includes(slug);
    set({ slugs: has ? get().slugs.filter((s) => s !== slug) : [...get().slugs, slug] });
    return !has;
  },
  remove: (slug) => set({ slugs: get().slugs.filter((s) => s !== slug) }),
}));

export function useWishlist<T>(selector: (s: WishlistState) => T): T {
  const brand = useBrand();
  return useStore(getWishlistStore(brand.id), selector);
}
