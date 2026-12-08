import { describe, expect, it } from "vitest";

import { sinnova } from "@/config/brands/sinnova";
import { getProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { workshops } from "@/sites/sinnova/data/academy";
import { getSolution, solutions, solutionsUsing } from "@/sites/sinnova/data/solutions";
import { protocolFrom, protocolLines, protocolTotal } from "@/sites/sinnova/lib/protocol";
import { parseOrderList } from "@/sites/sinnova/lib/quick-order";

const plain = (s: string) => s.replace(/[  ]/g, " ");

describe("Sinnova solutions data", () => {
  it("has the six protocols", () => {
    expect(solutions.map((s) => s.name)).toEqual([
      "Restauration directe antérieure",
      "Restauration directe postérieure",
      "Collage de facettes",
      "Scellement couronnes & zircone",
      "Coiffage pulpaire & fonds de cavité",
      "Réparation intraorale",
    ]);
  });

  it.each(solutions.map((s) => [s.slug, s] as const))("%s only uses products sold in Morocco", (_, s) => {
    for (const step of s.steps) {
      for (const slug of [step.product, ...(step.alternatives ?? [])]) {
        expect(getProduct(slug, "ma"), `${s.slug} → ${slug}`).toBeDefined();
      }
    }
    for (const rel of s.related) expect(getSolution(rel)).toBeDefined();
  });

  it("workshops point to existing solutions", () => {
    for (const w of workshops) if (w.solution) expect(getSolution(w.solution)).toBeDefined();
  });
});

describe("protocol total", () => {
  const anterior = getSolution("restauration-directe-anterieure")!;

  it("sums the recommended products of the required steps, with quantities", () => {
    // Komet 862 (215) + Select HV Etch (250) + All-Bond Universal (1030) + 2 × PALFIQUE LX5 (400) + Komet 8862 (225)
    expect(protocolFrom(anterior)).toBe(2520);
  });

  it("follows alternatives, exclusions and optional steps", () => {
    const base = protocolTotal(protocolLines(anterior));
    const withAsteria = protocolTotal(protocolLines(anterior, { choices: { stratification: "palfique-asteria" } }));
    expect(withAsteria - base).toBe(2 * (445 - 400));
    const withFlow = protocolTotal(protocolLines(anterior, { included: ["fluide"] }));
    expect(withFlow - base).toBe(380);
    const noAdhesive = protocolTotal(protocolLines(anterior, { excluded: ["adhesion"] }));
    expect(base - noAdhesive).toBe(1030);
  });

  it("uses the discounted launch price for Choice 2", () => {
    const lines = protocolLines(getSolution("collage-de-facettes")!);
    const cement = lines.find((l) => l.product.slug === "choice-2-veneer-cement");
    expect(cement?.unitPrice).toBe(580);
  });

  it("gives Komet burs a default diameter", () => {
    const line = protocolLines(anterior).find((l) => l.product.slug === "komet-862");
    expect(line?.variant).toBeTruthy();
  });

  it("finds the solutions that use a product", () => {
    expect(solutionsUsing("theracal-lc").map((s) => s.slug)).toContain("coiffage-pulpaire-fonds-de-cavite");
  });
});

describe("quick-order parsing", () => {
  it("parses ref;qty, tabs, spaces and lines without quantity", () => {
    const lines = parseOrderList("BIS-B-46000P;3\nbis-h-33000p\t2\n801.314 4\nTKD-LX5\n\n");
    expect(lines.map((l) => [l.product?.slug, l.quantity])).toEqual([
      ["all-bond-universal", 3],
      ["theracal-lc", 2],
      ["komet-801", 4],
      ["palfique-lx5", 1],
    ]);
  });

  it("flags unknown references and invalid quantities", () => {
    const [unknown, zero, text] = parseOrderList("XYZ-000;2\nBIS-B-46000P;0\nBIS-B-46000P;deux");
    expect(unknown?.error).toBe("introuvable");
    expect(zero?.error).toBe("quantite");
    expect(text?.error).toBe("quantite");
  });
});

describe("MAD formatting", () => {
  it("formats prices in dirhams", () => {
    expect(plain(formatPrice(1030, sinnova))).toBe("1.030 MAD");
    expect(plain(formatPrice(2520, sinnova))).toBe("2.520 MAD");
  });
});

describe("Sinnova assistant keyword matching", async () => {
  const { matchReply } = await import("@/sites/sinnova/components/chatbot/answers");
  it.each([
    ["Quel est le délai de livraison à Fès ?", "livraison"],
    ["Je peux payer par chèque ?", "paiement"],
    ["Je voudrais un devis pour ma clinique", "devis"],
    ["Vous avez des formations ?", "academy"],
    ["Protocole pour coller une facette", "protocole"],
  ])("%s → %s", (text, id) => {
    expect(matchReply(text).id).toBe(id);
  });
  it("falls back when nothing matches", () => {
    expect(matchReply("bonjour xyz").id).toBe("fallback");
  });
});
