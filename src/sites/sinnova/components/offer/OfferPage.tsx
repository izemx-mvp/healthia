import { getProductsBySlugs } from "@/lib/catalog";

import { getSolution } from "../../data/solutions";
import { ProductCard } from "../catalog/ProductCard";
import { PageHero } from "../common/PageHero";
import { SnButtonLink } from "../common/SnButton";
import { choiceSlugs } from "../home/LaunchOffer";
import { StaggerGrid } from "../motion/StaggerGrid";
import { SolutionCard } from "../solutions/SolutionCard";

const steps = [
  { n: "01", title: "Essayez", text: "Les pâtes d'essai hydrosolubles reproduisent la teinte finale : validez-la avec le patient avant le collage." },
  { n: "02", title: "Collez", text: "Le ciment photopolymérisable se travaille sans précipitation et se nettoie facilement avant la polymérisation." },
  { n: "03", title: "Équipez-vous", text: "Le coffret complet réunit pâtes, ciments et accessoires pour démarrer le protocole facettes." },
];

/** /ma/offre-de-lancement — Choice™ 2 range at -30 %. */
export function OfferPage() {
  const products = getProductsBySlugs(choiceSlugs, "ma");
  const facettes = getSolution("collage-de-facettes");
  return (
    <>
      <PageHero
        dark
        eyebrow="Offre de lancement — gamme Choice™ 2"
        crumbs={[{ label: "Offre de lancement" }]}
        lines={[<span key="a"><span className="sn-outline text-sn-cyan">-30 %</span> sur Choice™ 2.</span>, "Le collage de facettes simplifié."]}
        intro="Pour le lancement de Sinnova, la gamme Choice™ 2 de BISCO est remisée de 30 %, dans la limite des stocks disponibles."
        image="offer"
      >
        <div className="mt-10">
          <SnButtonLink to="/ma/solutions/collage-de-facettes" variant="cyan" size="lg">
            Voir le protocole facettes
          </SnButtonLink>
        </div>
      </PageHero>
      <section aria-label="Produits en offre" className="mx-auto max-w-7xl px-6 py-24">
        <StaggerGrid className="grid gap-4 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </StaggerGrid>
      </section>
      <section aria-label="Pourquoi Choice 2" className="mx-auto max-w-7xl px-6 pb-24">
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="sn-card p-7">
              <span className="sn-num font-[family-name:var(--sn-font-display)] text-5xl font-black text-sn-navy/15">{s.n}</span>
              <h2 className="mt-4 font-[family-name:var(--sn-font-display)] text-2xl font-black">{s.title}</h2>
              <p className="mt-2 text-sn-ink/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      {facettes && (
        <section aria-label="Protocole associé" className="mx-auto max-w-3xl px-6 pb-28">
          <SolutionCard solution={facettes} />
        </section>
      )}
      <p className="mx-auto max-w-7xl px-6 pb-16 text-sm text-sn-ink/55">
        Remise appliquée automatiquement sur les prix affichés. Offre valable dans la limite des stocks disponibles.
      </p>
    </>
  );
}
