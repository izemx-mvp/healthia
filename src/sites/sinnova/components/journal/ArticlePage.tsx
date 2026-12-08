import { Clock, Lightbulb } from "lucide-react";

import { getProductsBySlugs } from "@/lib/catalog";

import { journal, type JournalArticle } from "../../data/journal";
import { getSolution } from "../../data/solutions";
import { ProductCard } from "../catalog/ProductCard";
import { PageHero } from "../common/PageHero";
import { SnButtonLink } from "../common/SnButton";
import { SnLink } from "../common/SnLink";
import { FadeUp } from "../motion/FadeUp";
import { ArticleCard, formatArticleDate } from "./ArticleCard";

/** /ma/journal/$slug — article with sticky table of contents, products used and related reads. */
export function ArticlePage({ article }: { article: JournalArticle }) {
  const products = getProductsBySlugs(article.products, "ma");
  const solution = article.solution ? getSolution(article.solution) : undefined;
  const related = journal.filter((a) => a.slug !== article.slug && a.category === article.category).concat(journal.filter((a) => a.slug !== article.slug && a.category !== article.category)).slice(0, 3);
  const anchor = (i: number) => `section-${i + 1}`;

  return (
    <>
      <PageHero
        eyebrow={article.category}
        crumbs={[{ label: "Journal", to: "/ma/journal" }, { label: article.title }]}
        lines={[article.title]}
        intro={article.excerpt}
        image={article.cover}
      >
        <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-sn-ink/60">
          <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden /> {article.readMinutes} min de lecture
          </span>
          <span aria-hidden>·</span>
          <span>Équipe technique Sinnova</span>
        </p>
      </PageHero>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Sommaire" className="sticky top-28">
            <p className="sn-eyebrow text-sn-navy">Sommaire</p>
            <ol className="mt-4 space-y-2 border-l border-sn-sand-dark text-sm">
              {article.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${anchor(i)}`} className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-sn-ink/65 transition-colors hover:border-sn-navy hover:text-sn-navy">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article className="lg:col-span-7">
          <p className="text-xl leading-relaxed text-sn-ink/85 md:text-2xl md:leading-relaxed">{article.intro}</p>
          {article.sections.map((s, i) => (
            <FadeUp as="section" key={s.heading} id={anchor(i)} className="mt-14 scroll-mt-28">
              <h2 className="font-[family-name:var(--sn-font-display)] text-3xl font-extrabold leading-tight text-sn-ink">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-sn-ink/80">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-3">
                  {s.list.map((li) => (
                    <li key={li} className="flex gap-3 text-lg text-sn-ink/80">
                      <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-sn-cyan" />
                      {li}
                    </li>
                  ))}
                </ul>
              )}
              {s.tip && (
                <div className="mt-6 flex gap-4 rounded-[24px] bg-sn-navy-deep p-6 text-white">
                  <Lightbulb className="size-6 shrink-0 text-sn-cyan" aria-hidden />
                  <p>
                    <span className="font-semibold text-sn-cyan">Conseil — </span>
                    {s.tip}
                  </p>
                </div>
              )}
            </FadeUp>
          ))}
          <p className="mt-14 rounded-[24px] border border-sn-sand-dark bg-sn-sand-light p-5 text-sm text-sn-ink/65">
            Cet article donne des repères généraux. Suivez toujours le mode d'emploi du fabricant et adaptez le protocole à chaque situation clinique.
          </p>
          {solution && (
            <div className="sn-card mt-8 flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center">
              <div>
                <p className="sn-eyebrow text-sn-navy">Protocole complet</p>
                <p className="mt-2 font-[family-name:var(--sn-font-display)] text-2xl font-extrabold">{solution.name}</p>
                <p className="mt-1 text-sm text-sn-ink/65">Tous les produits, étape par étape, ajoutables en un clic.</p>
              </div>
              <SnButtonLink to={`/ma/solutions/${solution.slug}`}>Voir la solution</SnButtonLink>
            </div>
          )}
        </article>
      </div>

      {products.length > 0 && (
        <section aria-labelledby="art-products" className="bg-sn-sand-light/60 py-20">
          <div className="mx-auto max-w-7xl px-6">
            <p className="sn-eyebrow text-sn-navy">Produits cités</p>
            <h2 id="art-products" className="sn-title mt-4">Dans cet article</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="art-related" className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="art-related" className="sn-title">À lire aussi</h2>
          <SnLink to="/ma/journal" className="font-semibold text-sn-navy underline-offset-4 hover:underline">
            Tout le Journal
          </SnLink>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {related.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </>
  );
}
