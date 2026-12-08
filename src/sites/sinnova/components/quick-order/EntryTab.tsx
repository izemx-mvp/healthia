import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import type { Product } from "@/data/products";
import { getPrice } from "@/lib/catalog";
import { useCart } from "@/lib/stores/cart";

import { defaultVariant } from "../../lib/protocol";
import { useSnUi } from "../../lib/ui-store";
import { mad } from "../common/Price";
import { SnButton } from "../common/SnButton";
import { RefAutocomplete } from "./RefAutocomplete";

interface Row {
  key: number;
  product: Product | null;
  qty: number;
}

let nextKey = 1;
const emptyRow = (): Row => ({ key: nextKey++, product: null, qty: 1 });

/** "Saisie" tab: a table of references with autocomplete, quantities and totals. */
export function EntryTab() {
  const [rows, setRows] = useState<Row[]>(() => [emptyRow(), emptyRow(), emptyRow()]);
  const add = useCart((s) => s.add);
  const setUi = useSnUi((s) => s.set);
  const filled = rows.filter((r): r is Row & { product: Product } => r.product !== null && r.qty > 0);
  const total = filled.reduce((s, r) => s + (getPrice(r.product, "ma")?.final ?? 0) * r.qty, 0);
  const patch = (key: number, p: Partial<Row>) => setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...p } : r)));

  const submit = () => {
    for (const r of filled) add(r.product.slug, r.qty, defaultVariant(r.product));
    toast.success(`${filled.length} produit${filled.length > 1 ? "s" : ""} ajouté${filled.length > 1 ? "s" : ""} au panier`, {
      action: { label: "Voir le panier", onClick: () => setUi({ cartOpen: true }) },
    });
    setRows([emptyRow(), emptyRow(), emptyRow()]);
  };

  return (
    <div>
      <div className="hidden grid-cols-[1fr_6rem_8rem_8rem_2.75rem] gap-3 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-sn-ink/55 md:grid">
        <span>Référence</span>
        <span>Quantité</span>
        <span className="text-right">Prix unitaire</span>
        <span className="text-right">Total</span>
        <span />
      </div>
      <ul className="space-y-2">
        {rows.map((r, i) => {
          const unit = r.product ? (getPrice(r.product, "ma")?.final ?? 0) : 0;
          return (
            <li key={r.key} className="grid grid-cols-[1fr_5rem_2.75rem] items-center gap-2 rounded-[24px] bg-sn-sand-light p-2 ring-1 ring-sn-sand-dark md:grid-cols-[1fr_6rem_8rem_8rem_2.75rem] md:gap-3">
              <div className="col-span-3 md:col-span-1">
                <RefAutocomplete label={`Référence, ligne ${i + 1}`} value={r.product} onSelect={(p) => patch(r.key, { product: p })} />
                {r.product && <p className="mt-1 truncate pl-4 text-xs text-sn-ink/60">{r.product.name}{r.product.inStock ? "" : " · rupture"}</p>}
              </div>
              <label className="sr-only" htmlFor={`qty-${r.key}`}>Quantité, ligne {i + 1}</label>
              <input
                id={`qty-${r.key}`}
                inputMode="numeric"
                value={r.qty}
                onChange={(e) => patch(r.key, { qty: Math.min(99, Number(e.target.value.replace(/\D/g, "")) || 0) })}
                className="sn-num h-11 rounded-full border border-sn-sand-dark bg-white text-center outline-none focus:border-sn-navy"
              />
              <span className="sn-num hidden text-right text-sm text-sn-ink/70 md:block">{r.product ? mad(unit) : "—"}</span>
              <span className="sn-num text-right font-semibold md:block">{r.product ? mad(unit * r.qty) : <span className="text-sn-ink/40">—</span>}</span>
              <button
                type="button"
                onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((x) => x.key !== r.key) : [emptyRow()]))}
                aria-label={`Supprimer la ligne ${i + 1}`}
                className="grid size-11 place-items-center rounded-full text-sn-ink/50 hover:bg-sn-sand-dark hover:text-sn-ink"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => setRows((rs) => [...rs, emptyRow()])} className="mt-3 inline-flex h-11 items-center gap-2 rounded-full px-4 font-semibold text-sn-navy hover:bg-sn-sand-dark/60">
        <Plus className="size-4" /> Ajouter une ligne
      </button>
      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[28px] bg-sn-navy p-5 text-white sm:flex-row sm:items-center">
        <p>
          <span className="text-white/70">{filled.length} produit{filled.length > 1 ? "s" : ""} · </span>
          <span className="sn-num font-[family-name:var(--sn-font-display)] text-2xl font-black">{mad(total)}</span>
        </p>
        <SnButton variant="cyan" disabled={filled.length === 0} onClick={submit}>
          Ajouter au panier
        </SnButton>
      </div>
    </div>
  );
}
