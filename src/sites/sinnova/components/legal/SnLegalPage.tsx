import { useEffect, useState } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { getLegal, type LegalPageId } from "@/data/legal";
import { cn } from "@/lib/utils";

import { PageHero } from "../common/PageHero";

/** Legal pages: sticky table of contents (active section highlighted) + numbered sections. */
export function SnLegalPage({ page }: { page: LegalPageId }) {
  const doc = getLegal(sinnova, page);
  const [active, setActive] = useState(doc.sections[0]?.id);

  useEffect(() => {
    const els = doc.sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (v) setActive(v.target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [doc.sections]);

  return (
    <>
      <PageHero eyebrow={`Mis à jour le ${doc.updated}`} crumbs={[{ label: doc.title }]} lines={[doc.title]} intro={doc.intro} />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-28 lg:grid-cols-12">
        <nav aria-label="Sommaire" className="lg:col-span-4">
          <ol className="sn-card space-y-1 p-3 lg:sticky lg:top-28">
            {doc.sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn("flex gap-3 rounded-2xl px-3 py-2 text-sm transition-colors", active === s.id ? "bg-sn-navy text-white" : "text-sn-ink/70 hover:bg-sn-sand-dark/60")}
                >
                  <span className="sn-num opacity-60">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="space-y-12 lg:col-span-8">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-32">
              <h2 className="font-[family-name:var(--sn-font-display)] text-2xl font-black md:text-3xl">
                <span className="sn-num mr-3 text-sn-blue">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-4 space-y-3 leading-relaxed text-sn-ink/80 [&_a]:text-sn-navy [&_a]:underline [&_li]:ml-5 [&_li]:list-disc">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
