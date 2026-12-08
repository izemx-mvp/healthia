import { MessageCircle, X } from "lucide-react";

import { ChatWidget } from "@/components/chatbot/ChatWidget";
import { WhatsappIcon } from "@/components/common/SocialIcons";
import { useBrand } from "@/lib/brand-context";
import { useUi } from "@/lib/stores/ui";
import { whatsappUrl } from "@/lib/whatsapp";

/** Bottom-right stack: chatbot launcher on top, WhatsApp below. */
export function FloatingButtons() {
  const brand = useBrand();
  const chatOpen = useUi((s) => s.chatOpen);
  const setChatOpen = useUi((s) => s.setChatOpen);

  const base =
    "inline-flex size-14 items-center justify-center rounded-full text-white shadow-brand-lg transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-offset-4";

  return (
    <>
      <ChatWidget />
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:right-6">
        <button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          className={`${base} bg-primary`}
          aria-expanded={chatOpen}
          aria-label={chatOpen ? "Fermer l'assistant" : `Ouvrir l'assistant ${brand.name}`}
        >
          {chatOpen ? <X className="size-6" strokeWidth={1.5} /> : <MessageCircle className="size-6" strokeWidth={1.5} />}
        </button>
        <a
          href={whatsappUrl(brand, `Bonjour ${brand.name}, j'ai une question.`)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-whatsapp`}
          aria-label={`Écrire à ${brand.name} sur WhatsApp`}
        >
          <WhatsappIcon className="size-6" />
        </a>
      </div>
    </>
  );
}
