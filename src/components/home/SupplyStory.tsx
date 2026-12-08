import { Award, Plane, Truck, Warehouse, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { CountryMap, useCountryMap } from "@/components/common/CountryMap";
import { Container } from "@/components/common/Container";
import { SectionHeader } from "@/components/common/SectionHeader";
import { useBrand } from "@/lib/brand-context";

interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

/**
 * "Du fabricant à votre cabinet". Server HTML = the complete static story (ribbon drawn,
 * map lit). On desktops without reduced motion, GSAP ScrollTrigger pins the section,
 * draws the ribbon and slides each step in; the map lights up on the last step.
 */
export function SupplyStory() {
  const brand = useBrand();
  const gradId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [mapProgress, setMapProgress] = useState(1);
  const city = brand.contact.city.split(",").pop()?.trim() ?? brand.contact.city;
  const map = useCountryMap();

  const steps: Step[] = [
    {
      icon: Award,
      title: "Sélection des marques",
      text: "BISCO, Tokuyama Dental et Komet : des fabricants choisis pour la constance de leurs résultats cliniques.",
    },
    {
      icon: Plane,
      title: "Importation certifiée",
      text: "Achat direct auprès des fabricants, documents de conformité et contrôle de chaque lot à réception.",
    },
    {
      icon: Warehouse,
      title: `Stock à ${city}`,
      text: "Un stock permanent, stocké dans le respect des conditions de conservation et suivi par numéro de lot.",
    },
    {
      icon: Truck,
      title: brand.home.storyDeliveryTitle,
      text: `Préparation le jour même et livraison en ${brand.deliveryDelay}, ${brand.deliveryShort}.`,
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    if (!section || !path) return;
    const capable =
      window.matchMedia("(min-width: 1024px)").matches &&
      window.innerHeight >= 720 &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!capable) return;

    let revert: (() => void) | undefined;
    let cancelled = false;
    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const len = path.getTotalLength();
        const cards = gsap.utils.toArray<HTMLElement>("[data-step]", section);
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.set(cards, { opacity: 0, x: 60 });
        setMapProgress(0);
        let lastMap = 0;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=1800",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const next = self.progress > 0.78 ? Math.min(1, (self.progress - 0.78) / 0.18) : 0;
              const stepped = Math.round(next * 10) / 10;
              if (stepped !== lastMap) {
                lastMap = stepped;
                setMapProgress(stepped);
              }
            },
          },
        });
        tl.to(path, { strokeDashoffset: 0, ease: "none", duration: 4 }, 0);
        cards.forEach((card, i) => {
          tl.to(card, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, i * 1 + 0.1);
        });
      }, section);
      revert = () => {
        ctx.revert();
        setMapProgress(1);
      };
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  // GSAP's pin wraps the section in a "pin-spacer" div. This React-owned wrapper keeps
  // that DOM change inside it, so React can still unmount the page on navigation.
  return (
    <div>
      <section
        ref={sectionRef}
        className="relative overflow-hidden bg-enamel py-20 sm:py-24 lg:flex lg:min-h-screen lg:items-center"
        aria-labelledby="story-title"
      >
        <div className="absolute inset-0 bg-brand-grid opacity-60" />
        <div aria-hidden className="absolute -right-40 top-1/3 size-[40rem] rounded-full bg-brand-halo" />
        <Container className="relative">
          <SectionHeader
            number="04"
            eyebrow="Notre chaîne d'approvisionnement"
            title={
              <span id="story-title">
                Du fabricant <span className="text-brand-gradient">à votre cabinet</span>
              </span>
            }
          />
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div className="relative grid grid-cols-[48px_1fr] gap-x-5 sm:grid-cols-[72px_1fr]">
              <div className="relative row-span-4">
                <svg
                  viewBox="0 0 72 800"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" style={{ stopColor: "var(--brand-accent)" }} />
                      <stop offset="0.5" style={{ stopColor: "var(--brand-secondary)" }} />
                      <stop offset="1" style={{ stopColor: "var(--brand-primary)" }} />
                    </linearGradient>
                  </defs>
                  <path
                    d="M36 0C70 120 2 280 36 400S70 680 36 800"
                    fill="none"
                    className="stroke-brand-secondary/15"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    ref={pathRef}
                    d="M36 0C70 120 2 280 36 400S70 680 36 800"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <ol className="col-start-2 row-span-4 grid gap-4">
                {steps.map(({ icon: Icon, title, text }, i) => (
                  <li
                    key={title}
                    data-step
                    className="glass-card flex gap-4 rounded-2xl p-5"
                  >
                    <span className="bg-night-lab flex size-12 shrink-0 items-center justify-center rounded-xl text-brand-accent">
                      <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span>
                      <span className="text-readout tabular-nums text-brand-secondary">
                        Étape {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                      </span>
                      <span className="mt-1 block font-display text-xl font-extrabold tracking-tight text-primary">
                        {title}
                      </span>
                      <span className="mt-1 block text-sm text-muted-foreground">{text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="glass-card crop-marks rounded-[2rem] p-6">
              <p className="mb-4 flex items-center justify-between text-readout text-brand-secondary">
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-brand-accent pulse-dot" aria-hidden /> Couverture
                </span>
                <span className="text-muted-foreground">Livraison {brand.deliveryDelay}</span>
              </p>
              <CountryMap progress={mapProgress} title={map.title} />
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t pt-4">
                <span className="font-mono text-5xl font-semibold tracking-tight text-primary tabular-nums">
                  {Math.round(mapProgress * map.points.length)}
                </span>
                <span className="text-right text-sm text-muted-foreground">{map.caption}</span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>
    </div>
  );
}
