import { createFileRoute } from "@tanstack/react-router";

import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { EventCard } from "@/components/common/EventCard";
import { EventSignupDialog } from "@/components/common/EventSignupDialog";
import { PageHero } from "@/components/common/PageHero";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { getEvents } from "@/data/events";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$country/evenements")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Événements et formations",
      description:
        "Ateliers pratiques, formations et congrès : retrouvez nos spécialistes et prenez en main les produits BISCO, Tokuyama et Komet.",
      path: "/evenements",
    }),
  component: EventsPage,
});

function EventsPage() {
  const brand = useBrand();
  const events = getEvents(brand.id);
  return (
    <>
      <PageHero
        crumbs={[{ label: "Événements" }]}
        eyebrow="Ateliers, formations, congrès"
        title="Événements et formations"
        description="Des rendez-vous pratiques pour maîtriser les protocoles et échanger avec nos spécialistes. L'inscription est gratuite, dans la limite des places disponibles."
        aside={
          <BrandImage
            slot={`${brand.id}/events`}
            priority
            sizes="352px"
            className="hidden aspect-[16/10] w-[22rem] rounded-[1.75rem] lg:block ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80"
          />
        }
      />
      <Container className="py-12 sm:py-16">
        <RevealGroup className="grid gap-5 lg:grid-cols-2">
          {events.map((e) => (
            <RevealItem key={e.id}>
              <EventCard event={e} detailed action={<EventSignupDialog event={e} />} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </>
  );
}
