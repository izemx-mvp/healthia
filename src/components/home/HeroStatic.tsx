import { BrandImage } from "@/components/common/BrandImage";
import { getMedia, isDelivered } from "@/data/media";
import { RibbonArt } from "@/components/common/RibbonArt";
import { ToothArt } from "@/components/common/ToothArt";
import { useBrand } from "@/lib/brand-context";

/** Static hero visual (mobile, reduced motion, no WebGL): hero.webp / hero-mobile.webp, else line art. */
export function HeroStatic() {
  const brand = useBrand();
  const slot = `${brand.id}/hero`;
  if (isDelivered(getMedia(slot))) {
    return <BrandImage slot={slot} priority sizes="(min-width: 1024px) 560px, 100vw" className="absolute inset-0 rounded-[2rem]" alt="" />;
  }
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-brand-halo" />
      <RibbonArt className="absolute left-[-10%] top-[18%] h-[64%] w-[120%] -rotate-6 drop-shadow-xl" />
      <ToothArt className="absolute left-1/2 top-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2 opacity-90" />
    </div>
  );
}
