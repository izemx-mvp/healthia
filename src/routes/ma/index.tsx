import { createFileRoute } from "@tanstack/react-router";

import { faq } from "@/sites/sinnova/data/faq";
import { AcademyTeaser } from "@/sites/sinnova/components/home/AcademyTeaser";
import { BrandMarquee } from "@/sites/sinnova/components/home/BrandMarquee";
import { EssentialsBento } from "@/sites/sinnova/components/home/EssentialsBento";
import { FaqSection } from "@/sites/sinnova/components/home/FaqSection";
import { FinalCta } from "@/sites/sinnova/components/home/FinalCta";
import { GroupBand } from "@/sites/sinnova/components/home/GroupBand";
import { JournalTeaser } from "@/sites/sinnova/components/home/JournalTeaser";
import { HeroSection } from "@/sites/sinnova/components/home/HeroSection";
import { KeyNumbers } from "@/sites/sinnova/components/home/KeyNumbers";
import { LaunchOffer } from "@/sites/sinnova/components/home/LaunchOffer";
import { Manifesto } from "@/sites/sinnova/components/home/Manifesto";
import { QuickOrderTeaser } from "@/sites/sinnova/components/home/QuickOrderTeaser";
import { SolutionsRail } from "@/sites/sinnova/components/home/SolutionsRail";
import { ScrollRibbonLine } from "@/sites/sinnova/components/motion/ScrollRibbonLine";
import { sinnova } from "@/config/brands/sinnova";
import { snHead } from "@/sites/sinnova/lib/seo";

export const Route = createFileRoute("/ma/")({
  head: () =>
    snHead({
      title: "Sinnova | La nouvelle génération du dentaire au Maroc",
      description:
        "Sinnova importe et distribue au Maroc BISCO, Tokuyama Dental et Komet : solutions cliniques par protocole, commande rapide et livraison en 24–72h partout au Maroc.",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sinnova",
          legalName: sinnova.legalName,
          url: `${sinnova.siteUrl}/ma`,
          logo: `${sinnova.siteUrl}${sinnova.logo}`,
          telephone: sinnova.contact.phone,
          email: sinnova.contact.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: sinnova.contact.street,
            addressLocality: sinnova.contact.city,
            postalCode: sinnova.contact.postalCode,
            addressCountry: "MA",
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    }),
  component: SinnovaHome,
});

function SinnovaHome() {
  return (
    <div className="relative isolate">
      {/* The cyan S-line runs behind every sand section, from the hero to the final CTA. */}
      <ScrollRibbonLine />
      <HeroSection />
      <BrandMarquee />
      <Manifesto />
      <SolutionsRail />
      <EssentialsBento />
      <QuickOrderTeaser />
      <LaunchOffer />
      <KeyNumbers />
      <AcademyTeaser />
      <GroupBand />
      <JournalTeaser />
      <FaqSection />
      <FinalCta />
    </div>
  );
}
