import { AlertCircle, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { getPrice } from "@/lib/catalog";
import { useCart } from "@/lib/stores/cart";

import { defaultVariant } from "../../lib/protocol";
import { parseOrderList, type ParsedLine } from "../../lib/quick-order";
import { useSnUi } from "../../lib/ui-store";
import { mad } from "../common/Price";
import { SnButton } from "../common/SnButton";

const errorLabel: Record<NonNullable<ParsedLine["error"]>, string> = {
  format: "Ligne illisible",
  quantite: "Quantité invalide (1 à 99)",
  introuvable: "Référence introuvable",
};

const EXAMPLE = "BIS-H-33000P;2\nBIS-B-46000P;1\nTKD-LX5;4\n862.314;2";

/** "Coller une liste" tab: "référence;quantité" per line, then Analyser. */
export function PasteTab() {
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState<ParsedLine[] | null>(null);
  const add = useCart((s) => s.add);
  const setUi = useSnUi((s) => s.set);
  const ok = parsed?.filter((l) => l.product && !l.error) ?? [];
  const total = ok.reduce((s, l) => s + (l.product ? (getPrice(l.product, "ma")?.final ?? 0) * l.quantity : 0), 0);

  const addAll = () => {
    for (const l of ok) if (l.product?.inStock) add(l.product.slug, l.quantity, defaultVariant(l.product));
    toast.success(`${ok.length} produit${ok.length > 1 ? "s" : ""} ajouté${ok.length > 1 ? "s" : ""} au panier`, {
      action: { label: "Voir le panier", onClick: () => setUi({ cartOpen: true }) },
    });
    setText("");
    setParsed(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <label htmlFor="sn-paste" className="font-semibold">Votre liste</label>
        <p id="sn-paste-help" className="mt-1 text-sm text-sn-ink/65">
          Une ligne par produit : <code className="rounded bg-sn-sand-dark px-1.5 py-0.5 font-mono text-xs">référence;quantité</code>. Les tabulations (copie depuis Excel) sont acceptées.
        </p>
        <textarea
          id="sn-paste"
          aria-describedby="sn-paste-help"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder={EXAMPLE}
          className="mt-3 w-full rounded-[24px] border border-sn-sand-dark bg-white p-5 font-mono text-sm leading-relaxed outline-none focus:border-sn-navy focus-visible:ring-2 focus-visible:ring-sn-cyan/40"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <SnButton onClick={() => setParsed(parseOrderList(text))} disabled={!text.trim()}>
            Analyser
          </SnButton>
          <button type="button" onClick={() => setText(EXAMPLE)} className="h-12 rounded-full px-4 text-sm font-semibold text-sn-navy hover:bg-sn-sand-dark/60">
            Insérer un exemple
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {parsed === null ? (
          <div className="grid h-full min-h-60 place-items-center rounded-[28px] border-2 border-dashed border-sn-sand-dark p-8 text-center text-sn-ink/60">
            Collez votre liste puis cliquez sur « Analyser » : chaque référence est vérifiée dans le catalogue.
          </div>
        ) : (
          <div className="sn-card p-4">
            <p className="px-2 font-semibold">
              {ok.length} reconnue{ok.length > 1 ? "s" : ""} sur {parsed.length} ligne{parsed.length > 1 ? "s" : ""}
            </p>
            <ul className="mt-3 space-y-1.5">
              {parsed.map((l, i) => (
                <li key={i} className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 text-sm">
                  {l.error ? <AlertCircle className="size-4 shrink-0 text-red-600" /> : <Check className="size-4 shrink-0 text-sn-blue" />}
                  <span className="w-28 shrink-0 truncate font-mono text-xs">{l.reference || l.raw}</span>
                  <span className={l.error ? "flex-1 text-red-700" : "flex-1 truncate"}>
                    {l.error ? errorLabel[l.error] : `${l.product?.name}${l.product?.inStock ? "" : " (rupture, non ajouté)"}`}
                  </span>
                  {!l.error && <span className="sn-num shrink-0 text-sn-ink/70">× {l.quantity}</span>}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-sn-sand-dark px-2 pt-4">
              <span className="sn-num font-[family-name:var(--sn-font-display)] text-2xl font-black text-sn-navy">{mad(total)}</span>
              <SnButton onClick={addAll} disabled={ok.length === 0}>
                Ajouter au panier
              </SnButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
