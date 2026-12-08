import { QueryClient } from "@tanstack/react-query";
import { createRouter, isNotFound } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { manufacturers } from "@/data/manufacturers";
import { routeTree } from "@/routeTree.gen";
import { Route as SnBrandRoute } from "@/routes/ma/marques/$slug";
import { Route as SnProductRoute } from "@/routes/ma/produit/$slug";
import { Route as SnSolutionRoute } from "@/routes/ma/solutions/$slug";
import { quickReplies } from "@/sites/sinnova/components/chatbot/answers";
import { footerColumns, legalLinks, mainNav, megaFeatured } from "@/sites/sinnova/data/navigation";
import { solutions } from "@/sites/sinnova/data/solutions";

const makeRouter = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });
const leafRouteId = (path: string) => makeRouter().matchRoutes(path).at(-1)?.routeId;

type Loader = (ctx: { params: Record<string, string> }) => unknown;
const runLoader = (route: { options: unknown }, params: Record<string, string>) =>
  (route.options as { loader: Loader }).loader({ params });
const thrown = (fn: () => unknown) => {
  try {
    fn();
  } catch (e) {
    return e;
  }
  return undefined;
};

/** Every static /ma page and the route it must resolve to (never Healthia's $country). */
const pages: [string, string][] = [
  ["/ma", "/ma/"],
  ["/ma/solutions", "/ma/solutions/"],
  ["/ma/solutions/collage-de-facettes", "/ma/solutions/$slug"],
  ["/ma/catalogue", "/ma/catalogue"],
  ["/ma/produit/theracal-lc", "/ma/produit/$slug"],
  ["/ma/commande-rapide", "/ma/commande-rapide"],
  ["/ma/marques", "/ma/marques/"],
  ["/ma/marques/komet", "/ma/marques/$slug"],
  ["/ma/academy", "/ma/academy"],
  ["/ma/offre-de-lancement", "/ma/offre-de-lancement"],
  ["/ma/panier", "/ma/panier"],
  ["/ma/commande", "/ma/commande"],
  ["/ma/compte", "/ma/compte/"],
  ["/ma/compte/connexion", "/ma/compte/connexion"],
  ["/ma/compte/inscription", "/ma/compte/inscription"],
  ["/ma/favoris", "/ma/favoris"],
  ["/ma/a-propos", "/ma/a-propos"],
  ["/ma/contact", "/ma/contact"],
  ["/ma/recrutement", "/ma/recrutement"],
  ["/ma/mentions-legales", "/ma/mentions-legales"],
  ["/ma/confidentialite", "/ma/confidentialite"],
  ["/ma/cgv", "/ma/cgv"],
  ["/ma/journal", "/ma/journal/"],
  ["/ma/journal/coller-une-facette-ceramique-pas-a-pas", "/ma/journal/$slug"],
  ["/ma/faq", "/ma/faq"],
  ["/ma/livraison", "/ma/livraison"],
  ["/ma/services", "/ma/services"],
];

describe("Sinnova routes", () => {
  it.each(pages)("matches %s → %s", (path, id) => {
    expect(leafRouteId(path)).toBe(id);
  });

  it("never sends /ma pages to Healthia's $country tree", () => {
    for (const [path] of pages) expect(leafRouteId(path)).not.toMatch(/\$country/);
  });

  it("resolves real solutions and products, 404s unknown slugs", () => {
    for (const s of solutions) expect(runLoader(SnSolutionRoute, { slug: s.slug })).toBeTruthy();
    expect(isNotFound(thrown(() => runLoader(SnSolutionRoute, { slug: "inconnue" })))).toBe(true);
    const p = runLoader(SnProductRoute, { slug: "all-bond-universal" }) as { product: { prices: { ma?: number } } };
    expect(p.product.prices.ma).toBe(1030);
    expect(isNotFound(thrown(() => runLoader(SnProductRoute, { slug: "nope" })))).toBe(true);
  });
});

describe("Sinnova chrome links", () => {
  const known = new Set(pages.map(([p]) => p));
  const links = [
    ...mainNav.map((l) => l.to),
    megaFeatured.to,
    ...solutions.map((s) => `/ma/solutions/${s.slug}`),
    ...footerColumns.flatMap((c) => c.links.map((l) => l.to)),
    ...legalLinks.map((l) => l.to),
    ...manufacturers.map((m) => `/ma/marques/${m.slug}`),
    ...quickReplies.flatMap((r) => (r.link ? [r.link.to] : [])),
  ];

  it.each([...new Set(links)])("%s resolves to an existing Sinnova page", (to) => {
    const id = leafRouteId(to);
    expect(id, to).toBeDefined();
    expect(id).not.toBe("__root__");
    expect(id).toMatch(/^\/ma/);
    if (!to.includes("/solutions/") && !to.includes("/marques/")) expect(known.has(to), to).toBe(true);
  });

  it("dynamic chrome links point to real data", () => {
    expect(solutions.some((s) => megaFeatured.to.endsWith(s.slug))).toBe(true);
    for (const m of manufacturers) expect(runLoader(SnBrandRoute, { slug: m.slug })).toBeTruthy();
    expect(isNotFound(thrown(() => runLoader(SnBrandRoute, { slug: "inconnue" })))).toBe(true);
  });
});
