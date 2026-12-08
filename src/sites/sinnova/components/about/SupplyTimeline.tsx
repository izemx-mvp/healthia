import { useEffect, useRef } from "react";

import type { SnMediaKey } from "../../data/media";
import { SiteImage } from "../common/SiteImage";

const steps: { title: string; text: string; image?: SnMediaKey }[] = [
  { title: "Les fabricants", text: "BISCO aux États-Unis, Tokuyama Dental au Japon, Komet en Allemagne : nous achetons directement à la source." },
  { title: "L'import maîtrisé", text: "Transport et dédouanement suivis par notre équipe, avec les documents de chaque lot." },
  { title: "Le stock à Casablanca", text: "Les produits sont contrôlés à réception et stockés localement, dans le respect des conditions de conservation." },
  { title: "La préparation", text: "Chaque commande est préparée, vérifiée et emballée le jour même ou le lendemain.", image: "about/quality" },
  { title: "La livraison", text: "Votre cabinet est livré en 24 à 72 heures, partout au Maroc, ou vous retirez au dépôt.", image: "about/delivery" },
  { title: "L'accompagnement", text: "Conseil d'utilisation par téléphone ou WhatsApp, et ateliers pratiques de la Sinnova Academy." },
];

/** About page: supply-chain timeline whose cyan line draws itself on scroll. */
export function SupplyTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.style.transform = "scaleY(1)";
      return;
    }
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-dot]"));
    let frame = 0;
    const update = () => {
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
      items.forEach((d, i) => d.toggleAttribute("data-on", p >= i / items.length));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative">
      <span aria-hidden className="absolute bottom-4 left-[11px] top-4 w-0.5 rounded-full bg-sn-sand-dark md:left-1/2 md:-translate-x-1/2">
        <span ref={fillRef} className="block size-full origin-top rounded-full bg-sn-cyan" style={{ transform: "scaleY(0)" }} />
      </span>
      <ol ref={listRef} className="space-y-14">
        {steps.map((s, i) => (
          <li key={s.title} className="relative grid pl-12 md:grid-cols-2 md:gap-16 md:pl-0">
            <span
              data-dot
              aria-hidden
              className="absolute left-0 top-1 size-6 rounded-full border-4 border-sn-sand bg-sn-sand-dark transition-colors duration-500 data-[on]:bg-sn-cyan md:left-1/2 md:-translate-x-1/2"
            />
            <div className={i % 2 === 0 ? "md:text-right" : "md:col-start-2"}>
              <p className="sn-num text-sm font-semibold text-sn-blue">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-[family-name:var(--sn-font-display)] text-3xl font-black tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sn-ink/70">{s.text}</p>
            </div>
            {s.image && (
              <SiteImage
                slot={s.image}
                sizes="(min-width: 768px) 440px, 100vw"
                className={`mt-6 aspect-[16/9] w-full rounded-[24px] md:row-start-1 md:mt-0 ${i % 2 === 0 ? "md:col-start-2" : "md:col-start-1"}`}
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
