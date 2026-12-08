import { QueryClient } from "@tanstack/react-query";
import { createRouter, isNotFound, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { Route as CountryRoute } from "@/routes/$country/route";
import { Route as ProductRoute } from "@/routes/$country/produit/$slug";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const makeRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

function leafRouteId(path: string) {
  return makeRouter().matchRoutes(path).at(-1)?.routeId;
}

type BeforeLoad = (ctx: { params: Record<string, string> }) => unknown;
const runBeforeLoad = (route: { options: unknown }, params: Record<string, string>) =>
  (route.options as { beforeLoad: BeforeLoad }).beforeLoad({ params });

function thrown(fn: () => unknown): unknown {
  try {
    fn();
  } catch (e) {
    return e;
  }
  return undefined;
}

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(leafRouteId("/")).not.toBe(rootRouteId);
  });

  it.each([
    ["/dz", "/$country/"],
    ["/dz/boutique", "/$country/boutique"],
    ["/dz/produit/theracal-lc", "/$country/produit/$slug"],
    ["/dz/marques/bisco", "/$country/marques/$slug"],
    ["/dz/utilisations/adhesifs", "/$country/utilisations/$slug"],
    ["/dz/commande", "/$country/commande"],
    ["/dz/compte/connexion", "/$country/compte/connexion"],
    ["/dz/contact", "/$country/contact"],
    ["/dz/cgv", "/$country/cgv"],
    ["/ma", "/ma/"],
  ])("matches %s", (path, routeId) => {
    expect(leafRouteId(path)).toBe(routeId);
  });

  it("accepts dz in the shared $country layout and exposes Healthia", () => {
    const ctx = runBeforeLoad(CountryRoute, { country: "dz" }) as { brand: { id: string; name: string } };
    expect(ctx.brand.id).toBe("dz");
    expect(ctx.brand.name).toBe("Healthia");
  });

  // "ma" is Sinnova's standalone static tree: the $country layout is Healthia-only.
  it.each(["xx", "fr", "tn", "MA", "ma"])("$country returns not found for %s", (country) => {
    expect(isNotFound(thrown(() => runBeforeLoad(CountryRoute, { country })))).toBe(true);
  });

  it("resolves a real product and rejects an unknown slug", () => {
    const ctx = runBeforeLoad(ProductRoute, { country: "dz", slug: "theracal-lc" }) as {
      product: { name: string };
    };
    expect(ctx.product.name).toMatch(/TheraCal LC/);
    expect(
      isNotFound(thrown(() => runBeforeLoad(ProductRoute, { country: "dz", slug: "nexiste-pas" }))),
    ).toBe(true);
  });
});
