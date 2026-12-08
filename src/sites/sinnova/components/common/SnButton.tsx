import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { SnLink } from "./SnLink";

type Variant = "primary" | "light" | "outline" | "outline-light" | "cyan";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  /** Arrow in a circle at the end (signature of the primary button). */
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
}

const variants: Record<Variant, { btn: string; dot: string }> = {
  primary: { btn: "bg-sn-navy text-white hover:bg-sn-navy-deep", dot: "bg-sn-cyan text-sn-navy-deep" },
  light: { btn: "bg-white text-sn-navy-deep hover:bg-sn-sand-light", dot: "bg-sn-navy text-white" },
  cyan: { btn: "bg-sn-cyan text-sn-navy-deep hover:brightness-105", dot: "bg-sn-navy-deep text-white" },
  outline: {
    btn: "border border-sn-ink/20 text-sn-ink hover:border-sn-navy hover:bg-sn-sand-light",
    dot: "bg-sn-navy text-white",
  },
  "outline-light": { btn: "border border-white/25 text-white hover:bg-white/10", dot: "bg-sn-cyan text-sn-navy-deep" },
};

export function snButtonClass(variant: Variant = "primary", size: "md" | "lg" = "md", arrow = true, className?: string) {
  return cn(
    "group/btn inline-flex select-none items-center justify-center gap-3 rounded-full font-semibold transition-[background-color,border-color,filter,transform] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sn-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    size === "lg" ? "h-14 text-base" : "h-12 text-[0.95rem]",
    arrow ? (size === "lg" ? "pl-7 pr-2" : "pl-6 pr-1.5") : size === "lg" ? "px-8" : "px-6",
    variants[variant].btn,
    className,
  );
}

function Inner({ children, variant = "primary", size = "md", arrow = true, icon }: BaseProps) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <span
          aria-hidden
          className={cn(
            "grid shrink-0 place-items-center overflow-hidden rounded-full",
            size === "lg" ? "size-10" : "size-9",
            variants[variant].dot,
          )}
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
        </span>
      )}
    </>
  );
}

/** Internal link styled as a pill button. */
export function SnButtonLink({ to, search, ...props }: BaseProps & { to: string; search?: Record<string, string> }) {
  return (
    <SnLink to={to} {...(search ? { search } : {})} className={snButtonClass(props.variant, props.size, props.arrow ?? true, props.className)}>
      <Inner {...props} />
    </SnLink>
  );
}

/** External link (WhatsApp, tel, mailto) styled as a pill button. */
export function SnButtonA({ href, ...props }: BaseProps & { href: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={snButtonClass(props.variant, props.size, props.arrow ?? true, props.className)}
    >
      <Inner {...props} />
    </a>
  );
}

export function SnButton({
  variant,
  size,
  arrow = true,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  return (
    <button type={type} {...rest} className={snButtonClass(variant, size, arrow, className)}>
      <Inner variant={variant ?? "primary"} size={size ?? "md"} arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
