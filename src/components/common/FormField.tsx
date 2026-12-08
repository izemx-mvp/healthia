import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const fieldClass =
  "w-full rounded-xl border border-input bg-card px-4 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground/70 focus-visible:border-brand-secondary focus-visible:ring-2 focus-visible:ring-ring/30 aria-[invalid=true]:border-destructive";

interface BaseProps {
  label: string;
  error?: string | undefined;
  hint?: ReactNode;
  required?: boolean;
  className?: string;
}

function Wrapper({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: BaseProps & { id: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-primary">
        {label}
        {required && <span className="text-destructive" aria-hidden> *</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="text-xs font-medium text-destructive">{error}</p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

export function TextField({
  label,
  error,
  hint,
  required,
  className,
  ...input
}: BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, "className">) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} error={error} hint={hint} required={required ?? false} {...(className ? { className } : {})}>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(fieldClass, "h-11")}
        {...input}
      />
    </Wrapper>
  );
}

export function SelectField({
  label,
  error,
  hint,
  required,
  className,
  options,
  placeholder,
  ...select
}: BaseProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, "className"> & { options: string[]; placeholder?: string }) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} error={error} hint={hint} required={required ?? false} {...(className ? { className } : {})}>
      <select
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(fieldClass, "h-11 pr-8")}
        {...select}
      >
        <option value="">{placeholder ?? "Sélectionnez…"}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </Wrapper>
  );
}

export function TextAreaField({
  label,
  error,
  hint,
  required,
  className,
  ...area
}: BaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className">) {
  const id = useId();
  return (
    <Wrapper id={id} label={label} error={error} hint={hint} required={required ?? false} {...(className ? { className } : {})}>
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(fieldClass, "min-h-32 py-3")}
        {...area}
      />
    </Wrapper>
  );
}
