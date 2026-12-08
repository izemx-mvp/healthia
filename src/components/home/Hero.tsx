import { ArrowRight, BadgeCheck, PackageCheck, Truck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import { Container } from "@/components/common/Container";
import { CountUp } from "@/components/common/CountUp";
import { Magnetic } from "@/components/common/Magnetic";
import { MonoLabel } from "@/components/common/MonoLabel";
import { SpotlightGrid } from "@/components/common/SpotlightGrid";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";
import { easeOut } from "@/lib/motion";

import { HeroVisual } from "./HeroVisual";

/**
 * "Laboratory of Light" hero: cursor-lit grid, cyan halos, mono readouts, huge display
 * headline, 3D ribbon on the right and a row of lab stats at the bottom.
 */
export function Hero() {
  const brand = useBrand();
  const reduce = useReducedMotion();
  // Transform-only entrance: the text stays visible in the server HTML (no LCP delay).
  const rise = (delay: number) => ({
    initial: { y: reduce ? 0 : 18 },
    animate: { y: 0 },
    transition: { duration: 0.8, delay, ease: easeOut },
  });

  const { heroEyebrow, heroTitle, heroProofs } = brand.home;
  const proofs = [BadgeCheck, PackageCheck, Truck].map((icon, i) => ({ icon, label: heroProofs[i] ?? "" }));
  const stats: { to?: number; prefix?: string; text?: string; label: string; code: string }[] = [
    { to: brand.coverage.count, label: brand.coverage.unit, code: "COUV." },
    { text: brand.deliveryDelay, label: "Délai de livraison", code: "DÉLAI" },
    { to: 3, label: "Marques internationales", code: "MARQ." },
    { to: 500, prefix: "+", label: "Références en stock", code: "STOCK" },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-enamel">
      {/* Light field */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-brand-grid opacity-40 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_72%)]" />
        <div className="animate-glow absolute -right-[10%] -top-[20%] size-[60rem] rounded-full bg-brand-halo opacity-90" />
        <div className="absolute -left-40 bottom-0 size-[36rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--brand-secondary)_14%,transparent),transparent_70%)]" />
      </div>
      <SpotlightGrid className="-z-10" />

      <Container className="relative grid items-center gap-12 pb-10 pt-12 sm:pt-16 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[1.08fr_1fr] lg:gap-4 lg:pb-14 lg:pt-10">
        <div>
          <motion.div {...rise(0)}>
            <span className="inline-flex items-center gap-3 rounded-full border border-brand-secondary/20 bg-card/80 py-1.5 pl-2 pr-4 shadow-sm backdrop-blur">
              <span className="rounded-full bg-primary px-2.5 py-0.5 text-readout text-white">DZ</span>
              <MonoLabel pulse>{heroEyebrow}</MonoLabel>
            </span>
          </motion.div>
          <motion.h1
            {...rise(0.06)}
            className="mt-7 text-balance text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-primary sm:text-7xl lg:text-[5.2rem]"
          >
            {heroTitle.lead}
            <span className="text-brand-gradient">{heroTitle.highlight}</span>
            <span className="text-brand-accent">.</span>
          </motion.h1>
          <motion.p {...rise(0.12)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Adhésifs et ciments BISCO, composites Tokuyama Dental, instruments rotatifs Komet : des
            produits authentiques, importés en direct et disponibles en stock pour les cabinets,
            cliniques et laboratoires.
          </motion.p>
          <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button asChild size="lg" className="h-14 px-8">
                <CountryLink to="/boutique">
                  Découvrir la boutique <ArrowRight strokeWidth={1.5} />
                </CountryLink>
              </Button>
            </Magnetic>
            <Button asChild size="lg" variant="outline" className="glass-card h-14 px-7">
              <CountryLink to="/compte/inscription">Créer mon compte pro</CountryLink>
            </Button>
          </motion.div>
          <motion.ul {...rise(0.24)} className="mt-8 flex flex-wrap gap-2">
            {proofs.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-brand-secondary/15 bg-card/70 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur"
              >
                <Icon className="size-3.5 text-brand-secondary" strokeWidth={1.5} aria-hidden />
                {label}
              </li>
            ))}
          </motion.ul>
        </div>
        <HeroVisual />
      </Container>

      {/* Lab stats */}
      <Container className="relative pb-12 lg:pb-16">
        <dl className="glass-card grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.code}
              className="relative border-brand-secondary/10 p-5 sm:p-6 [&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <dt className="flex items-center justify-between text-readout text-brand-secondary">
                <span>{s.code}</span>
                <span className="text-brand-secondary/50 tabular-nums">0{i + 1}</span>
              </dt>
              <dd className="mt-3 font-mono text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                {s.to !== undefined ? <CountUp to={s.to} prefix={s.prefix ?? ""} /> : s.text}
              </dd>
              <dd className="mt-1 text-sm text-muted-foreground first-letter:uppercase">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
