import { MessageCircle, Plus } from "lucide-react";

import { sinnova } from "@/config/brands/sinnova";
import { whatsappUrl } from "@/lib/whatsapp";

import { faqCategories } from "../../data/faq";
import { PageHero } from "../common/PageHero";
import { SnButtonA, SnButtonLink } from "../common/SnButton";

/** /ma/faq — every question grouped by theme, with a sticky theme index. Native <details>. */
export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Aide"
        crumbs={[{ label: "Questions fréquentes" }]}
        lines={["Questions", <span key="b" className="text-sn-blue">fréquentes.</span>]}
        intro="Commande, livraison, paiement, produits : les réponses aux questions que les praticiens nous posent le plus souvent."
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 pb-24 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <nav aria-label="Thèmes">
              <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                {faqCategories.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className="inline-flex h-10 items-center justify-between gap-3 rounded-full border border-sn-sand-dark bg-sn-sand-light px-4 text-sm font-medium transition-colors hover:border-sn-navy/40 lg:flex lg:h-12 lg:w-full lg:border-0 lg:bg-transparent lg:px-0 lg:text-lg lg:hover:text-sn-navy"
                    >
                      {c.title}
                      <span className="sn-num hidden text-sm text-sn-ink/45 lg:inline">{String(c.items.length).padStart(2, "0")}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="sn-grain relative mt-8 hidden overflow-hidden rounded-[28px] bg-sn-navy-deep p-7 text-white lg:block">
              <span aria-hidden className="sn-glow absolute -right-20 -top-20 size-64" />
              <MessageCircle className="relative size-7 text-sn-cyan" aria-hidden />
              <p className="relative mt-4 font-[family-name:var(--sn-font-display)] text-2xl font-extrabold">Pas trouvé votre réponse ?</p>
              <p className="relative mt-2 text-white/70">Écrivez-nous, un conseiller vous répond aux heures d'ouverture.</p>
              <SnButtonA
                href={whatsappUrl(sinnova, "Bonjour Sinnova, j'ai une question :")}
                variant="cyan"
                className="relative mt-6"
              >
                WhatsApp
              </SnButtonA>
            </div>
          </div>
        </aside>
        <div className="space-y-16 lg:col-span-8">
          {faqCategories.map((c) => (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-t`} className="scroll-mt-28">
              <h2 id={`${c.id}-t`} className="font-[family-name:var(--sn-font-display)] text-3xl font-extrabold text-sn-ink">
                {c.title}
              </h2>
              <div className="mt-6 space-y-3">
                {c.items.map((f) => (
                  <details key={f.q} className="sn-card group p-0 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[30px] px-6 py-5 text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan">
                      {f.q}
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sn-sand-dark text-sn-navy transition-transform duration-300 group-open:rotate-45 group-open:bg-sn-navy group-open:text-white">
                        <Plus className="size-5" aria-hidden />
                      </span>
                    </summary>
                    <p className="px-6 pb-6 text-sn-ink/75">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <div className="flex flex-wrap gap-3 lg:hidden">
            <SnButtonLink to="/ma/contact">Nous contacter</SnButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
