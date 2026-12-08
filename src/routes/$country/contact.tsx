import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/common/ContactForm";
import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { useBrand } from "@/lib/brand-context";
import { pageHead } from "@/lib/seo";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/$country/contact")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Contact",
      description:
        "Une question sur un produit, une commande ou votre compte pro ? Écrivez-nous, appelez-nous ou passez nous voir.",
      path: "/contact",
    }),
  component: ContactPage,
});

function ContactPage() {
  const brand = useBrand();
  const { contact } = brand;
  const cards = [
    { icon: Phone, title: "Téléphone", value: contact.phone, href: telHref(contact.phone) },
    {
      icon: WhatsappIcon,
      title: "WhatsApp",
      value: "Réponse rapide",
      href: whatsappUrl(brand, `Bonjour ${brand.name},`),
    },
    { icon: Mail, title: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, title: "Adresse", value: contact.address },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Nous sommes à votre écoute"
        title="Contact"
        description="Conseil produit, commande, livraison ou espace pro : notre équipe vous répond aux heures d'ouverture."
      />
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <div className="space-y-4">
          <BrandImage
            slot={`${brand.id}/contact`}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="scan-hover aspect-[16/9] rounded-[1.5rem] ring-1 ring-brand-secondary/10 shadow-brand-lg border border-white/80"
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map(({ icon: Icon, title, value, href }) => {
              const inner = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-secondary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {title}
                    </span>
                    <span className="block break-words font-semibold text-primary">{value}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-4 glass-card rounded-2xl p-4";
              return (
                <li key={title}>
                  {href ? (
                    <a
                      href={href}
                      className={`${cls} transition-shadow hover:shadow-brand`}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="glass-card rounded-2xl p-5">
            <p className="flex items-center gap-2 font-semibold text-primary">
              <Clock className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />{" "}
              Horaires d'ouverture
            </p>
            <dl className="mt-3 space-y-1.5 text-sm">
              {contact.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{h.days}</dt>
                  <dd className="font-medium tabular-nums text-primary">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="overflow-hidden glass-card rounded-2xl">
            <iframe
              title={`Plan d'accès : ${contact.address}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`}
              width="600"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0"
            />
          </div>
        </div>
      </Container>
    </>
  );
}
