import { MapPin } from "lucide-react";

import { formatDate } from "@/lib/format";

import { workshops } from "../../data/academy";
import { SectionHeading } from "../common/SectionHeading";
import { SiteImage } from "../common/SiteImage";
import { SnButtonLink } from "../common/SnButton";
import { ParallaxImage } from "../motion/ParallaxImage";

/** S9 — Sinnova Academy: hands-on workshops in Casablanca and Rabat. */
export function AcademyTeaser() {
  const next = workshops.slice(0, 2);
  return (
    <section aria-label="Sinnova Academy" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12 lg:items-center">
      <ParallaxImage className="aspect-[4/5] rounded-[32px] lg:col-span-5">
        <SiteImage slot="academy/academy" sizes="(min-width: 1024px) 480px, 100vw" className="size-full rounded-[32px]" position="45% 50%" />
      </ParallaxImage>
      <div className="lg:col-span-6 lg:col-start-7">
        <SectionHeading
          eyebrow="Sinnova Academy"
          lines={["Apprendre le geste,", <span key="b" className="text-sn-blue">pas seulement le produit.</span>]}
          intro="Des ateliers pratiques en petits groupes à Casablanca et à Rabat, sur modèles, autour des protocoles que vous utilisez chaque jour."
        />
        <ul className="mt-10 space-y-3">
          {next.map((w) => (
            <li key={w.id} className="sn-card flex items-center gap-5 p-4 pr-6">
              <div className="grid size-16 shrink-0 place-items-center rounded-[20px] bg-sn-navy text-center text-white">
                <span className="sn-num block text-2xl font-black leading-none">{formatDate(w.date, "fr-MA", { day: "2-digit" })}</span>
                <span className="block text-[0.7rem] uppercase tracking-wider text-sn-cyan">{formatDate(w.date, "fr-MA", { month: "short" })}</span>
              </div>
              <div className="min-w-0">
                <p className="font-semibold leading-snug">{w.title}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-sn-ink/60">
                  <MapPin className="size-3.5" /> {w.city} · {w.format}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <SnButtonLink to="/ma/academy" className="mt-8">
          Voir le programme
        </SnButtonLink>
      </div>
    </section>
  );
}
