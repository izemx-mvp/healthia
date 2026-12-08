import type { ReactNode } from "react";

import { Container } from "./Container";
import { PageHero } from "./PageHero";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Legal document layout: summary on the side, numbered sections. */
export function LegalPage({ title, intro, updated, sections }: { title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero crumbs={[{ label: title }]} eyebrow="Informations légales" title={title} description={intro} />
      <Container className="grid gap-10 py-12 lg:grid-cols-[240px_1fr] lg:py-16">
        <nav aria-label="Sommaire" className="hidden lg:block">
          <ol className="sticky top-28 space-y-2 text-sm">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex gap-2 text-muted-foreground hover:text-primary">
                  <span className="tabular-nums text-brand-secondary">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-3xl space-y-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="text-xl font-bold text-primary">
                <span className="mr-2 text-brand-secondary tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/85 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">{s.body}</div>
            </section>
          ))}
          <p className="border-t pt-6 text-xs text-muted-foreground">Dernière mise à jour : {updated}</p>
        </article>
      </Container>
    </>
  );
}
