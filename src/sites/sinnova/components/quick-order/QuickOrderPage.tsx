import * as Tabs from "@radix-ui/react-tabs";
import { ClipboardPaste, History, Keyboard } from "lucide-react";

import { PageHero } from "../common/PageHero";
import { EntryTab } from "./EntryTab";
import { PasteTab } from "./PasteTab";
import { UsualTab } from "./UsualTab";

const tabs = [
  { id: "saisie", label: "Saisie", Icon: Keyboard },
  { id: "coller", label: "Coller une liste", Icon: ClipboardPaste },
  { id: "habituels", label: "Mes habituels", Icon: History },
];

/** /ma/commande-rapide */
export function QuickOrderPage() {
  return (
    <>
      <PageHero
        eyebrow="Commande rapide"
        crumbs={[{ label: "Commande rapide" }]}
        lines={["Vous connaissez", <span key="b" className="text-sn-blue">vos références.</span>]}
        intro="Saisissez-les, collez votre liste ou recommandez vos produits habituels : le panier se remplit en quelques secondes."
        image="quick-order"
      />
      <section aria-label="Commande rapide" className="mx-auto max-w-6xl px-6 pb-28">
        <Tabs.Root defaultValue="saisie">
          <Tabs.List aria-label="Mode de saisie" className="no-scrollbar inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-sn-sand-dark bg-sn-sand-light p-1.5">
            {tabs.map(({ id, label, Icon }) => (
              <Tabs.Trigger
                key={id}
                value={id}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold text-sn-ink/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan data-[state=active]:bg-sn-navy data-[state=active]:text-white"
              >
                <Icon className="size-4" /> {label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <div className="sn-card mt-6 p-4 md:p-8">
            <Tabs.Content value="saisie" className="focus-visible:outline-none">
              <EntryTab />
            </Tabs.Content>
            <Tabs.Content value="coller" className="focus-visible:outline-none">
              <PasteTab />
            </Tabs.Content>
            <Tabs.Content value="habituels" className="focus-visible:outline-none">
              <UsualTab />
            </Tabs.Content>
          </div>
        </Tabs.Root>
      </section>
    </>
  );
}
