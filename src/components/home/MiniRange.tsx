import { ProductCard } from "@/components/catalog/ProductCard";
import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { MonoLabel } from "@/components/common/MonoLabel";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { ScanReveal } from "@/components/common/ScanReveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useBrand } from "@/lib/brand-context";
import { getProducts } from "@/lib/catalog";

export function MiniRange() {
  const brand = useBrand();
  const minis = getProducts(brand.id)
    .filter((p) => p.isMini)
    .sort((a, b) => b.featured - a.featured)
    .slice(0, 4);
  if (minis.length === 0) return null;

  return (
    <section className="relative bg-brand-tint py-24 sm:py-32" aria-labelledby="mini-title">
      <div aria-hidden className="absolute inset-0 bg-brand-grid opacity-40" />
      <Container className="relative">
        <SectionHeader
          number="08"
          eyebrow="Formats Mini"
          title={
            <span id="mini-title">
              Essayez un produit, <span className="text-brand-gradient">sans format complet</span>
            </span>
          }
          description="TheraCal LC, TheraCem Ca, Z-Prime Plus et d'autres références BISCO existent en petit conditionnement : même formulation, coût réduit."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.45fr]">
          <ScanReveal className="glass-card relative overflow-hidden rounded-[2rem] p-2">
            <BrandImage
              slot={`${brand.id}/mini-range`}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/3] rounded-[1.6rem] bg-studio lg:aspect-auto lg:h-full"
            />
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-2xl bg-midnight/80 p-4 text-white backdrop-blur">
              <div>
                <MonoLabel tone="dark">Format Mini</MonoLabel>
                <p className="mt-1 font-display text-lg font-extrabold">Même formulation, coût réduit</p>
              </div>
              <span className="font-mono text-3xl font-semibold text-brand-accent tabular-nums">{minis.length}+</span>
            </div>
          </ScanReveal>
          <RevealGroup className="grid grid-cols-2 gap-3 sm:gap-5">
            {minis.map((p) => (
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
