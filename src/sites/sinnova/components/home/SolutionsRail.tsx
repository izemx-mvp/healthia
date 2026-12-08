import { solutions } from "../../data/solutions";
import { SnButtonLink } from "../common/SnButton";
import { PinnedHorizontal } from "../motion/PinnedHorizontal";
import { RevealText } from "../motion/RevealText";
import { SolutionCard } from "../solutions/SolutionCard";

/** S4 — pinned horizontal rail of the six protocols (swipe carousel on mobile). */
export function SolutionsRail() {
  return (
    <section data-theme="dark" aria-label="Solutions cliniques" className="sn-grain relative bg-sn-navy text-white">
      <PinnedHorizontal
        label="Solutions cliniques"
        className="py-24 lg:py-0"
        trackClassName="px-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]"
        header={(progress) => (
          <div className="mx-auto mb-10 flex w-full max-w-7xl flex-wrap items-end justify-between gap-6 px-6">
            <div>
              <p className="sn-eyebrow text-sn-mist">Solutions</p>
              <RevealText
                as="h2"
                className="sn-title mt-5 max-w-3xl"
                lines={["Achetez par protocole,", <span key="b" className="text-sn-cyan">pas par hasard.</span>]}
              />
            </div>
            <div className="flex items-center gap-5">
              <div className="hidden h-1 w-40 overflow-hidden rounded-full bg-white/15 md:block" aria-hidden>
                <div className="h-full origin-left rounded-full bg-sn-cyan" style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
              </div>
              <SnButtonLink to="/ma/solutions" variant="light">
                Toutes les solutions
              </SnButtonLink>
            </div>
          </div>
        )}
      >
        {solutions.map((s, i) => (
          <div key={s.slug} className="w-[82vw] shrink-0 snap-start sm:w-[24rem] lg:w-[26rem]">
            <SolutionCard solution={s} index={i} dark />
          </div>
        ))}
      </PinnedHorizontal>
    </section>
  );
}
