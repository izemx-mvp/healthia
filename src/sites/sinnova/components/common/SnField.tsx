import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface Wrap {
  id: string;
  label: string;
  error?: string | undefined;
  hint?: string;
  className?: string;
  children?: ReactNode;
}

const control =
  "w-full rounded-[18px] border bg-white px-4 text-[0.95rem] text-sn-ink outline-none transition-colors placeholder:text-sn-ink/35 focus:border-sn-navy focus-visible:ring-2 focus-visible:ring-sn-cyan/40";

function Frame({ id, label, error, hint, className, children }: Wrap) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-sn-ink">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-sn-ink/55">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export function SnInput({ id, label, error, hint, className, ...rest }: Wrap & Omit<InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <Frame id={id} label={label} error={error} {...(hint ? { hint } : {})} {...(className ? { className } : {})}>
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "h-12", error ? "border-red-600" : "border-sn-sand-dark")}
        {...rest}
      />
    </Frame>
  );
}

export function SnSelect({ id, label, error, hint, className, children, ...rest }: Wrap & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id">) {
  return (
    <Frame id={id} label={label} error={error} {...(hint ? { hint } : {})} {...(className ? { className } : {})}>
      <select
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "h-12", error ? "border-red-600" : "border-sn-sand-dark")}
        {...rest}
      >
        {children}
      </select>
    </Frame>
  );
}

export function SnTextarea({ id, label, error, hint, className, ...rest }: Wrap & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return (
    <Frame id={id} label={label} error={error} {...(hint ? { hint } : {})} {...(className ? { className } : {})}>
      <textarea
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(control, "min-h-32 py-3", error ? "border-red-600" : "border-sn-sand-dark")}
        {...rest}
      />
    </Frame>
  );
}

/** Large selectable card used as a radio (delivery, payment, subject…). */
export function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  title,
  text,
  aside,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  text?: string;
  aside?: ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex cursor-pointer gap-4 rounded-[22px] border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-sn-cyan",
        checked ? "border-sn-navy bg-white" : "border-sn-sand-dark bg-sn-sand-light hover:border-sn-navy/40",
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span aria-hidden className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2", checked ? "border-sn-navy" : "border-sn-ink/30")}>
        {checked && <span className="size-2.5 rounded-full bg-sn-navy" />}
      </span>
      <span className="flex-1">
        <span className="block font-semibold">{title}</span>
        {text && <span className="mt-0.5 block text-sm text-sn-ink/65">{text}</span>}
      </span>
      {aside}
    </label>
  );
}
