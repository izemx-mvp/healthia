import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { springDrawer } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SlideOverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: string;
  side?: "right" | "left";
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/** Accessible side panel (Radix dialog) sliding in with a spring. */
export function SlideOver({
  open,
  onOpenChange,
  title,
  description,
  side = "right",
  children,
  footer,
  className,
}: SlideOverProps) {
  const reduce = useReducedMotion();
  const off = side === "right" ? "100%" : "-100%";
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-brand-ink/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </DialogPrimitive.Overlay>
            <DialogPrimitive.Content asChild forceMount {...(description ? {} : { "aria-describedby": undefined })}>
              <motion.div
                className={cn(
                  "fixed inset-y-0 z-50 flex w-full max-w-md flex-col bg-background shadow-brand-lg outline-none",
                  side === "right" ? "right-0" : "left-0",
                  className,
                )}
                initial={reduce ? { opacity: 0 } : { x: off }}
                animate={reduce ? { opacity: 1 } : { x: 0 }}
                exit={reduce ? { opacity: 0 } : { x: off }}
                transition={reduce ? { duration: 0.15 } : springDrawer}
              >
                <div className="flex items-center justify-between border-b px-5 py-4">
                  <DialogPrimitive.Title className="font-display text-lg font-bold text-primary">{title}</DialogPrimitive.Title>
                  <DialogPrimitive.Close
                    className="inline-flex size-10 items-center justify-center rounded-full text-primary hover:bg-accent"
                    aria-label="Fermer"
                  >
                    <X className="size-5" strokeWidth={1.5} />
                  </DialogPrimitive.Close>
                </div>
                {description && <DialogPrimitive.Description className="sr-only">{description}</DialogPrimitive.Description>}
                <div className="flex-1 overflow-y-auto overscroll-contain" data-lenis-prevent>{children}</div>
                {footer && <div className="border-t bg-card px-5 py-4">{footer}</div>}
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
