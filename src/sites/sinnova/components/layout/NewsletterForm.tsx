import { Check } from "lucide-react";
import { useState } from "react";

/** Newsletter sign-up (mocked: no e-mail service connected yet; the address stays in the browser). */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      return;
    }
    setState("done");
  };

  if (state === "done") {
    return (
      <p role="status" className="mt-5 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-3 text-sm">
        <Check className="size-4 text-sn-cyan" /> Merci, votre inscription est bien prise en compte.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="mt-5">
      <label htmlFor="sn-newsletter" className="sr-only">
        Adresse e-mail
      </label>
      <div className="flex rounded-full border border-white/15 bg-white/5 p-1.5 focus-within:border-sn-cyan">
        <input
          id="sn-newsletter"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="votre@cabinet.ma"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? "sn-newsletter-error" : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 text-white outline-none placeholder:text-white/40"
        />
        <button type="submit" className="h-11 rounded-full bg-sn-cyan px-5 text-sm font-semibold text-sn-navy-deep hover:brightness-105">
          S'inscrire
        </button>
      </div>
      {state === "error" && (
        <p id="sn-newsletter-error" className="mt-2 pl-4 text-sm text-sn-cyan">
          Saisissez une adresse e-mail valide.
        </p>
      )}
    </form>
  );
}
