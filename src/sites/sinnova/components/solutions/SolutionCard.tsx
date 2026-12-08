import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { solutionMediaKey } from "../../data/media";
import { disciplines, type Solution } from "../../data/solutions";
import { protocolFrom } from "../../lib/protocol";
import { mad } from "../common/Price";
import { SiteImage } from "../common/SiteImage";
import { SnLink } from "../common/SnLink";
import { SolutionGlyph } from "./SolutionGlyph";

/** Solution card: glyph, discipline, name, tagline, step count and "à partir de … MAD". */
export function SolutionCard({ solution, index, dark = false, className }: { solution: Solution; index?: number; dark?: boolean; className?: string }) {
  const discipline = disciplines.find((d) => d.id === solution.discipline)?.label;
  const image = solutionMediaKey(solution.slug);
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[30px] p-6 pt-6 transition-[transform,background-color] duration-500 hover:-translate-y-1",
        dark ? "sn-glass text-white hover:bg-white/10" : "sn-card hover:bg-white",
        className,
      )}
    >
      {image && (
        <SiteImage
          slot={image}
          alt=""
          sizes="(min-width: 1024px) 420px, 90vw"
          className="-mx-3 -mt-3 mb-6 aspect-[16/9] rounded-[24px]"
          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
        />
      )}
      <div className="flex items-start justify-between">
        <span className={cn("grid size-16 place-items-center rounded-[20px]", dark ? "bg-white/10 text-white" : "bg-sn-navy text-white")}>
          <SolutionGlyph motif={solution.motif} className="size-9" />
        </span>
        {index !== undefined && (
          <span className={cn("sn-num font-[family-name:var(--sn-font-display)] text-5xl font-black", dark ? "text-white/15" : "text-sn-navy/10")}>
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <p className={cn("mt-8 text-xs font-semibold uppercase tracking-[0.16em]", dark ? "text-sn-cyan" : "text-sn-blue")}>{discipline}</p>
      <h3 className="mt-2 font-[family-name:var(--sn-font-display)] text-3xl font-black leading-[1] tracking-tight">
        <SnLink to={`/ma/solutions/${solution.slug}`} className="after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none">
          {solution.name}
        </SnLink>
      </h3>
      <p className={cn("mt-3", dark ? "text-white/70" : "text-sn-ink/70")}>{solution.tagline}</p>
      <div className={cn("mt-auto flex items-end justify-between gap-4 border-t pt-5", dark ? "border-white/10" : "border-sn-sand-dark")} style={{ marginTop: "2rem" }}>
        <div>
          <p className={cn("text-sm", dark ? "text-white/60" : "text-sn-ink/60")}>{solution.steps.length} étapes · à partir de</p>
          <p className="sn-num text-xl font-semibold">{mad(protocolFrom(solution))}</p>
        </div>
        <span className={cn("grid size-11 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45", dark ? "bg-sn-cyan text-sn-navy-deep" : "bg-sn-navy text-white")}>
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </article>
  );
}
