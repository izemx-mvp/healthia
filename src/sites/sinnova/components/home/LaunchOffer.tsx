import { getProductsBySlugs } from "@/lib/catalog";

import { Price } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnButtonLink } from "../common/SnButton";
import { SiteImage } from "../common/SiteImage";
import { SnLink } from "../common/SnLink";
import { RevealText } from "../motion/RevealText";

export const choiceSlugs = ["choice-2-veneer-cement", "choice-2-try-in-paste-kit", "choice-2-starter-kit"];

/** S7 — "-30%" launch offer on the Choice™ 2 range. */
export function LaunchOffer() {
  const products = getProductsBySlugs(choiceSlugs, "ma");
  return (
    <section data-theme="dark" aria-label="Offre de lancement Choice 2" className="sn-grain relative overflow-hidden bg-sn-navy-deep text-white">
      <SiteImage slot="offer" alt="" sizes="100vw" className="absolute inset-0 rounded-none opacity-50 lg:opacity-90" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-sn-navy-deep via-sn-navy-deep/70 to-sn-navy-deep/10" />
      <span aria-hidden className="sn-glow pointer-events-none absolute left-1/4 top-1/2 size-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-50" />
      {/* grid-cols-1 = minmax(0, 1fr): the column never grows past the screen on mobile. */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-20 sm:px-6 md:gap-12 md:py-36 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-6">
          <p className="sn-eyebrow text-sn-cyan">Offre de lancement — gamme Choice™ 2</p>
          <p aria-hidden className="mt-4 font-[family-name:var(--sn-font-display)] text-[clamp(5.5rem,26vw,18rem)] font-black leading-[0.8] tracking-[-0.06em]">
            <span className="sn-outline text-sn-cyan">-30</span>
            <span className="text-sn-cyan">%</span>
          </p>
          <RevealText
            as="h2"
            className="sn-title mt-6 text-balance max-sm:text-[2.15rem] max-sm:leading-[1]"
            lines={["Le collage de facettes,", "au prix de lancement."]}
          />
          <p className="mt-5 max-w-lg text-base text-white/75 sm:mt-6 sm:text-lg">
            Ciment photopolymérisable, pâtes d'essai et coffret complet : 30 % de remise sur la gamme Choice™ 2 de BISCO, dans la limite des stocks.
          </p>
          <SnButtonLink to="/ma/offre-de-lancement" variant="cyan" size="lg" className="mt-8 sm:mt-10">
            Voir l'offre
          </SnButtonLink>
        </div>
        <ul className="grid min-w-0 grid-cols-1 gap-3 self-end lg:col-span-5 lg:col-start-8">
          {products.map((p) => (
            <li key={p.slug} className="sn-glass group relative flex min-w-0 items-center gap-3 p-3 sm:gap-4 sm:pr-5" data-cursor="view">
              <ProductVisual product={p} tone="navy" className="size-16 shrink-0 rounded-[18px] sm:size-20 sm:rounded-[20px]" />
              <div className="min-w-0 flex-1">
                <SnLink to={`/ma/produit/${p.slug}`} className="block font-semibold leading-snug after:absolute after:inset-0 after:rounded-[30px] sm:truncate">
                  {p.name}
                </SnLink>
                <p className="truncate text-sm text-white/60">{p.packaging}</p>
                {/* Mobile: price under the name, so nothing is pushed off screen. */}
                <Price product={p} className="mt-1 sm:hidden [&>span:first-child]:text-white [&>span:last-child]:text-white/50" />
              </div>
              <Price product={p} className="hidden shrink-0 flex-col items-end sm:inline-flex [&>span:first-child]:text-white [&>span:last-child]:text-white/50" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
