import { ArrowRight } from "lucide-react";

import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { EventCard } from "@/components/common/EventCard";
import { RevealGroup, RevealItem } from "@/components/common/Reveal";
import { ScanReveal } from "@/components/common/ScanReveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Button } from "@/components/ui/button";
import { getEvents } from "@/data/events";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";

export function EventsTeaser() {
  const brand = useBrand();
  const events = getEvents(brand.id).slice(0, 2);
  if (events.length === 0) return null;

  return (
    <section className="relative bg-brand-tint py-24 sm:py-32" aria-labelledby="events-title">
      <Container>
        <SectionHeader
          number="09"
          eyebrow="Événements & formations"
          title={
            <span id="events-title">
              Rencontrons-nous, <span className="text-brand-gradient">en pratique</span>
            </span>
          }
          description="Ateliers pratiques, formations et présence sur les congrès : prenez en main nos produits avec nos spécialistes."
          action={
            <Button asChild variant="outline">
              <CountryLink to="/evenements">
                Tous les événements <ArrowRight strokeWidth={1.5} />
              </CountryLink>
            </Button>
          }
        />
        <RevealGroup className="mt-12 grid gap-5 lg:grid-cols-3">
          <RevealItem>
            <ScanReveal className="glass-card h-full overflow-hidden rounded-[1.75rem] p-2">
              <BrandImage
                slot={`${brand.id}/events`}
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="aspect-[16/9] rounded-[1.4rem] lg:aspect-auto lg:h-full lg:min-h-72"
              />
            </ScanReveal>
          </RevealItem>
          {events.map((e) => (
            <RevealItem key={e.id}>
              <EventCard
                event={e}
                action={
                  <CountryLink
                    to="/evenements"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-secondary link-underline"
                  >
                    S'inscrire <ArrowRight className="size-4" strokeWidth={1.5} aria-hidden />
                  </CountryLink>
                }
              />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
