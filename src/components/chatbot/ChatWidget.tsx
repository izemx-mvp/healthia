import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { useBrand } from "@/lib/brand-context";
import { CountryLink } from "@/lib/links";
import { easeOut } from "@/lib/motion";
import { useUi } from "@/lib/stores/ui";
import { cn } from "@/lib/utils";

import { buildChatScript, type ChatAction } from "./chat-script";

interface Message {
  id: number;
  from: "bot" | "user";
  text: string;
  actions?: ChatAction[];
}

/** Static assistant: an opening message and four quick replies with pre-written answers. */
export function ChatWidget() {
  const brand = useBrand();
  const open = useUi((s) => s.chatOpen);
  const setOpen = useUi((s) => s.setChatOpen);
  const script = useMemo(() => buildChatScript(brand), [brand]);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: script.greeting }]);
  const [typing, setTyping] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const ask = (answerId: string) => {
    const answer = script.answers.find((a) => a.id === answerId);
    if (!answer || typing) return;
    setMessages((m) => [...m, { id: m.length, from: "user", text: answer.question }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: m.length, from: "bot", text: answer.text, actions: answer.actions }]);
    }, 750);
  };

  const actionCls =
    "inline-flex items-center gap-1.5 rounded-full border border-brand-secondary/30 bg-card px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white";

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="dialog"
          aria-label={`Assistant ${brand.name}`}
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.22, ease: easeOut }}
          className="fixed bottom-[9.5rem] right-4 z-50 flex max-h-[min(560px,calc(100dvh-11rem))] w-[calc(100vw-2rem)] max-w-[370px] origin-bottom-right flex-col overflow-hidden rounded-3xl border bg-background shadow-brand-lg sm:right-6"
        >
          <header className="glass flex items-center gap-3 border-b px-4 py-3">
            <span className="relative flex size-10 items-center justify-center rounded-full bg-card shadow-sm">
              <BrandLogo variant="mark" className="size-6" />
              <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-success ring-2 ring-white" aria-hidden />
            </span>
            <div className="flex-1">
              <p className="font-display text-sm font-bold text-primary">Assistant {brand.name}</p>
              <p className="text-xs text-muted-foreground">En ligne · réponses immédiates</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex size-9 items-center justify-center rounded-full text-primary hover:bg-accent"
              aria-label="Fermer l'assistant"
            >
              <X className="size-4" strokeWidth={1.5} />
            </button>
          </header>

          <div ref={listRef} data-lenis-prevent className="flex-1 space-y-3 overflow-y-auto bg-brand-grid px-4 py-4" aria-live="polite">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex flex-col gap-2", m.from === "user" ? "items-end" : "items-start")}
              >
                <p
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                    m.from === "user" ? "rounded-br-md bg-primary text-white" : "rounded-bl-md border bg-card text-foreground",
                  )}
                >
                  {m.text}
                </p>
                {m.actions && (
                  <div className="flex flex-wrap gap-2">
                    {m.actions.map((a) =>
                      a.kind === "link" ? (
                        <CountryLink key={a.label} to={a.to} onClick={() => setOpen(false)} className={actionCls}>
                          {a.label}
                        </CountryLink>
                      ) : (
                        <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={actionCls}>
                          {a.label} <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden />
                        </a>
                      ),
                    )}
                  </div>
                )}
              </motion.div>
            ))}
            {typing && (
              <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md border bg-card px-3.5 py-3" aria-label="L'assistant écrit">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="size-1.5 rounded-full bg-brand-secondary"
                    style={{ animation: `typing-dot 1s ${i * 0.15}s infinite ease-in-out` }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="border-t bg-card px-3 py-3">
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Questions fréquentes
            </p>
            <div className="flex flex-wrap gap-2">
              {script.answers.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  disabled={typing}
                  onClick={() => ask(a.id)}
                  className="rounded-full bg-brand-tint px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white disabled:opacity-50"
                >
                  {a.question}
                </button>
              ))}
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
