import { sinnova } from "@/config/brands/sinnova";

import { SnButtonLink } from "../common/SnButton";
import { MagneticButton } from "../motion/MagneticButton";
import { RevealText } from "../motion/RevealText";
import { HeroVisual } from "../three/HeroVisual";

const stats = [
  { value: "3", label: "marques importées en direct" },
  { value: sinnova.deliveryDelay, label: "livraison partout au Maroc" },
  { value: "6", label: "protocoles cliniques prêts à commander" },
  { value: "100 %", label: "produits traçables" },
];

/** S1 — navy hero, 3D S-tooth ribbon (desktop) or SVG ribbon, headline and stats bar. */
export function HeroSection() {
  return (
    <section data-theme="dark" className="sn-grain relative isolate overflow-hidden bg-sn-navy-deep text-white">
      <span aria-hidden className="sn-glow pointer-events-none absolute -right-40 -top-40 size-[60rem] opacity-70" />
      <HeroVisual />
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-6 pb-8 pt-32 md:pt-40">
        <p className="sn-eyebrow text-sn-mist">Importateur & distributeur dentaire au Maroc</p>
        <RevealText
          as="h1"
          mode="intro"
          className="sn-display mt-6 max-w-5xl"
          lines={[
            "La nouvelle génération",
            <>
              du dentaire au <span className="text-sn-cyan">Maroc.</span>
            </>,
          ]}
        />
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
          BISCO, Tokuyama Dental et Komet, importés en direct. Commandez par protocole, recevez au cabinet en {sinnova.deliveryDelay}.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <MagneticButton>
            <SnButtonLink to="/ma/solutions" variant="cyan" size="lg">
              Explorer les solutions
            </SnButtonLink>
          </MagneticButton>
          <SnButtonLink to="/ma/commande-rapide" variant="outline-light" size="lg" arrow={false}>
            Commande rapide
          </SnButtonLink>
        </div>
        <dl className="mt-auto grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 backdrop-blur-md md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-sn-navy-deep/60 px-5 py-5 md:px-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="sn-num block font-[family-name:var(--sn-font-display)] text-3xl font-black md:text-4xl">{s.value}</span>
                <span className="mt-1 block text-sm text-white/65">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
