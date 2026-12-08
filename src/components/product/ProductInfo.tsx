import { CheckCircle2, Truck, XCircle } from "lucide-react";
import { useState, type RefObject } from "react";

import { AddToCartButton } from "@/components/catalog/AddToCartButton";
import { WishlistButton } from "@/components/catalog/WishlistButton";
import { PriceTag } from "@/components/common/PriceTag";
import { QuantityStepper } from "@/components/common/QuantityStepper";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { Button } from "@/components/ui/button";
import { getManufacturer } from "@/data/manufacturers";
import type { Product } from "@/data/products";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";
import { cn } from "@/lib/utils";
import { orderMessage, whatsappUrl } from "@/lib/whatsapp";

export function ProductInfo({ product, imageRef }: { product: Product; imageRef: RefObject<HTMLDivElement | null> }) {
  const brand = useBrand();
  const manufacturer = getManufacturer(product.brand);
  const [quantity, setQuantity] = useState(1);
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.variants.map((v) => [v.label, v.options[0] ?? ""])),
  );
  const variant = product.variants.length
    ? product.variants.map((v) => `${v.label} ${choices[v.label] ?? ""}`).join(", ")
    : undefined;

  const wa = orderMessage(brand, [
    { name: variant ? `${product.name} — ${variant}` : product.name, reference: product.reference, quantity },
  ]);

  return (
    <div>
      <CountryLink
        to={`/marques/${product.brand}`}
        className="inline-flex items-center gap-2 text-readout text-brand-secondary link-underline"
      >
        {manufacturer?.name}
      </CountryLink>
      <h1 className="mt-3 text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-primary sm:text-5xl">
        {product.name}
      </h1>
      <p className="mt-4 inline-flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
        <span className="rounded-full border border-brand-secondary/20 bg-card px-2.5 py-1">
          RÉF. <span className="font-semibold text-primary">{product.reference}</span>
        </span>
        <span className="rounded-full border border-brand-secondary/20 bg-card px-2.5 py-1">{product.packaging}</span>
      </p>
      <p className="mt-5 text-base text-foreground/85">{product.shortDescription}</p>

      {product.variants.map((v) => (
        <fieldset key={v.label} className="mt-6">
          <legend className="mb-2 text-sm font-semibold text-primary">
            {v.label} : <span className="font-normal text-muted-foreground">{choices[v.label]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {v.options.map((o) => {
              const on = choices[v.label] === o;
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setChoices((c) => ({ ...c, [v.label]: o }))}
                  className={cn(
                    "min-w-11 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                    on ? "border-primary bg-primary text-white" : "bg-card text-primary hover:border-brand-secondary/50",
                  )}
                >
                  {o}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="glass-card crop-marks relative mt-8 rounded-[1.75rem] p-5 sm:p-6">
        <PriceTag product={product} size="lg" />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <QuantityStepper value={quantity} onChange={setQuantity} />
          <AddToCartButton product={product} quantity={quantity} variant={variant} flySource={imageRef} size="lg" className="flex-1" />
          <WishlistButton product={product} className="size-12" />
        </div>
        <Button asChild variant="outline" size="lg" className="mt-3 w-full">
          <a href={whatsappUrl(brand, wa)} target="_blank" rel="noopener noreferrer">
            <WhatsappIcon className="size-4" /> Commander via WhatsApp
          </a>
        </Button>
        <ul className="mt-5 space-y-2 border-t border-brand-secondary/10 pt-4 text-sm">
          <li className={cn("flex items-center gap-2 font-medium", product.inStock ? "text-success" : "text-destructive")}>
            {product.inStock ? <CheckCircle2 className="size-4" strokeWidth={1.5} /> : <XCircle className="size-4" strokeWidth={1.5} />}
            {product.inStock ? "En stock" : "Épuisé"}
          </li>
          <li className="flex items-center gap-2 text-muted-foreground">
            <Truck className="size-4 text-brand-secondary" strokeWidth={1.5} aria-hidden />
            Livré en {brand.deliveryDelay} dans les {brand.deliveryZones.length} {brand.deliveryZoneLabel.toLowerCase()}s
          </li>
        </ul>
        <ul className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px] text-primary" aria-label="Garanties">
          {["Authentique", "Lot tracé", `${brand.deliveryZones.length} ${brand.deliveryZoneLabel.toLowerCase()}s`].map((t) => (
            <li key={t} className="flex items-center justify-center gap-1.5 rounded-full bg-brand-tint px-2 py-1.5 uppercase tracking-wider">
              <span className="size-1 rounded-full bg-brand-accent" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
