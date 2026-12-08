import { createFileRoute } from "@tanstack/react-router";

import { RibbonDivider } from "@/components/common/RibbonDivider";
import { BrandIntro } from "@/components/home/BrandIntro";
import { BrandStrip } from "@/components/home/BrandStrip";
import { EventsTeaser } from "@/components/home/EventsTeaser";
import { FinalCta } from "@/components/home/FinalCta";
import { GroupBanner } from "@/components/home/GroupBanner";
import { Hero } from "@/components/home/Hero";
import { MiniRange } from "@/components/home/MiniRange";
import { NewArrivals } from "@/components/home/NewArrivals";
import { ProAccountBanner } from "@/components/home/ProAccountBanner";
import { PromoBand } from "@/components/home/PromoBand";
import { SupplyStory } from "@/components/home/SupplyStory";
import { UsesGrid } from "@/components/home/UsesGrid";
import { WhyHealthia } from "@/components/home/WhyHealthia";
import { getBrandOrDefault } from "@/config/brands";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/")({
  head: ({ params }) => {
    const brand = getBrandOrDefault(params.country);
    return pageHead(params.country, {
      title: `${brand.name} | Produits dentaires professionnels BISCO, Tokuyama, Komet`,
      description: `${brand.legalName}, importateur officiel de produits dentaires : adhésifs et ciments BISCO, composites Tokuyama, fraises Komet. ${brand.deliveryText}.`,
    });
  },
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      {/* Brand-specific blocks render only when their brand config section exists. */}
      <BrandIntro />
      <BrandStrip />
      <UsesGrid />
      <NewArrivals />
      <SupplyStory />
      <PromoBand />
      <WhyHealthia />
      <RibbonDivider />
      <GroupBanner />
      <ProAccountBanner />
      <MiniRange />
      <EventsTeaser />
      <FinalCta />
    </>
  );
}
