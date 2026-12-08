import { ArrowUpRight } from "lucide-react";

import { megaFeatured } from "../../data/navigation";
import { solutions } from "../../data/solutions";
import { mad } from "../common/Price";
import { SnLink } from "../common/SnLink";
import { protocolFrom } from "../../lib/protocol";
import { SolutionGlyph } from "../solutions/SolutionGlyph";

/** Solutions mega panel: six procedure tiles and the featured Choice 2 card. */
export function MegaPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid gap-3 p-3 lg:grid-cols-12">
      <ul className="grid gap-2 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
        {solutions.map((s) => (
          <li key={s.slug}>
            <SnLink
              to={`/ma/solutions/${s.slug}`}
              onClick={onNavigate}
              className="group flex h-full flex-col gap-3 rounded-[22px] border border-sn-sand-dark bg-sn-sand-light p-4 transition-colors hover:border-sn-navy/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan"
            >
              <SolutionGlyph motif={s.motif} className="size-10 text-sn-navy" />
              <span className="font-[family-name:var(--sn-font-display)] text-lg font-extrabold leading-tight text-sn-ink">
                {s.name}
              </span>
              <span className="sn-num mt-auto text-sm text-sn-ink/65">à partir de {mad(protocolFrom(s))}</span>
            </SnLink>
          </li>
        ))}
      </ul>
      <SnLink
        to={megaFeatured.to}
        onClick={onNavigate}
        className="sn-grain group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-[26px] bg-sn-navy-deep p-6 text-white lg:col-span-4"
      >
        <span aria-hidden className="sn-glow absolute -right-16 -top-16 size-72" />
        <span className="sn-eyebrow relative text-sn-cyan">{megaFeatured.eyebrow}</span>
        <span className="relative mt-3 font-[family-name:var(--sn-font-display)] text-2xl font-black leading-tight">
          {megaFeatured.title}
        </span>
        <span className="relative mt-2 text-sm text-white/75">{megaFeatured.text}</span>
        <span className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-sn-cyan">
          Voir le protocole
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </SnLink>
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 lg:col-span-12">
        <p className="text-sm text-sn-ink/65">Chaque protocole liste les produits étape par étape, avec des alternatives.</p>
        <SnLink to="/ma/solutions" onClick={onNavigate} className="text-sm font-semibold text-sn-navy underline-offset-4 hover:underline">
          Toutes les solutions
        </SnLink>
      </div>
    </div>
  );
}
