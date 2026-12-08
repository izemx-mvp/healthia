import { ArrowRight, Check, FileText, History, Lock, Tag, Zap } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { Magnetic } from "@/components/common/Magnetic";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { ScanReveal } from "@/components/common/ScanReveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";

const FEATURES = [
  { icon: Tag, title: "Prix dentiste", text: "Vos tarifs professionnels affichés sur tout le site." },
  { icon: History, title: "Historique de commandes", text: "Retrouvez et recommandez en un clic." },
  { icon: Zap, title: "Commande rapide", text: "Panier conservé, coordonnées pré-remplies." },
  { icon: FileText, title: "Fiches techniques", text: "Les documents produits à portée de main." },
];

/** Pro account: checklist on the left, photo in a glass "device" frame with floating UI cards. */
export function ProAccountBanner() {
  const brand = useBrand();
  return (
    <section className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="pro-title">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            number="07"
            eyebrow="Espace professionnel"
            title={
              <span id="pro-title">
                Un compte pensé <span className="text-brand-gradient">pour les praticiens</span>
              </span>
            }
            description="Réservé aux chirurgiens-dentistes, cliniques, laboratoires de prothèse et étudiants en dentaire."
          />
          <RevealGroup as="ul" className="mt-10 grid gap-3 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <RevealItem as="li" key={title} className="glass-card flex gap-3 rounded-2xl p-4">
                <span className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-secondary">
                  <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                  <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-brand-accent text-white">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden />
                  </span>
                </span>
                <span>
                  <span className="block text-sm font-bold text-primary">{title}</span>
                  <span className="text-sm text-muted-foreground">{text}</span>
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Button asChild size="lg" className="h-14 px-8">
                <CountryLink to="/compte/inscription">
                  Créer mon compte pro <ArrowRight strokeWidth={1.5} />
                </CountryLink>
              </Button>
            </Magnetic>
            <CountryLink to="/compte/connexion" className="text-sm font-semibold text-brand-secondary link-underline">
              J'ai déjà un compte
            </CountryLink>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden className="animate-glow absolute -inset-10 rounded-full bg-brand-halo" />
          <ScanReveal className="relative">
            <div className="glass-card crop-marks rounded-[2rem] p-2.5">
              <div className="flex items-center gap-1.5 px-3 pb-2.5 pt-1" aria-hidden>
                <span className="size-2.5 rounded-full bg-brand-secondary/25" />
                <span className="size-2.5 rounded-full bg-brand-secondary/25" />
                <span className="size-2.5 rounded-full bg-brand-secondary/25" />
                <span className="ml-3 h-5 flex-1 rounded-full bg-brand-tint px-3 font-mono text-[10px] leading-5 text-muted-foreground">
                  {brand.name.toLowerCase()}.dz/compte
                </span>
              </div>
              <BrandImage
                slot={`${brand.id}/pro-account`}
                className="aspect-[16/10] rounded-[1.5rem]"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </ScanReveal>
          {/* Floating UI readouts (illustrative) */}
          <div aria-hidden className="glass-card animate-float-soft absolute -left-4 top-1/4 hidden rounded-2xl px-4 py-3 sm:block lg:-left-10">
            <p className="flex items-center gap-2 text-readout text-brand-secondary">
              <Lock className="size-3" strokeWidth={2} /> Prix praticien
            </p>
            <p className="mt-1 font-display text-sm font-bold text-primary">Activé sur tout le catalogue</p>
          </div>
          <div
            aria-hidden
            className="glass-card animate-float-soft absolute -bottom-6 right-4 hidden rounded-2xl px-4 py-3 sm:block"
            style={{ animationDelay: "-3s" }}
          >
            <p className="flex items-center gap-2 text-readout text-success">
              <span className="size-1.5 rounded-full bg-success" /> Commande livrée
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-primary">Livraison {brand.deliveryDelay}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
