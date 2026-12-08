import { Phone } from "lucide-react";

import { Container } from "@/components/common/Container";
import { MonoLabel } from "@/components/common/MonoLabel";
import { Reveal } from "@/components/common/Reveal";
import { RibbonArt } from "@/components/common/RibbonArt";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

/** Night-lab closing call to action with the glowing ribbon. */
export function FinalCta() {
  const brand = useBrand();
  return (
    <section className="py-16 sm:py-24" aria-labelledby="cta-title">
      <Container>
        <Reveal className="bg-night-lab relative isolate overflow-hidden rounded-[2.25rem] px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <div aria-hidden className="absolute inset-0 -z-10 bg-night-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <RibbonArt className="absolute -bottom-24 left-1/2 -z-10 h-72 w-[1000px] -translate-x-1/2 opacity-60" />
          <div aria-hidden className="animate-glow absolute left-1/2 top-0 -z-10 size-[30rem] -translate-x-1/2 rounded-full bg-brand-halo" />
          <MonoLabel tone="dark" pulse>
            10 — Conseil · Réponse rapide
          </MonoLabel>
          <h2
            id="cta-title"
            className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl"
          >
            Besoin d'un <span className="text-brand-gradient">conseil produit</span> ?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-white/70">
            Protocole, compatibilité, choix d'une teinte ou d'une fraise : nos spécialistes vous répondent.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="white" className="h-14 px-8">
              <a
                href={whatsappUrl(brand, `Bonjour ${brand.name}, j'aimerais un conseil sur un produit.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappIcon className="size-4" /> Écrire sur WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass-night h-14 border-white/20 bg-transparent px-8 text-white hover:bg-white/10">
              <a href={telHref(brand.contact.phone)} className="font-mono">
                <Phone strokeWidth={1.5} /> {brand.contact.phone}
              </a>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
