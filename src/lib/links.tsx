import { Link, useNavigate } from "@tanstack/react-router";
import { useCallback, type ComponentProps } from "react";

import type { BrandId } from "@/config/brands";
import { useBrand } from "@/lib/brand-context";

/** Every page path below the country prefix. */
export type CountryPath =
  | ""
  | "/boutique"
  | "/marques"
  | `/marques/${string}`
  | `/utilisations/${string}`
  | `/produit/${string}`
  | "/promotions"
  | "/commande"
  | "/compte"
  | "/compte/connexion"
  | "/compte/inscription"
  | "/favoris"
  | "/a-propos"
  | "/evenements"
  | "/recrutement"
  | "/contact"
  | "/confidentialite"
  | "/cgv"
  | "/mentions-legales";

export type SearchParams = Record<string, string | undefined>;

export function countryHref(brandId: BrandId, to: CountryPath): string {
  return `/${brandId}${to}`;
}

type CountryLinkProps = Omit<ComponentProps<typeof Link>, "to" | "params" | "search"> & {
  to: CountryPath;
  search?: SearchParams;
};

/** <Link> that always keeps the active country prefix (/dz, /ma…). */
export function CountryLink({ to, search, ...rest }: CountryLinkProps) {
  const brand = useBrand();
  const extra = search ? { search: search as never } : {};
  return <Link {...rest} {...extra} to={countryHref(brand.id, to) as never} />;
}

export function useCountryNavigate() {
  const brand = useBrand();
  const navigate = useNavigate();
  return useCallback(
    (to: CountryPath, search?: SearchParams) =>
      navigate({
        to: countryHref(brand.id, to) as never,
        ...(search ? { search: search as never } : {}),
      }),
    [brand.id, navigate],
  );
}
