import { sinnova } from "@/config/brands/sinnova";
import { whatsappUrl } from "@/lib/whatsapp";

import { SnButtonA, SnButtonLink } from "../common/SnButton";
import { MagneticButton } from "../motion/MagneticButton";
import { RevealText } from "../motion/RevealText";
import { RibbonSvg } from "../three/RibbonSvg";

/** S12 — final call to action. */
export function FinalCta() {
  return (
    <section aria-label="Équipez votre cabinet" className="px-3 pb-3 md:px-6 md:pb-6">
      <div data-theme="dark" className="sn-grain relative overflow-hidden rounded-[36px] bg-sn-navy px-6 py-24 text-white md:px-16 md:py-32">
        <RibbonSvg className="absolute -right-24 -top-10 w-[34rem] opacity-40 md:w-[44rem]" />
        <RevealText as="h2" className="sn-display relative max-w-4xl" lines={["Équipez votre cabinet", <>avec <span className="text-sn-cyan">Sinnova.</span></>]} />
        <p className="relative mt-6 max-w-xl text-lg text-white/75">
          Un protocole, une liste de références ou une simple question : notre équipe vous répond et vous livre en {sinnova.deliveryDelay}.
        </p>
        <div className="relative mt-10 flex flex-wrap gap-3">
          <MagneticButton>
            <SnButtonLink to="/ma/catalogue" variant="cyan" size="lg">
              Commander maintenant
            </SnButtonLink>
          </MagneticButton>
          <SnButtonA href={whatsappUrl(sinnova)} variant="outline-light" size="lg" arrow={false}>
            Parler à un conseiller
          </SnButtonA>
        </div>
      </div>
    </section>
  );
}
