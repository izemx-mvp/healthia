import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { AuthError } from "@/lib/auth-service";
import { useAuth } from "@/lib/stores/auth";
import { isEmail } from "@/lib/validation";

import { SnButton } from "../common/SnButton";
import { SnInput } from "../common/SnField";
import { SnLink } from "../common/SnLink";
import { AuthShell } from "./AuthShell";

/** /ma/compte/connexion */
export function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<{ email?: string; password?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof error = {};
    if (!isEmail(email)) errs.email = "Adresse e-mail invalide.";
    if (!password) errs.password = "Saisissez votre mot de passe.";
    setError(errs);
    if (errs.email || errs.password) return;
    setBusy(true);
    try {
      await login(email.trim(), password);
      void navigate({ to: "/ma/compte" });
    } catch (err) {
      setError({ form: err instanceof AuthError ? err.message : "Connexion impossible, réessayez." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Connexion" intro="Accédez à vos commandes, vos favoris et vos produits habituels.">
      <form onSubmit={submit} noValidate className="space-y-4">
        {error.form && (
          <p role="alert" className="rounded-[18px] bg-red-50 px-4 py-3 text-sm text-red-800">
            {error.form}
          </p>
        )}
        <SnInput id="lg-email" label="E-mail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error.email} />
        <SnInput id="lg-password" label="Mot de passe" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={error.password} />
        <SnButton type="submit" size="lg" disabled={busy} className="w-full justify-between">
          {busy ? "Connexion…" : "Se connecter"}
        </SnButton>
      </form>
      <p className="mt-6 text-sm text-sn-ink/70">
        Pas encore de compte ?{" "}
        <SnLink to="/ma/compte/inscription" className="font-semibold text-sn-navy underline underline-offset-4">
          Créer un compte pro
        </SnLink>
      </p>
    </AuthShell>
  );
}
