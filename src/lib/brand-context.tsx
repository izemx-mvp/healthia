import { createContext, useContext, type ReactNode } from "react";

import { getBrandOrDefault, type Brand } from "@/config/brands";

const BrandContext = createContext<Brand | null>(null);

export function BrandProvider({ brand, children }: { brand: Brand; children: ReactNode }) {
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

/** Active brand. Outside a $country layout (root 404), falls back to the default brand. */
export function useBrand(): Brand {
  return useContext(BrandContext) ?? getBrandOrDefault(undefined);
}
