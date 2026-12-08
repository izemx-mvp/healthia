import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Search, X } from "lucide-react";

import { sinnova } from "@/config/brands/sinnova";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

import { footerColumns, mainNav } from "../../data/navigation";
import { solutions } from "../../data/solutions";
import { useSnUi } from "../../lib/ui-store";
import { SnLink } from "../common/SnLink";
import { SnLogo } from "../common/SnLogo";

/** Full-screen navy menu (mobile and tablet). */
export function MobileMenu() {
  const open = useSnUi((s) => s.menuOpen);
  const set = useSnUi((s) => s.set);
  const close = () => set({ menuOpen: false });

  return (
    <Dialog.Root open={open} onOpenChange={(v) => set({ menuOpen: v })}>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="sn-grain fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-sn-navy-deep text-white data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-4 data-[state=closed]:animate-out data-[state=closed]:fade-out-0"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-20 items-center justify-between px-6">
            <SnLink to="/ma" onClick={close} aria-label="Sinnova, accueil">
              <SnLogo light className="h-7" />
            </SnLink>
            <Dialog.Close className="grid size-11 place-items-center rounded-full bg-white text-sn-navy-deep" aria-label="Fermer le menu">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <button
            type="button"
            onClick={() => set({ menuOpen: false, searchOpen: true })}
            className="mx-6 flex h-12 items-center gap-3 rounded-full border border-white/15 bg-white/5 px-5 text-left text-white/70"
          >
            <Search className="size-4" /> Rechercher un produit, une référence…
          </button>
          <nav aria-label="Menu mobile" className="flex-1 px-6 py-8">
            <ul className="space-y-1">
              {mainNav.map((item, i) => (
                <li key={item.to} className="animate-in fade-in-0 slide-in-from-bottom-3 fill-mode-both" style={{ animationDelay: `${80 + i * 50}ms` }}>
                  <SnLink
                    to={item.to}
                    onClick={close}
                    className="group flex items-center justify-between border-b border-white/10 py-4 font-[family-name:var(--sn-font-display)] text-4xl font-black tracking-tight"
                  >
                    {item.label}
                    <ArrowUpRight className="size-6 text-sn-cyan transition-transform group-hover:translate-x-1" />
                  </SnLink>
                </li>
              ))}
            </ul>
            <p className="sn-eyebrow mt-10 text-sn-mist">Solutions</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {solutions.map((s) => (
                <li key={s.slug}>
                  <SnLink to={`/ma/solutions/${s.slug}`} onClick={close} className="inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-sm">
                    {s.short}
                  </SnLink>
                </li>
              ))}
            </ul>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-white/75">
              {(footerColumns[3]?.links ?? []).concat(footerColumns[2]?.links ?? []).map((l) => (
                <li key={l.to}>
                  <SnLink to={l.to} onClick={close} className="hover:text-white">
                    {l.label}
                  </SnLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid grid-cols-2 gap-3 p-6">
            <a href={whatsappUrl(sinnova)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center rounded-full bg-sn-cyan font-semibold text-sn-navy-deep">
              WhatsApp
            </a>
            <a href={telHref(sinnova.contact.phone)} className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 font-semibold">
              Appeler
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
