import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface FormDialogProps {
  trigger: ReactNode;
  title: string;
  description: string;
  submitLabel: string;
  successTitle: string;
  successText: string;
  /** Returns true when the form is valid; the form is frontend only for now. */
  onSubmit: (e: FormEvent<HTMLFormElement>) => boolean;
  children: ReactNode;
  footer?: ReactNode;
}

/** Modal form (event registration, job application) with a success state. */
export function FormDialog({ trigger, title, description, submitLabel, successTitle, successText, onSubmit, children, footer }: FormDialogProps) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setDone(false);
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-h-[90dvh] max-w-lg overflow-y-auto rounded-3xl sm:rounded-3xl" data-lenis-prevent>
        {done ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto size-12 text-success" strokeWidth={1.5} aria-hidden />
            <DialogTitle className="mt-4 font-display text-2xl font-bold text-primary">{successTitle}</DialogTitle>
            <DialogDescription className="mt-2">{successText}</DialogDescription>
            {footer && <div className="mt-6">{footer}</div>}
            <Button className="mt-6" variant="outline" onClick={() => setOpen(false)}>
              Fermer
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-2xl font-bold text-primary">{title}</DialogTitle>
              <DialogDescription>{description}</DialogDescription>
            </DialogHeader>
            <form
              noValidate
              className="mt-2 grid gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (onSubmit(e)) setDone(true);
              }}
            >
              {children}
              <Button type="submit" size="lg" className="mt-2 w-full">
                {submitLabel}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
