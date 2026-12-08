import type { ReactNode } from "react";
import { Banknote, Clock, Landmark, Mail, MapPin, Phone, Truck } from "lucide-react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { CountryMap, useCountryMap } from "@/components/common/CountryMap";
import { MonoLabel } from "@/components/common/MonoLabel";
import { RibbonArt } from "@/components/common/RibbonArt";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TiktokIcon,
} from "@/components/common/SocialIcons";
import { manufacturers } from "@/data/manufacturers";
import { useBrand } from "@/lib/brand-context";
import { CountryLink, type CountryPath } from "@/lib/links";
import { companyNav, legalNav } from "@/lib/navigation";
import { telHref } from "@/lib/whatsapp";

const shopLinks: { label: string; to: CountryPath }[] = [
  { label: "Tous les produits", to: "/boutique" },
  { label: "Promotions", to: "/promotions" },
  { label: "Adhésifs", to: "/utilisations/adhesifs" },
  { label: "Ciments", to: "/utilisations/ciments" },
  { label: "Composites", to: "/utilisations/composites" },
  { label: "Espace pro", to: "/compte" },
];

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-readout text-brand-accent">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5 text-sm text-white/80">{children}</ul>
    </div>
  );
}

const linkCls = "link-underline hover:text-white";

export function SiteFooter() {
  const brand = useBrand();
  const { contact, socials } = brand;
  const map = useCountryMap();
  const socialLinks = [
    { href: socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: socials.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: socials.tiktok, label: "TikTok", Icon: TiktokIcon },
  ].filter((s): s is { href: string; label: string; Icon: typeof FacebookIcon } => Boolean(s.href));

  return (
    <footer className="bg-night-lab relative isolate overflow-hidden text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-night-grid [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <RibbonArt
        className="absolute -right-40 -top-24 -z-10 h-80 w-[900px] opacity-30"
        highlight={false}
      />
      <span aria-hidden className="beam absolute inset-x-0 top-0 h-px" />

      {/* Headline + glowing coverage map */}
      <Container className="relative grid gap-10 border-b border-white/10 pb-14 pt-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <MonoLabel tone="dark" pulse>
            {brand.coverage.count} {brand.coverage.unit} · {brand.deliveryDelay}
          </MonoLabel>
          <p className="mt-5 max-w-xl text-balance font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            L'excellence dentaire, livrée <span className="text-brand-gradient">{brand.coverage.phrase}</span>.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-md [&_path]:!fill-white/5 [&_path]:!stroke-brand-accent/60">
          <div aria-hidden className="absolute inset-0 rounded-full bg-brand-halo opacity-60" />
          <CountryMap title={map.title} className="relative drop-shadow-[0_0_24px_rgba(26,182,232,0.35)]" />
        </div>
      </Container>

      <Container className="relative pb-8 pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <span className="inline-flex rounded-2xl bg-white px-4 py-3">
              <BrandLogo className="h-9" />
            </span>
            <p className="mt-5 max-w-sm text-sm text-white/80">{brand.description}</p>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${brand.name} sur ${label}`}
                  className="glass-night inline-flex size-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <Column title="Boutique">
              {shopLinks.map((l) => (
                <li key={l.label}>
                  <CountryLink to={l.to} className={linkCls}>
                    {l.label}
                  </CountryLink>
                </li>
              ))}
            </Column>
            <Column title="Marques">
              {manufacturers.map((m) => (
                <li key={m.slug}>
                  <CountryLink to={`/marques/${m.slug}`} className={linkCls}>
                    {m.name}
                  </CountryLink>
                </li>
              ))}
              <li>
                <CountryLink to="/marques" className={linkCls}>
                  Toutes les marques
                </CountryLink>
              </li>
            </Column>
            <Column title="Entreprise">
              {companyNav.map((l) => (
                <li key={l.label}>
                  <CountryLink to={l.to} className={linkCls}>
                    {l.label}
                  </CountryLink>
                </li>
              ))}
              <li>
                <CountryLink to="/contact" className={linkCls}>
                  Contact
                </CountryLink>
              </li>
            </Column>
            <Column title="Contact">
              <li className="flex gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-brand-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-brand-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <a href={telHref(contact.phone)} className={`${linkCls} tabular-nums`}>
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-brand-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <a href={`mailto:${contact.email}`} className={linkCls}>
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-brand-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span>{contact.hours.map((h) => `${h.days} : ${h.time}`).join(" · ")}</span>
              </li>
            </Column>
          </div>
        </div>

        <ul className="mt-14 flex flex-wrap gap-2.5 text-xs" aria-label="Livraison et paiement">
          <li className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-2">
            <Truck className="size-3.5 text-brand-accent" strokeWidth={1.5} aria-hidden />
            {brand.deliveryText}
          </li>
          {brand.paymentMethods.map((p) => (
            <li
              key={p.id}
              className="glass-night inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[11px]"
            >
              {p.id === "cod" ? (
                <Banknote className="size-3.5 text-brand-accent" strokeWidth={1.5} aria-hidden />
              ) : (
                <Landmark className="size-3.5 text-brand-accent" strokeWidth={1.5} aria-hidden />
              )}
              {p.label}
            </li>
          ))}
        </ul>

        <p
          aria-hidden
          className="mt-14 select-none text-center font-display text-[18vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] lg:text-[12.5rem]"
        >
          {brand.name.toUpperCase()}
        </p>
        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>{brand.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalNav.map((l) => (
              <li key={l.label}>
                <CountryLink to={l.to} className={linkCls}>
                  {l.label}
                </CountryLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
