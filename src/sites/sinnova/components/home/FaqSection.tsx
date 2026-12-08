import { Plus } from "lucide-react";

import { faq } from "../../data/faq";
import { SectionHeading } from "../common/SectionHeading";
import { SnLink } from "../common/SnLink";

/** S11 — six questions; native <details> so it works without JS. */
export function FaqSection() {
  return (
    <section aria-label="Questions fréquentes" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionHeading eyebrow="FAQ" lines={["Vos questions,", <span key="b" className="text-sn-blue">nos réponses.</span>]} />
        <SnLink to="/ma/faq" className="mt-8 inline-flex font-semibold text-sn-navy underline-offset-4 hover:underline">
          Toutes les questions
        </SnLink>
      </div>
      <div className="space-y-3 lg:col-span-7 lg:col-start-6">
        {faq.map((f) => (
          <details key={f.q} className="sn-card group p-0 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-[30px] px-6 py-5 text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan">
              {f.q}
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sn-sand-dark text-sn-navy transition-transform duration-300 group-open:rotate-45 group-open:bg-sn-navy group-open:text-white">
                <Plus className="size-5" />
              </span>
            </summary>
            <p className="px-6 pb-6 text-sn-ink/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
