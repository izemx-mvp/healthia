import { Layers, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useRef } from "react";

import { StaggerGrid } from "../motion/StaggerGrid";

const text =
  "Sinnova, c'est l'esprit de Sinn et l'élan de l'innovation. Nous importons en direct des fabricants qui font référence, nous les organisons par protocole clinique, et nous les livrons vite à chaque cabinet du Maroc.";

const values = [
  { Icon: ShieldCheck, title: "Authentique", text: "Import direct des fabricants, lots identifiés et traçables jusqu'à votre cabinet." },
  { Icon: Layers, title: "Par protocole", text: "Chaque produit a sa place dans une étape clinique, avec des alternatives et des conseils." },
  { Icon: Truck, title: "Proche", text: "Livraison en 24–72h partout au Maroc, conseil par téléphone et WhatsApp, ateliers Academy." },
];

/** S3 — "Sinn + Innovation." manifesto: words light up one by one as you scroll. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    let frame = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => (w.style.opacity = i < lit ? "1" : "0.18"));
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
      words.forEach((w) => (w.style.opacity = ""));
    };
  }, []);

  return (
    <section aria-labelledby="sn-manifesto" className="mx-auto max-w-7xl px-6 py-28 md:py-40">
      <p className="sn-eyebrow text-sn-navy">Manifeste</p>
      <h2 id="sn-manifesto" className="sn-display mt-6 text-sn-navy">
        Sinn <span className="text-sn-cyan">+</span> <span className="sn-outline">Innovation.</span>
      </h2>
      <p ref={ref} className="mt-12 max-w-5xl font-[family-name:var(--sn-font-display)] text-3xl font-extrabold leading-[1.15] tracking-tight text-sn-ink md:text-5xl">
        {text.split(" ").map((w, i) => (
          <span key={i} data-word className="transition-opacity duration-300">
            {w}{" "}
          </span>
        ))}
      </p>
      <StaggerGrid className="mt-16 grid gap-4 md:grid-cols-3">
        {values.map(({ Icon, title, text: t }) => (
          <div key={title} className="sn-card p-7">
            <span className="grid size-12 place-items-center rounded-full bg-sn-navy text-sn-cyan">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-6 font-[family-name:var(--sn-font-display)] text-2xl font-black">{title}</h3>
            <p className="mt-2 text-sn-ink/70">{t}</p>
          </div>
        ))}
      </StaggerGrid>
    </section>
  );
}
