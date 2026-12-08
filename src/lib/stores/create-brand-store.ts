import { create, type StateCreator } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { BrandId } from "@/config/brands";

type PersistCreator<T> = StateCreator<T, [["zustand/persist", unknown]], []>;

/** Factories registered at import time; each returns the store of a brand. */
const factories: ((brandId: BrandId) => { persist: { rehydrate: () => Promise<void> | void } })[] = [];
/** Brands whose stores have been read from localStorage (client only). */
const hydratedBrands = new Set<BrandId>();

/**
 * One persisted store per brand, saved under "<brandId>:<key>" in localStorage.
 * SSR-safe: nothing reads storage during render. `rehydrateBrandStores` runs in an
 * effect after mount; stores first created later (lazy routes) rehydrate on creation.
 */
export function createBrandStore<T>(key: string, initializer: PersistCreator<T>) {
  const make = (brandId: BrandId) => {
    const store = create<T>()(
      persist(initializer, {
        name: `${brandId}:${key}`,
        storage: createJSONStorage(() => localStorage),
        skipHydration: true,
      }),
    );
    if (typeof window !== "undefined" && hydratedBrands.has(brandId)) {
      void store.persist.rehydrate();
    }
    return store;
  };
  const stores = new Map<BrandId, ReturnType<typeof make>>();

  const get = (brandId: BrandId) => {
    let store = stores.get(brandId);
    if (!store) {
      store = make(brandId);
      stores.set(brandId, store);
    }
    return store;
  };
  factories.push(get);
  return get;
}

/** Reads every persisted store of a brand from localStorage. Client only. */
export async function rehydrateBrandStores(brandId: BrandId): Promise<void> {
  if (hydratedBrands.has(brandId)) return;
  hydratedBrands.add(brandId);
  await Promise.all(factories.map((getStore) => getStore(brandId).persist.rehydrate()));
}
