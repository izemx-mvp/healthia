import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { sinnova } from "@/config/brands/sinnova";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

import { footerColumns, legalLinks } from "../../data/navigation";
import { SnButtonA } from "../common/SnButton";
import { SnLink } from "../common/SnLink";
import { NewsletterForm } from "./NewsletterForm";

/** Navy-deep footer with the giant "sinnova" wordmark. */
export function Footer() {
  const c = sinnova.contact;
  const year = new Date().getFullYear();
  return (
    <footer data-theme="dark" className="sn-grain relative overflow-hidden bg-sn-navy-deep text-white">
      <span aria-hidden className="sn-glow pointer-events-none absolute -left-40 top-0 size-[40rem] opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-24 md:pt-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="sn-eyebrow text-sn-cyan">Contact</p>
            <h2 className="sn-title mt-5 text-white">
              Parlons de votre <span className="text-sn-cyan">cabinet.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <SnButtonA href={whatsappUrl(sinnova)} variant="cyan">
                Écrire sur WhatsApp
              </SnButtonA>
              <SnButtonA href={telHref(c.phone)} variant="outline-light" arrow={false}>
                {c.phone}
              </SnButtonA>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-semibold">Les nouveautés et offres, une fois par mois.</p>
            <p className="mt-1 text-sm text-white/65">Lancements, ateliers Academy et offres réservées aux cabinets.</p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-10 border-t border-white/10 pt-12 md:grid-cols-4 lg:grid-cols-6">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold text-sn-mist">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <SnLink to={l.to} className="text-white/80 transition-colors hover:text-white">
                      {l.label}
                    </SnLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <address className="col-span-2 not-italic">
            <h3 className="text-sm font-semibold text-sn-mist">Nous trouver</h3>
            <ul className="mt-4 space-y-3 text-white/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-sn-cyan" /> {c.address}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-sn-cyan" />
                <a href={telHref(c.phone)} className="hover:text-white">{c.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-sn-cyan" />
                <a href={`mailto:${c.email}`} className="hover:text-white">{c.email}</a>
              </li>
              {c.hours.map((h) => (
                <li key={h.days} className="pl-7 text-sm text-white/60">
                  {h.days} : {h.time}
                </li>
              ))}
            </ul>
          </address>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-16 select-none text-center font-[family-name:var(--sn-font-display)] text-[clamp(5rem,24vw,22rem)] font-black leading-[0.8] tracking-[-0.06em] text-white/[0.06]"
        >
          sinnova
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} Sinnova — Groupe Healthia</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <SnLink to={l.to} className="hover:text-white">{l.label}</SnLink>
              </li>
            ))}
          </ul>
          <ul className="flex gap-2">
            {[
              { href: sinnova.socials.instagram, label: "Instagram", Icon: Instagram },
              { href: sinnova.socials.facebook, label: "Facebook", Icon: Facebook },
              { href: sinnova.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
            ].map(({ href, label, Icon }) =>
              href ? (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Sinnova sur ${label}`} className="grid size-10 place-items-center rounded-full border border-white/15 hover:bg-white/10">
                    <Icon className="size-4" />
                  </a>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </div>
    </footer>
  );
}
