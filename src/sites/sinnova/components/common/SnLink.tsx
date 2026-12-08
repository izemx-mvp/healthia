import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

type SnLinkProps = Omit<ComponentProps<typeof Link>, "to" | "params" | "search"> & {
  /** Full resolved path, e.g. "/ma/produit/theracal-lc". */
  to: string;
  search?: Record<string, string | number | undefined>;
};

/** Router link taking a resolved /ma path (every path is checked by src/test/sinnova-links.test). */
export function SnLink({ to, search, ...rest }: SnLinkProps) {
  return <Link {...rest} to={to as "/ma"} {...(search ? { search: search as never } : {})} />;
}
