import { Headset, PackageCheck, ScanLine, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useState } from "react";

import { Container } from "@/components/common/Container";
import { CountUp } from "@/components/common/CountUp";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useBrand } from "@/lib/brand-context";
import { cn } from "@/lib/utils";

/** Illustrative traceability readout (sample lot, clearly labelled as an example). */
const SAMPLE_LOTS = [
  { product: "TheraCal LC", lot: "LOT 2408-117", exp: "2027-08", origin: "US" },
  { product: "PALFIQUE LX5", lot: "LOT 2411-032", exp: "2027-11", origin: "JP" },
  { product: "Komet 856", lot: "LOT 2409-554", exp: "—", origin: "DE" },
];

function TraceReadout() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % SAMPLE_LOTS.length), 2600);
    return () => window.clearInterval(id);
  }, []);
  const lot = SAMPLE_LOTS[i]!;
  return (
    <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 font-mono text-[11px] text-white/80">
      <span aria-hidden className="beam absolute inset-x-0 top-0 h-px animate-[scan-y_2.6s_linear_infinite] motion-reduce:hidden" />
      <p className="flex items-center justify-between text-white/50">
        <span>CONTRÔLE À RÉCEPTION</span>
        <span className="flex items-center gap-1.5 text-success">
          <span className="size-1.5 rounded-full bg-success" aria-hidden /> CONFORME
        </span>
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2" aria-live="polite">
        <dt className="text-white/50">PRODUIT</dt>
        <dd className="text-right text-white">{lot.product}</dd>
        <dt className="text-white/50">N° DE LOT</dt>
        <dd className="text-right text-white">{lot.lot}</dd>
        <dt className="text-white/50">PÉREMPTION</dt>
        <dd className="text-right text-white">{lot.exp}</dd>
        <dt className="text-white/50">ORIGINE</dt>
        <dd className="text-right text-white">{lot.origin}</dd>
      </dl>
      <p className="mt-3 text-[10px] text-white/40">Exemple illustratif de suivi de lot</p>
    </div>
  );
}

/** Bento of reasons: one large night-lab card with a live traceability readout + 3 glass cards. */
export function WhyHealthia() {
  const brand = useBrand();
  const city = brand.contact.city.split(",").pop()?.trim();

  const cards = [
    {
      icon: PackageCheck,
      figure: <CountUp to={500} prefix="+" />,
      title: "Références en stock",
      text: `Un stock permanent à ${city} pour des expéditions immédiates.`,
    },
    {
      icon: Truck,
      figure: <CountUp to={brand.coverage.count} />,
      title: `${brand.coverage.unit.charAt(0).toUpperCase()}${brand.coverage.unit.slice(1)} livrées en ${brand.deliveryDelay}`,
      text: `Livraison ${brand.deliveryShort}, paiement à la livraison possible.`,
    },
    {
      icon: Headset,
      figure: "Conseil",
      title: "Des spécialistes à l'écoute",
      text: "Choix du produit, protocole, compatibilités : une équipe formée vous répond.",
    },
  ];

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="why-title">
      <Container>
        <SectionHeader
          number="06"
          eyebrow={`Pourquoi ${brand.name}`}
          title={
            <span id="why-title">
              La fiabilité d'un <span className="text-brand-gradient">importateur spécialisé</span>
            </span>
          }
        />
        <RevealGroup className="mt-14 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          <RevealItem className="lg:row-span-2">
            <article className="bg-night-lab relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 text-white sm:p-8">
              <div aria-hidden className="absolute inset-0 bg-night-grid opacity-60" />
              <div className="relative flex flex-1 flex-col">
                <span className="flex items-center justify-between">
                  <ShieldCheck className="size-7 text-brand-accent" strokeWidth={1.5} aria-hidden />
                  <span className="text-readout text-white/50">01</span>
                </span>
                <p className="mt-8 font-mono text-6xl font-semibold tracking-tight">
                  <CountUp to={100} suffix=" %" />
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold">Produits authentiques et traçables</h3>
                <p className="mt-3 text-sm text-white/70">
                  Importés en direct des fabricants, avec suivi des lots et des dates de péremption.
                </p>
                <div className="mt-auto">
                  <TraceReadout />
                </div>
              </div>
            </article>
          </RevealItem>
          {cards.map(({ icon: Icon, figure, title, text }, i) => (
            <RevealItem key={title} className={cn(i === 2 && "lg:col-span-2")}>
              <article className="glass-card group relative h-full overflow-hidden rounded-[1.75rem] p-7">
                <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-brand-halo opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <span className="relative flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="text-readout text-brand-secondary/60">0{i + 2}</span>
                </span>
                <p className="relative mt-6 font-mono text-5xl font-semibold tracking-tight text-primary">{figure}</p>
                <h3 className="relative mt-2 font-display text-lg font-bold text-primary">{title}</h3>
                <p className="relative mt-2 max-w-md text-sm text-muted-foreground">{text}</p>
                <div className="relative mt-6 flex items-center gap-3">
                  <ScanLine className="size-4 text-brand-accent" strokeWidth={1.5} aria-hidden />
                  <div className="h-2 flex-1 bg-ruler opacity-60" aria-hidden />
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
