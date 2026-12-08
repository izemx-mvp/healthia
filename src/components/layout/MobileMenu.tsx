import { useRouterState } from "@tanstack/react-router";
import { Heart, Phone, UserRound, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { UseIcon } from "@/components/common/UseIcon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { manufacturers } from "@/data/manufacturers";
import { clinicalUses } from "@/data/uses";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";
import { easeOut } from "@/lib/motion";
import { mainNav } from "@/lib/navigation";
import { useUi } from "@/lib/stores/ui";
import { telHref, whatsappUrl } from "@/lib/whatsapp";

const rowClass =
  "flex items-center justify-between border-b py-4 font-display text-xl font-semibold text-primary";

export function MobileMenu() {
  const brand = useBrand();
  const open = useUi((s) => s.mobileMenuOpen);
  const setOpen = useUi((s) => s.setMobileMenuOpen);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const close = () => setOpen(false);

  useEffect(() => setOpen(false), [pathname, setOpen]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-lenis-prevent
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: easeOut }}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background lg:hidden"
        >
          <div className="flex h-[68px] shrink-0 items-center justify-between border-b px-5">
            <BrandLogo className="h-8" />
            <button
              type="button"
              onClick={close}
              autoFocus
              className="inline-flex size-10 items-center justify-center rounded-full text-primary hover:bg-accent"
              aria-label="Fermer le menu"
            >
              <X className="size-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="flex-1 px-5 pb-8">
            <Accordion type="single" collapsible>
              {mainNav.map((item) =>
                item.mega ? (
                  <AccordionItem key={item.label} value={item.mega}>
                    <AccordionTrigger className="py-4 font-display text-xl font-semibold text-primary hover:no-underline">
                      {item.label}
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="grid gap-1 pb-2">
                        {item.mega === "brands"
                          ? manufacturers.map((m) => (
                              <li key={m.slug}>
                                <CountryLink to={`/marques/${m.slug}`} onClick={close} className="block rounded-xl px-3 py-2.5 hover:bg-accent">
                                  <span className="block font-semibold text-primary">{m.name}</span>
                                  <span className="text-xs text-muted-foreground">{m.specialty}</span>
                                </CountryLink>
                              </li>
                            ))
                          : clinicalUses.map((u) => (
                              <li key={u.slug}>
                                <CountryLink
                                  to={`/utilisations/${u.slug}`}
                                  onClick={close}
                                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-primary hover:bg-accent"
                                >
                                  <UseIcon name={u.icon} className="size-4 text-brand-secondary" />
                                  {u.name}
                                </CountryLink>
                              </li>
                            ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                ) : (
                  <CountryLink key={item.label} to={item.to} onClick={close} className={rowClass}>
                    {item.label}
                  </CountryLink>
                ),
              )}
            </Accordion>
            <CountryLink to="/evenements" onClick={close} className={rowClass}>
              Événements
            </CountryLink>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <CountryLink to="/compte" onClick={close} className="flex items-center gap-2 rounded-2xl border bg-card p-4 text-sm font-semibold text-primary">
                <UserRound className="size-4" strokeWidth={1.5} aria-hidden /> Espace pro
              </CountryLink>
              <CountryLink to="/favoris" onClick={close} className="flex items-center gap-2 rounded-2xl border bg-card p-4 text-sm font-semibold text-primary">
                <Heart className="size-4" strokeWidth={1.5} aria-hidden /> Favoris
              </CountryLink>
              <a href={telHref(brand.contact.phone)} className="flex items-center gap-2 rounded-2xl bg-primary p-4 text-sm font-semibold text-white">
                <Phone className="size-4" strokeWidth={1.5} aria-hidden /> Appeler
              </a>
              <a
                href={whatsappUrl(brand, `Bonjour ${brand.name}, j'ai une question.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-2xl bg-brand-ink p-4 text-sm font-semibold text-white"
              >
                <WhatsappIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
