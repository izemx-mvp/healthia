import { CountUp } from "../motion/CountUp";
import { StaggerGrid } from "../motion/StaggerGrid";

/** S8 — four key numbers. */
export function KeyNumbers() {
  return (
    <section aria-label="Sinnova en chiffres" className="mx-auto max-w-7xl px-6 py-24">
      <StaggerGrid as="dl" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Item value={<CountUp to={500} prefix="+" />} label="références disponibles" />
        <Item value={<CountUp to={3} />} label="marques importées en direct" />
        <Item value={<span className="whitespace-nowrap">24–72h</span>} label="livraison partout au Maroc" />
        <Item value={<CountUp to={100} suffix="%" />} label="des produits traçables" />
      </StaggerGrid>
    </section>
  );
}

function Item({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="sn-card flex flex-col-reverse p-7">
      <dt className="mt-2 text-sn-ink/70">{label}</dt>
      <dd className="sn-num font-[family-name:var(--sn-font-display)] text-6xl font-black tracking-tight text-sn-navy md:text-7xl">{value}</dd>
    </div>
  );
}
