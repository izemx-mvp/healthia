import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { BrandImage } from "@/components/common/BrandImage";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { UseIcon } from "@/components/common/UseIcon";
import { clinicalUses } from "@/data/uses";
import { useBrand } from "@/lib/brand-context";
import { countByUse, getProducts } from "@/lib/catalog";
import { CountryLink } from "@/lib/links";
import { easeOut } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * "Lab index" of the 7 clinical uses. Desktop: a numbered list on the left; hovering or
 * focusing a row swaps the large image on the right with a light-scan transition and shows
 * a few products. Mobile: swipeable image cards.
 */
export function UsesGrid() {
  const brand = useBrand();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = clinicalUses[active] ?? clinicalUses[0]!;
  const products = getProducts(brand.id)
    .filter((p) => p.uses.includes(current.slug))
    .slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-brand-tint py-24 sm:py-32" aria-labelledby="uses-title">
      <div className="absolute inset-0 bg-brand-grid opacity-50" aria-hidden />
      <Container className="relative">
        <SectionHeader
          number="02"
          eyebrow="Index clinique"
          title={
            <span id="uses-title">
              Le bon produit pour <span className="text-brand-gradient">chaque étape</span>
            </span>
          }
          description="Du mordançage au collage : chaque gamme est classée selon son indication clinique."
        />

        {/* Desktop: interactive index */}
        <div className="mt-14 hidden gap-8 lg:grid lg:grid-cols-[1fr_1.15fr]">
          <ol className="flex flex-col">
            {clinicalUses.map((u, i) => {
              const on = i === active;
              return (
                <li key={u.slug}>
                  <CountryLink
                    to={`/utilisations/${u.slug}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={cn(
                      "group relative flex items-center gap-5 border-b border-brand-secondary/15 py-4 pr-4 transition-colors",
                      on ? "text-primary" : "text-primary/45 hover:text-primary",
                    )}
                  >
                    <span className="w-10 font-mono text-xs tabular-nums text-brand-secondary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-display text-2xl font-extrabold tracking-tight xl:text-[1.7rem]">
                      {u.name}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {countByUse(brand.id, u.slug)} réf.
                    </span>
                    <ArrowRight
                      className={cn(
                        "size-5 transition-all duration-300",
                        on ? "translate-x-0 text-brand-accent opacity-100" : "-translate-x-2 opacity-0",
                      )}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "beam absolute bottom-[-1px] left-0 h-px transition-[width] duration-500",
                        on ? "w-full" : "w-0",
                      )}
                    />
                  </CountryLink>
                </li>
              );
            })}
          </ol>

          <div className="sticky top-28 self-start">
            <div className="glass-card crop-marks relative overflow-hidden rounded-[2rem] p-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-studio">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 100% 0 0)" }}
                    animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0% 0 0)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: easeOut }}
                  >
                    <BrandImage
                      slot={`uses/${current.slug}`}
                      alt=""
                      className="h-full w-full"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/85 via-midnight/30 to-transparent p-6 pt-20 text-white">
                  <span className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-white/15 text-brand-accent backdrop-blur">
                      <UseIcon name={current.icon} className="size-5" />
                    </span>
                    <span className="text-readout text-white/80">
                      Utilisation {String(active + 1).padStart(2, "0")} / {String(clinicalUses.length).padStart(2, "0")}
                    </span>
                  </span>
                  <p className="mt-3 max-w-md text-sm text-white/85">{current.description}</p>
                </div>
              </div>
              {products.length > 0 && (
                <ul className="grid grid-cols-3 gap-2 p-2 pt-3">
                  {products.map((p) => (
                    <li key={p.slug}>
                      <CountryLink
                        to={`/produit/${p.slug}`}
                        className="flex h-full flex-col rounded-xl border border-brand-secondary/10 bg-card/70 p-2.5 transition-colors hover:border-brand-accent/50"
                      >
                        <span className="truncate text-xs font-bold text-primary">{p.name}</span>
                        <span className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">RÉF. {p.reference}</span>
                      </CountryLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Mobile / tablet: swipeable cards */}
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
          {clinicalUses.map((u, i) => (
            <li key={u.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%]">
              <CountryLink
                to={`/utilisations/${u.slug}`}
                className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl p-2"
              >
                <BrandImage
                  slot={`uses/${u.slug}`}
                  alt=""
                  className="aspect-[4/3] rounded-2xl bg-studio"
                  sizes="80vw"
                />
                <span className="flex flex-1 flex-col px-3 pb-3 pt-4">
                  <span className="font-mono text-xs text-brand-secondary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-1 font-display text-lg font-extrabold leading-snug text-primary">{u.name}</span>
                  <span className="mt-auto flex items-center justify-between pt-3 font-mono text-xs text-muted-foreground">
                    {countByUse(brand.id, u.slug)} réf.
                    <ArrowRight className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />
                  </span>
                </span>
              </CountryLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
