import { ArrowUpRight } from "lucide-react";

import { sinnova } from "@/config/brands/sinnova";

/** S10 — group band: Sinnova is part of the Healthia group (link to /dz). */
export function GroupBand() {
  const g = sinnova.group;
  if (!g) return null;
  return (
    <section aria-label={g.eyebrow} className="mx-auto max-w-7xl px-6 py-10">
      <a
        href="/dz"
        className="group relative flex flex-col gap-6 overflow-hidden rounded-[32px] border border-sn-sand-dark bg-sn-sand-light p-8 transition-colors hover:bg-white md:flex-row md:items-center md:p-10"
      >
        <span aria-hidden className="sn-ribbon-bg absolute inset-y-0 left-0 w-1.5" />
        <div className="flex-1">
          <p className="sn-eyebrow text-sn-navy">{g.eyebrow}</p>
          <h2 className="mt-3 font-[family-name:var(--sn-font-display)] text-3xl font-black leading-tight tracking-tight md:text-4xl">{g.title}</h2>
          <p className="mt-3 max-w-3xl text-sn-ink/70">{g.text}</p>
        </div>
        <span className="inline-flex items-center gap-2 font-semibold text-sn-navy">
          {g.linkLabel}
          <span className="grid size-11 place-items-center rounded-full bg-sn-navy text-white transition-transform group-hover:rotate-45">
            <ArrowUpRight className="size-5" />
          </span>
        </span>
      </a>
    </section>
  );
}
