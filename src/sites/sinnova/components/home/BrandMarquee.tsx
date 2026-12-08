import { Fragment } from "react";

import { cn } from "@/lib/utils";

import { Marquee } from "../motion/Marquee";

const words = ["BISCO", "Tokuyama Dental", "Komet", "TheraCal LC", "PALFIQUE LX5", "All-Bond Universal", "Choice™ 2"];

/** S2 — infinite brand marquee; speed follows scroll velocity. */
export function BrandMarquee() {
  return (
    <section aria-label="Nos marques et produits phares" className="border-y border-sn-sand-dark py-8 md:py-12">
      <Marquee duration={45} label="BISCO, Tokuyama Dental, Komet et leurs produits phares">
        {words.map((w, i) => (
          <Fragment key={w}>
            <span
              className={cn(
                "whitespace-nowrap px-6 font-[family-name:var(--sn-font-display)] text-5xl font-black tracking-tight md:px-10 md:text-7xl",
                i % 2 === 1 ? "sn-outline text-sn-navy" : "text-sn-navy",
              )}
            >
              {w}
            </span>
            <span aria-hidden className="size-3 shrink-0 rounded-full bg-sn-cyan shadow-[0_0_14px_var(--sn-cyan)] md:size-4" />
          </Fragment>
        ))}
      </Marquee>
    </section>
  );
}
