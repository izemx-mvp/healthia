import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { getPrice, getProduct } from "@/lib/catalog";

import { mad } from "../common/Price";
import { SectionHeading } from "../common/SectionHeading";
import { SiteImage } from "../common/SiteImage";
import { SnButtonLink } from "../common/SnButton";

const demo = [
  { ref: "BIS-H-33000P", qty: 2, slug: "theracal-lc" },
  { ref: "BIS-B-46000P", qty: 1, slug: "all-bond-universal" },
  { ref: "TKD-LX5", qty: 4, slug: "palfique-lx5" },
  { ref: "862.314", qty: 2, slug: "komet-862" },
];

/** S6 — quick-order teaser: references "type themselves" and resolve into products. */
export function QuickOrderTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(demo.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      setShown(0);
      let n = 0;
      timer = window.setInterval(() => {
        n += 1;
        setShown(n);
        if (n >= demo.length) window.clearInterval(timer);
      }, 650);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
      setShown(demo.length);
    };
  }, []);

  const rows = demo.map((d) => ({ ...d, product: getProduct(d.slug, "ma") }));
  const total = rows.slice(0, shown).reduce((s, r) => s + (r.product ? (getPrice(r.product, "ma")?.final ?? 0) * r.qty : 0), 0);

  return (
    <section aria-label="Commande rapide" className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-2">
      <div>
        <SectionHeading
          eyebrow="Commande rapide"
          lines={["Vos références.", <span key="b" className="text-sn-blue">Votre panier, en un instant.</span>]}
          intro="Saisissez vos références avec l'autocomplétion, collez votre liste depuis Excel au format référence;quantité, ou recommandez vos habituels en un clic."
        />
        <SnButtonLink to="/ma/commande-rapide" className="mt-10">
          Essayer la commande rapide
        </SnButtonLink>
        <SiteImage slot="quick-order" alt="" sizes="(min-width: 1024px) 600px, 100vw" className="mt-12 aspect-[16/9] w-full rounded-[28px]" />
      </div>
      <div ref={ref} aria-hidden className="sn-card overflow-hidden p-2">
        <div className="flex items-center gap-2 px-4 py-3">
          {["bg-sn-sand-dark", "bg-sn-sand-dark", "bg-sn-cyan"].map((c, i) => (
            <span key={i} className={`size-2.5 rounded-full ${c}`} />
          ))}
          <span className="ml-3 text-sm font-medium text-sn-ink/60">Coller une liste</span>
        </div>
        <div className="rounded-[24px] bg-white p-4">
          <div className="grid grid-cols-[1fr_auto] gap-y-1 font-mono text-sm">
            {rows.map((r, i) => (
              <div key={r.ref} className={`contents transition-opacity duration-500 ${i < shown ? "opacity-100" : "opacity-0"}`}>
                <div className="flex items-center gap-3 rounded-l-xl bg-sn-sand-light px-3 py-3">
                  <span className="grid size-6 place-items-center rounded-full bg-sn-navy text-white">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sn-ink">{r.ref}</span>
                  <span className="truncate font-sans text-sn-ink/55">{r.product?.name}</span>
                </div>
                <div className="sn-num rounded-r-xl bg-sn-sand-light px-3 py-3 text-right text-sn-ink">× {r.qty}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-sn-navy px-5 py-4 text-white">
            <span className="text-sm text-white/75">{shown} produit{shown > 1 ? "s" : ""} reconnus</span>
            <span className="sn-num font-[family-name:var(--sn-font-display)] text-2xl font-black">{mad(total)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
