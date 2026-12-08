import { useEffect, useMemo, useRef, useState } from "react";

import { solutionMediaKey } from "../../data/media";
import { disciplines, getSolution, type Solution } from "../../data/solutions";
import { protocolLines } from "../../lib/protocol";
import { mad } from "../common/Price";
import { PageHero } from "../common/PageHero";
import { SectionHeading } from "../common/SectionHeading";
import { ProtocolStepItem } from "./ProtocolStepItem";
import { ProtocolSummary } from "./ProtocolSummary";
import { SolutionCard } from "./SolutionCard";

/** /ma/solutions/:slug — vertical stepper, sticky summary, related solutions. */
export function SolutionDetail({ solution }: { solution: Solution }) {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [excluded, setExcluded] = useState<string[]>([]);
  const [included, setIncluded] = useState<string[]>([]);
  const lines = useMemo(() => protocolLines(solution, { choices, excluded, included }), [solution, choices, excluded, included]);
  const fromPrice = useMemo(() => protocolLines(solution).reduce((s, l) => s + l.unitPrice * l.quantity, 0), [solution]);
  const discipline = disciplines.find((d) => d.id === solution.discipline)?.label ?? "";
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  // Reset when navigating between solutions.
  useEffect(() => {
    setChoices({});
    setExcluded([]);
    setIncluded([]);
  }, [solution.slug]);

  // The stepper's rail fills with cyan as you scroll through the steps.
  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    let frame = 0;
    const update = () => {
      const r = list.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (id: string, optional?: boolean) => (optional ? included.includes(id) : !excluded.includes(id));
  const toggle = (id: string, optional?: boolean) => {
    if (optional) setIncluded((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
    else setExcluded((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  };
  const related = solution.related.map(getSolution).filter((s): s is Solution => Boolean(s));

  return (
    <>
      <PageHero
        eyebrow={discipline}
        crumbs={[{ label: "Solutions", to: "/ma/solutions" }, { label: solution.name }]}
        lines={[solution.name]}
        intro={solution.intro}
        image={solutionMediaKey(solution.slug)}
      >
        <dl className="mt-10 flex flex-wrap gap-3">
          {[
            { k: "Étapes", v: String(solution.steps.length) },
            { k: "Produits recommandés", v: String(solution.steps.filter((s) => !s.optional).length) },
            { k: "À partir de", v: mad(fromPrice) },
          ].map((f) => (
            <div key={f.k} className="rounded-full border border-sn-sand-dark bg-sn-sand-light px-5 py-2.5">
              <dt className="sr-only">{f.k}</dt>
              <dd className="sn-num text-sm">
                <span className="text-sn-ink/60">{f.k} </span>
                <span className="font-semibold text-sn-ink">{f.v}</span>
              </dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section aria-label="Étapes du protocole" className="mx-auto grid max-w-7xl gap-12 px-6 pb-28 lg:grid-cols-12">
        <div className="relative lg:col-span-8">
          <span aria-hidden className="absolute bottom-0 left-[21px] top-2 w-0.5 rounded-full bg-sn-sand-dark md:left-[27px]">
            <span ref={fillRef} className="block size-full origin-top rounded-full bg-sn-cyan" style={{ transform: "scaleY(0)" }} />
          </span>
          <ol ref={listRef}>
            {solution.steps.map((step, i) => (
              <ProtocolStepItem
                key={step.id}
                step={step}
                index={i}
                chosen={choices[step.id] ?? step.product}
                active={isActive(step.id, step.optional)}
                onChoose={(slug) => setChoices((c) => ({ ...c, [step.id]: slug }))}
                onToggle={() => toggle(step.id, step.optional)}
              />
            ))}
          </ol>
        </div>
        <div className="lg:col-span-4">
          <ProtocolSummary solution={solution} lines={lines} />
        </div>
      </section>

      {related.length > 0 && (
        <section aria-label="Solutions associées" className="mx-auto max-w-7xl px-6 pb-28">
          <SectionHeading eyebrow="À voir aussi" lines={["Solutions associées."]} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {related.map((s) => (
              <SolutionCard key={s.slug} solution={s} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
