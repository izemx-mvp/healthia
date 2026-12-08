import { useEffect, useState } from "react";

import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/** Sticky tab bar (anchors) + the four information sections; the active tab follows the scroll. */
export function ProductTabs({ product }: { product: Product }) {
  const sections = [
    { id: "description", label: "Description", show: true },
    { id: "indications", label: "Indications", show: product.indications.length > 0 },
    { id: "utilisation", label: "Mode d'emploi", show: product.instructions.length > 0 },
    { id: "caracteristiques", label: "Caractéristiques", show: Object.keys(product.specs).length > 0 },
  ].filter((s) => s.show);
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  return (
    <div>
      <nav aria-label="Sections de la fiche" className="sticky top-[5.25rem] z-20 md:top-24">
        <ul className="no-scrollbar flex gap-1 overflow-x-auto rounded-full border border-sn-sand-dark bg-sn-sand/85 p-1.5 backdrop-blur-xl">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={cn("inline-flex h-10 items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors", active === s.id ? "bg-sn-navy text-white" : "text-sn-ink/70 hover:text-sn-ink")}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-10 space-y-14">
        <section id="description" className="scroll-mt-44">
          <h2 className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Description</h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-sn-ink/80">{product.description}</p>
        </section>
        {product.indications.length > 0 && (
          <section id="indications" className="scroll-mt-44">
            <h2 className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Indications</h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {product.indications.map((i) => (
                <li key={i} className="flex gap-3 rounded-[20px] bg-sn-sand-light p-4 ring-1 ring-sn-sand-dark">
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-sn-cyan" />
                  {i}
                </li>
              ))}
            </ul>
          </section>
        )}
        {product.instructions.length > 0 && (
          <section id="utilisation" className="scroll-mt-44">
            <h2 className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Mode d'emploi</h2>
            <ol className="mt-5 space-y-3">
              {product.instructions.map((i, n) => (
                <li key={i} className="flex gap-4">
                  <span className="sn-num grid size-9 shrink-0 place-items-center rounded-full bg-sn-navy text-sm font-semibold text-white">{n + 1}</span>
                  <span className="pt-1.5 text-sn-ink/80">{i}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-sn-ink/55">Résumé indicatif : référez-vous toujours au mode d'emploi du fabricant.</p>
          </section>
        )}
        {Object.keys(product.specs).length > 0 && (
          <section id="caracteristiques" className="scroll-mt-44">
            <h2 className="font-[family-name:var(--sn-font-display)] text-3xl font-black">Caractéristiques</h2>
            <dl className="mt-5 divide-y divide-sn-sand-dark overflow-hidden rounded-[24px] bg-sn-sand-light ring-1 ring-sn-sand-dark">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[14rem_1fr]">
                  <dt className="text-sm text-sn-ink/60">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </div>
  );
}
