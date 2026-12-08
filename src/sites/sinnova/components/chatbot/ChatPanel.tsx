import { SendHorizontal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { sinnova } from "@/config/brands/sinnova";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

import { useSnUi } from "../../lib/ui-store";
import { SnLink } from "../common/SnLink";
import { matchReply, quickReplies, type QuickReply } from "./answers";

interface Msg {
  id: number;
  from: "bot" | "user";
  text: string;
  link?: QuickReply["link"];
}

const WELCOME: Msg = {
  id: 0,
  from: "bot",
  text: "Bonjour, je suis l'assistant Sinnova. Posez votre question ou choisissez un sujet ci-dessous : livraison, paiement, protocoles, devis… Pour un conseil personnalisé, l'équipe vous répond sur WhatsApp.",
};

/** "Assistant Sinnova": static quick replies with typing dots. No AI, no data sent. */
export function ChatPanel() {
  const open = useSnUi((s) => s.chatOpen);
  const set = useSnUi((s) => s.set);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && set({ chatOpen: false });
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, set]);

  const reply = (userText: string, r: Pick<QuickReply, "answer" | "link">) => {
    if (typing) return;
    setMessages((m) => [...m, { id: m.length, from: "user", text: userText }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: m.length, from: "bot", text: r.answer, ...(r.link ? { link: r.link } : {}) }]);
    }, 800);
  };
  const ask = (r: QuickReply) => reply(r.label, r);
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setDraft("");
    reply(text, matchReply(text));
  };

  if (!open) return null;

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="sn-chat-title"
      className="fixed bottom-24 right-4 z-[75] flex max-h-[min(36rem,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-[28px] bg-sn-sand shadow-[0_30px_80px_-20px_rgb(18_24_58/0.5)] ring-1 ring-sn-sand-dark animate-in fade-in-0 slide-in-from-bottom-4 md:right-6"
    >
      <header className="sn-grain flex items-center gap-3 bg-sn-navy-deep px-5 py-4 text-white">
        <img src={sinnova.logoMark} alt="" width={36} height={36} className="size-9 rounded-full bg-white/10 p-1" />
        <div className="flex-1">
          <h2 id="sn-chat-title" className="font-semibold">Assistant Sinnova</h2>
          <p className="text-xs text-white/65">Réponses rapides · réponse humaine sur WhatsApp</p>
        </div>
        <button type="button" onClick={() => set({ chatOpen: false })} aria-label="Fermer l'assistant" className="grid size-9 place-items-center rounded-full hover:bg-white/10">
          <X className="size-4" />
        </button>
      </header>
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite" data-lenis-prevent>
        {messages.map((m) => (
          <div key={m.id} className={cn("flex", m.from === "user" && "justify-end")}>
            <div
              className={cn(
                "max-w-[85%] rounded-[20px] px-4 py-2.5 text-[0.95rem] leading-relaxed",
                m.from === "bot" ? "rounded-bl-md bg-sn-sand-light text-sn-ink ring-1 ring-sn-sand-dark" : "rounded-br-md bg-sn-navy text-white",
              )}
            >
              {m.text}
              {m.link && (
                <SnLink to={m.link.to} onClick={() => set({ chatOpen: false })} className="mt-2 block font-semibold text-sn-navy underline underline-offset-4">
                  {m.link.label}
                </SnLink>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex" aria-label="L'assistant écrit">
            <div className="flex gap-1 rounded-[20px] rounded-bl-md bg-sn-sand-light px-4 py-3.5 ring-1 ring-sn-sand-dark">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-2 animate-bounce rounded-full bg-sn-blue" style={{ animationDelay: `${i * 140}ms` }} />
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="border-t border-sn-sand-dark p-3">
        <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3 pb-1" data-lenis-prevent>
          {quickReplies.map((r) => (
            <button
              key={r.id}
              type="button"
              disabled={typing}
              onClick={() => ask(r)}
              className="h-9 shrink-0 rounded-full border border-sn-navy/20 bg-sn-sand-light px-3.5 text-sm font-medium text-sn-navy hover:border-sn-navy disabled:opacity-50"
            >
              {r.label}
            </button>
          ))}
        </div>
        <form onSubmit={send} className="mt-3 flex items-center gap-2">
          <label htmlFor="sn-chat-input" className="sr-only">
            Votre question
          </label>
          <input
            id="sn-chat-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Écrivez votre question…"
            autoComplete="off"
            maxLength={200}
            className="h-11 min-w-0 flex-1 rounded-full border border-sn-sand-dark bg-white px-4 text-[0.95rem] text-sn-ink placeholder:text-sn-ink/40 focus-visible:border-sn-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan/40"
          />
          <button
            type="submit"
            disabled={!draft.trim() || typing}
            aria-label="Envoyer"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-sn-navy text-white transition-opacity disabled:opacity-40"
          >
            <SendHorizontal className="size-4" />
          </button>
        </form>
        <a href={whatsappUrl(sinnova)} target="_blank" rel="noopener noreferrer" className="mt-2 flex h-10 items-center justify-center rounded-full text-sm font-semibold text-sn-navy hover:bg-sn-sand-light">
          Parler à l'équipe sur WhatsApp
        </a>
      </div>
    </section>
  );
}
