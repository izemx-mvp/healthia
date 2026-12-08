import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Product } from "@/data/products";

import { ProductDocuments } from "./ProductDocuments";

const trigger =
  "shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-none";

export function ProductTabs({ product }: { product: Product }) {
  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="glass-card no-scrollbar flex h-auto w-full justify-start gap-1 overflow-x-auto rounded-full p-1.5">
        <TabsTrigger value="description" className={trigger}>Description</TabsTrigger>
        <TabsTrigger value="indications" className={trigger}>Indications</TabsTrigger>
        <TabsTrigger value="emploi" className={trigger}>Mode d'emploi</TabsTrigger>
        <TabsTrigger value="specs" className={trigger}>Caractéristiques techniques</TabsTrigger>
        <TabsTrigger value="documents" className={trigger}>Documents</TabsTrigger>
      </TabsList>
      <div className="glass-card mt-6 rounded-[1.75rem] p-6 sm:p-10">
        <TabsContent value="description" className="mt-0 max-w-3xl text-foreground/85">
          <p>{product.description}</p>
          {product.shades.length > 0 && (
            <p className="mt-4 text-sm text-muted-foreground">
              Teintes disponibles : <span className="font-medium text-primary">{product.shades.join(", ")}</span>
            </p>
          )}
        </TabsContent>
        <TabsContent value="indications" className="mt-0">
          <ul className="grid gap-3 sm:grid-cols-2">
            {product.indications.map((i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-accent" aria-hidden />
                {i}
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="emploi" className="mt-0">
          <ol className="space-y-4">
            {product.instructions.map((s, i) => (
              <li key={s} className="flex gap-4 text-sm">
                <span className="bg-night-lab flex size-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-semibold text-brand-accent tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-1">{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs text-muted-foreground">Se référer à la notice du fabricant avant toute utilisation.</p>
        </TabsContent>
        <TabsContent value="specs" className="mt-0">
          <p className="mb-4 flex items-center justify-between text-readout text-brand-secondary">
            <span>Fiche technique</span>
            <span className="h-2 w-24 bg-ruler opacity-70" aria-hidden />
          </p>
          <table className="w-full font-mono text-[13px]">
            <caption className="sr-only">Caractéristiques techniques de {product.name}</caption>
            <tbody className="divide-y divide-brand-secondary/10 border-y border-brand-secondary/15">
              <tr>
                <th scope="row" className="w-1/3 py-3 pr-4 text-left font-medium text-brand-secondary">Référence</th>
                <td className="py-3">{product.reference}</td>
              </tr>
              {Object.entries(product.specs).map(([k, v]) => (
                <tr key={k}>
                  <th scope="row" className="w-1/3 py-3 pr-4 text-left align-top font-medium text-brand-secondary">{k}</th>
                  <td className="py-3">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TabsContent>
        <TabsContent value="documents" className="mt-0">
          <ProductDocuments product={product} />
        </TabsContent>
      </div>
    </Tabs>
  );
}
