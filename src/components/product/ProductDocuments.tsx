import { FileDown, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/data/products";
import { useBrand } from "@/lib/brand-context";
import { downloadProductSheet } from "@/lib/product-sheet";
import { useDownloads } from "@/lib/stores/downloads";
import { whatsappUrl } from "@/lib/whatsapp";

const card =
  "flex w-full items-center gap-4 glass-card rounded-2xl p-4 text-left transition-shadow hover:shadow-brand";

export function ProductDocuments({ product }: { product: Product }) {
  const brand = useBrand();
  const record = useDownloads((s) => s.record);

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        className={card}
        onClick={() => {
          downloadProductSheet(product, brand);
          record({ slug: product.slug, label: "Fiche technique", at: new Date().toISOString() });
          toast.success("Fiche technique téléchargée", { description: product.name });
        }}
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-secondary">
          <FileDown className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <span>
          <span className="block font-semibold text-primary">Fiche technique</span>
          <span className="text-xs text-muted-foreground">Indications, mode d'emploi, caractéristiques</span>
        </span>
      </button>
      <a
        className={card}
        href={whatsappUrl(brand, `Bonjour ${brand.name}, pourriez-vous m'envoyer la fiche de données de sécurité (FDS) de ${product.name} (réf. ${product.reference}) ?`)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => record({ slug: product.slug, label: "FDS (demande)", at: new Date().toISOString() })}
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-secondary">
          <ShieldAlert className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <span>
          <span className="block font-semibold text-primary">Fiche de données de sécurité (FDS)</span>
          <span className="text-xs text-muted-foreground">Envoyée sur demande par WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
