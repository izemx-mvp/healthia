import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { ProductCard } from "@/components/catalog/ProductCard";
import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { MonoLabel } from "@/components/common/MonoLabel";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { getProducts } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";
import { easeOut, viewportOnce } from "@/lib/motion";

/** Night-lab promo: giant outlined percentage, light beam sweep, Choice 2 products in glass. */
export function PromoBand() {
  const brand = useBrand();
  const reduce = useReducedMotion();
  const promos = getProducts(brand.id)
    .filter((p) => p.isPromo)
    .slice(0, 3);
  const percent = Math.max(0, ...promos.map((p) => p.promoPercent ?? 0));
  const copy = brand.home.promo;
  if (promos.length === 0) return null;

  return (
    <section className="relative isolate overflow-hidden bg-night-lab py-24 text-white sm:py-32" aria-labelledby="promo-title">
      <BrandImage
        slot={`${brand.id}/promo-choice2`}
        alt=""
        sizes="100vw"
        className="absolute inset-0 -z-10 opacity-70"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-night-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      {!reduce && (
        <motion.span
          aria-hidden
          className="beam absolute inset-y-0 z-0 w-[2px]"
          style={{ background: "var(--brand-accent)" }}
          initial={{ left: "-2%", opacity: 0 }}
          whileInView={{ left: ["-2%", "102%"], opacity: [0, 1, 1, 0] }}
          viewport={viewportOnce}
          transition={{ duration: 1.8, ease: easeOut }}
        />
      )}

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:items-end">
          <div>
            <MonoLabel tone="dark" pulse>
              05 — {copy.badge}
            </MonoLabel>
            <p
              aria-hidden
              className="mt-6 font-display text-[7.5rem] font-extrabold leading-[0.8] tracking-[-0.05em] text-outline sm:text-[11rem]"
            >
              -{percent}
              <span className="text-brand-accent [-webkit-text-stroke:0]">%</span>
            </p>
            <h2 id="promo-title" className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {copy.title} <span className="sr-only">-{percent} %</span>
            </h2>
            <p className="mt-4 max-w-md text-white/70">{copy.description}</p>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 font-mono text-[11px]">
              {[
                ["REMISE", `-${percent} %`],
                ["PRODUITS", String(promos.length)],
                ["LIVRAISON", brand.deliveryDelay],
              ].map(([k, v]) => (
                <div key={k} className="bg-white/5 px-4 py-3">
                  <dt className="text-white/50">{k}</dt>
                  <dd className="mt-1 text-base font-semibold text-white tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <Button asChild variant="white" size="lg" className="mt-9 h-14 px-8">
              <CountryLink to="/promotions">
                Voir toutes les promotions <ArrowRight strokeWidth={1.5} />
              </CountryLink>
            </Button>
          </div>
          <RevealGroup className="grid gap-4 sm:grid-cols-3">
            {promos.map((p) => (
              <RevealItem key={p.slug}>
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
