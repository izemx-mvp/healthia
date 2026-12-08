import type { Brand } from "@/config/brands";
import { getManufacturer } from "@/data/manufacturers";
import type { Product } from "@/data/products";

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c);

/**
 * Builds a printable product sheet (HTML) from the catalogue data and downloads it.
 * Manufacturer technical sheets and SDS files can be attached later in products.ts.
 */
export function downloadProductSheet(product: Product, brand: Brand): void {
  const m = getManufacturer(product.brand);
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
  const rows = Object.entries(product.specs)
    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
    .join("");
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Fiche produit — ${esc(product.name)}</title>
<style>body{font:14px/1.6 system-ui,sans-serif;color:black;max-width:760px;margin:40px auto;padding:0 24px}h1{color:black;margin-bottom:4px}h2{color:black;font-size:16px;margin-top:28px;border-bottom:1px solid gainsboro;padding-bottom:4px}th{text-align:left;padding:6px 16px 6px 0;color:dimgray;vertical-align:top}td{padding:6px 0}.meta{color:dimgray}footer{margin-top:40px;font-size:12px;color:gray}</style></head>
<body><p class="meta">${esc(m?.name ?? "")}</p><h1>${esc(product.name)}</h1>
<p class="meta">Réf. ${esc(product.reference)} · ${esc(product.packaging)}</p>
<h2>Description</h2><p>${esc(product.description)}</p>
<h2>Indications</h2>${list(product.indications)}
<h2>Mode d'emploi</h2>${list(product.instructions)}
<h2>Caractéristiques techniques</h2><table>${rows}</table>
<footer>Document établi par ${esc(brand.legalName)} — ${esc(brand.contact.address)} — ${esc(brand.contact.phone)}. Se référer à la notice du fabricant avant utilisation.</footer>
</body></html>`;
  const url = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `fiche-produit-${product.slug}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
