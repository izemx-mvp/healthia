import { MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

import { useSnUi } from "../../lib/ui-store";
import { ChatPanel } from "../chatbot/ChatPanel";

function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

/** WhatsApp and assistant launchers (bottom right); hidden while the menu, cart or search is open. */
export function FloatingActions() {
  const hidden = useSnUi((s) => s.menuOpen || s.cartOpen || s.searchOpen);
  const chatOpen = useSnUi((s) => s.chatOpen);
  const set = useSnUi((s) => s.set);
  // Small "Une question ?" bubble, once per visit, a few seconds after arriving.
  const [teaser, setTeaser] = useState(false);
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("sn:chat-teaser") === "1";
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const id = window.setTimeout(() => setTeaser(true), 6000);
    return () => window.clearTimeout(id);
  }, []);
  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem("sn:chat-teaser", "1");
    } catch {
      /* storage unavailable */
    }
  };
  useEffect(() => {
    if (chatOpen) dismissTeaser();
  }, [chatOpen]);

  return (
    <>
      <ChatPanel />
      <div
        className={cn(
          "fixed bottom-5 right-4 z-[75] flex flex-col items-end gap-3 transition-[opacity,transform] duration-300 md:bottom-6 md:right-6",
          hidden && "pointer-events-none translate-y-4 opacity-0",
        )}
        aria-hidden={hidden || undefined}
      >
        <a
          href={whatsappUrl(sinnova)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Écrire à Sinnova sur WhatsApp"
          tabIndex={hidden ? -1 : 0}
          className="grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105"
        >
          <WhatsappIcon className="size-7" />
        </a>
        {teaser && !chatOpen && (
          <div className="relative mr-1 max-w-[15rem] rounded-[20px] rounded-br-md bg-sn-sand-light px-4 py-3 text-sm text-sn-ink shadow-[0_20px_50px_-20px_rgb(18_24_58/0.5)] ring-1 ring-sn-sand-dark animate-in fade-in-0 slide-in-from-bottom-2">
            <button
              type="button"
              onClick={() => set({ chatOpen: true })}
              className="text-left focus-visible:outline-none"
            >
              <span className="block font-semibold text-sn-navy">Une question ?</span>
              Livraison, paiement, protocoles : l'assistant vous répond.
            </button>
            <button
              type="button"
              onClick={dismissTeaser}
              aria-label="Masquer"
              className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-sn-navy text-white"
            >
              <X className="size-3" />
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => set({ chatOpen: !chatOpen })}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? "Fermer l'assistant" : "Ouvrir l'assistant Sinnova"}
          tabIndex={hidden ? -1 : 0}
          className="grid size-14 place-items-center rounded-full bg-sn-navy text-white shadow-lg shadow-sn-navy/30 ring-4 ring-sn-cyan/20 transition-transform hover:scale-105"
        >
          {chatOpen ? <X className="size-6" /> : <MessageCircle className="size-6" />}
        </button>
      </div>
    </>
  );
}
