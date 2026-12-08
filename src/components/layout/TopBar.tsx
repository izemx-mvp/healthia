import { Phone } from "lucide-react";

import { Container } from "@/components/common/Container";
import { DataTicker } from "@/components/common/DataTicker";
import { useBrand } from "@/lib/brand-context";
import { telHref } from "@/lib/whatsapp";

/** Midnight readout bar: an infinite ticker of mono "lab readouts" + phone on desktop. */
export function TopBar() {
  const brand = useBrand();
  const city = brand.contact.city.split(",").pop()?.trim() ?? brand.contact.city;
  const items = [
    `Livraison ${brand.deliveryDelay} · ${brand.coverage.count} ${brand.coverage.unit}`,
    "Importateur officiel BISCO · Tokuyama Dental · Komet",
    "Lots tracés · Dates de péremption suivies",
    `Stock permanent à ${city}`,
    "Prix professionnels réservés aux praticiens inscrits",
    ...brand.paymentMethods.map((p) => p.label),
  ];

  return (
    <div className="relative bg-midnight text-white/80">
      <Container className="flex h-9 items-center gap-6">
        <DataTicker items={items} className="flex-1" />
        <a
          href={telHref(brand.contact.phone)}
          className="hidden shrink-0 items-center gap-2 border-l border-white/15 pl-6 text-readout text-white tabular-nums hover:text-brand-accent md:flex"
        >
          <Phone className="size-3.5 text-brand-accent" strokeWidth={1.5} aria-hidden />
          {brand.contact.phone}
        </a>
      </Container>
      <span aria-hidden className="beam absolute inset-x-0 bottom-0 h-px opacity-60" />
    </div>
  );
}
