import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { brands, type BrandId } from "@/config/brands";
import { buildChatScript } from "@/components/chatbot/chat-script";
import { BrandProvider } from "@/lib/brand-context";

/** Renders the header and footer of a brand inside a minimal router (no app routes needed). */
function renderChrome(brandId: BrandId) {
  const root = createRootRoute({ component: () => <Outlet /> });
  const page = createRoute({
    getParentRoute: () => root,
    path: "$country",
    component: () => (
      <BrandProvider brand={brands[brandId]}>
        <div data-brand={brandId}>
          <SiteHeader />
          <SiteFooter />
        </div>
      </BrandProvider>
    ),
  });
  const router = createRouter({
    routeTree: root.addChildren([page]),
    history: createMemoryHistory({ initialEntries: [`/${brandId}`] }),
  });
  render(<RouterProvider router={router} />);
}

const internalHrefs = (container: HTMLElement) =>
  within(container)
    .getAllByRole("link")
    .map((a) => a.getAttribute("href") ?? "")
    .filter((href) => href.startsWith("/"));

describe.each(["dz"] as const)("header and footer links on /%s", (brandId) => {
  it("keep the country prefix and show the brand's own details", async () => {
    renderChrome(brandId);
    const footer = await screen.findByRole("contentinfo");
    const header = screen.getByRole("banner");

    const hrefs = [...internalHrefs(header), ...internalHrefs(footer)];
    expect(hrefs.length).toBeGreaterThan(10);
    for (const href of hrefs) {
      // Brand assets (logo, favicon) live under /brands/; every page link carries the prefix.
      if (href.startsWith("/brands/")) continue;
      expect(href === `/${brandId}` || href.startsWith(`/${brandId}/`)).toBe(true);
    }

    const brand = brands[brandId];
    await waitFor(() => expect(within(footer).getByText(brand.contact.email)).toBeInTheDocument());
    expect(within(footer).getByText(brand.deliveryText)).toBeInTheDocument();
    expect(within(header).getAllByRole("img", { name: brand.name }).length).toBeGreaterThan(0);
  });
});

describe("chatbot delivery answer", () => {
  const delivery = (brandId: BrandId) =>
    buildChatScript(brands[brandId]).answers.find((a) => a.id === "livraison")?.text ?? "";

  it("is adapted to Morocco (delays, cities, MAD)", () => {
    const text = delivery("ma");
    expect(text).toContain("Livraison partout au Maroc en 24–72h");
    expect(text).toContain("retrait à Casablanca");
    expect(text).toMatch(/Marrakech.*Tanger/);
    expect(text).toContain("dirhams (MAD)");
  });

  it("keeps the Algerian answer, without repeated words", () => {
    const text = delivery("dz");
    expect(text).toContain("Livraison express 24–48h dans les 69 wilayas");
    expect(text).toContain("paiement à la livraison ou virement bancaire");
    expect(text).not.toMatch(/\b(\w+) \1\b/i);
    expect(text).not.toMatch(/Maroc|MAD/);
  });
});
