import { Lightbulb } from "lucide-react";

import { getProduct } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import type { ProtocolStep } from "../../data/solutions";
import { Price } from "../common/Price";
import { ProductVisual } from "../common/ProductVisual";
import { SnLink } from "../common/SnLink";

interface ProtocolStepItemProps {
  step: ProtocolStep;
  index: number;
  chosen: string;
  active: boolean;
  onChoose: (slug: string) => void;
  onToggle: () => void;
}

/** One step of the vertical stepper: number, explanation, product row, alternatives, tip. */
export function ProtocolStepItem({ step, index, chosen, active, onChoose, onToggle }: ProtocolStepItemProps) {
  const options = [step.product, ...(step.alternatives ?? [])];
  const product = getProduct(chosen, "ma");

  return (
    <li className="relative pb-12 pl-16 last:pb-0 md:pl-20">
      <span
        aria-hidden
        className={cn(
          "absolute left-0 top-0 z-10 grid size-11 place-items-center rounded-full font-[family-name:var(--sn-font-display)] text-lg font-black transition-colors md:size-14 md:text-xl",
          active ? "bg-sn-navy text-white shadow-[0_0_0_6px_var(--sn-sand)]" : "bg-sn-sand-dark text-sn-ink/50 shadow-[0_0_0_6px_var(--sn-sand)]",
        )}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-[family-name:var(--sn-font-display)] text-2xl font-black tracking-tight md:text-3xl">
            <span className="sr-only">Étape {index + 1} : </span>
            {step.title}
          </h3>
          <p className="mt-2 max-w-xl text-sn-ink/70">{step.description}</p>
        </div>
        <label className="inline-flex cursor-pointer select-none items-center gap-2 rounded-full border border-sn-sand-dark bg-sn-sand-light px-3 py-1.5 text-sm font-medium">
          <input type="checkbox" checked={active} onChange={onToggle} className="size-4 accent-[var(--sn-navy)]" />
          {step.optional ? "Inclure (optionnel)" : "Inclure"}
        </label>
      </div>

      {product && (
        <div className={cn("sn-card mt-5 flex items-center gap-4 p-3 pr-5 transition-opacity", !active && "opacity-50")}>
          <ProductVisual product={product} className="size-20 shrink-0 rounded-[20px]" />
          <div className="min-w-0 flex-1">
            <SnLink to={`/ma/produit/${product.slug}`} className="font-semibold text-sn-ink hover:underline">
              {product.name}
            </SnLink>
            <p className="text-sm text-sn-ink/60">
              Réf. {product.reference} · {product.packaging}
            </p>
          </div>
          <div className="text-right">
            <Price product={product} className="flex-col items-end" />
            {(step.quantity ?? 1) > 1 && <p className="sn-num text-xs text-sn-ink/60">× {step.quantity}</p>}
          </div>
        </div>
      )}

      {options.length > 1 && (
        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-sn-ink/70">Alternatives pour cette étape</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {options.map((slug) => {
              const p = getProduct(slug, "ma");
              if (!p) return null;
              const selected = slug === chosen;
              return (
                <label
                  key={slug}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sn-cyan",
                    selected ? "border-sn-navy bg-sn-navy text-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40",
                    !p.inStock && "opacity-60",
                  )}
                >
                  <input type="radio" name={`step-${step.id}`} value={slug} checked={selected} onChange={() => onChoose(slug)} className="sr-only" disabled={!p.inStock} />
                  {p.name}
                  {slug === step.product && <span className={cn("text-xs", selected ? "text-sn-cyan" : "text-sn-blue")}>recommandé</span>}
                  {!p.inStock && <span className="text-xs">· rupture</span>}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {step.tip && (
        <p className="mt-4 flex gap-3 rounded-[20px] bg-sn-navy/[0.06] px-4 py-3 text-sm text-sn-ink/80">
          <Lightbulb className="mt-0.5 size-4 shrink-0 text-sn-blue" />
          <span>
            <strong className="font-semibold text-sn-navy">Conseil : </strong>
            {step.tip}
          </span>
        </p>
      )}
    </li>
  );
}
