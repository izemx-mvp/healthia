import { ArrowUpRight, Clock } from "lucide-react";

import { cn } from "@/lib/utils";

import type { JournalArticle } from "../../data/journal";
import { SiteImage } from "../common/SiteImage";
import { SnLink } from "../common/SnLink";

const dateFmt = new Intl.DateTimeFormat("fr-MA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function formatArticleDate(iso: string) {
  return dateFmt.format(new Date(iso));
}

/** Journal card: cover, category pill, title, excerpt, date and reading time. */
export function ArticleCard({ article, large = false, className }: { article: JournalArticle; large?: boolean; className?: string }) {
  return (
    <article className={cn("sn-card group relative flex h-full flex-col overflow-hidden p-2", className)} data-cursor="view">
      <div className="relative overflow-hidden rounded-[24px]">
        <SiteImage
          slot={article.cover}
          alt=""
          sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 30vw, 100vw"}
          className={cn("w-full rounded-[24px]", large ? "aspect-[16/10]" : "aspect-[4/3]")}
          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-sn-sand-light/90 px-3 py-1 text-xs font-semibold text-sn-navy backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <p className="flex items-center gap-3 text-xs text-sn-ink/55">
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden /> {article.readMinutes} min
          </span>
        </p>
        <h3
          className={cn(
            "mt-3 font-[family-name:var(--sn-font-display)] font-extrabold leading-tight text-sn-ink",
            large ? "text-3xl md:text-4xl" : "text-xl",
          )}
        >
          <SnLink
            to={`/ma/journal/${article.slug}`}
            className="after:absolute after:inset-0 after:rounded-[30px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-sn-cyan"
          >
            {article.title}
          </SnLink>
        </h3>
        <p className={cn("mt-3 text-sn-ink/70", large ? "text-lg" : "text-sm")}>{article.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-sn-navy">
          Lire l'article
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </article>
  );
}
