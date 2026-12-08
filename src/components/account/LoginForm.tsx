import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { TextField } from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { AuthError } from "@/lib/auth-service";
import { CountryLink, useCountryNavigate } from "@/lib/links";
import { useAuth } from "@/lib/stores/auth";

export function LoginForm() {
  const { login } = useAuth();
  const navigate = useCountryNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError("Renseignez votre e-mail et votre mot de passe.");
      return;
    }
    setPending(true);
    try {
      const user = await login(email, password);
      toast.success(`Bienvenue, ${user.nom}`);
      void navigate("/compte");
    } catch (err) {
      setError(err instanceof AuthError ? err.message : "Connexion impossible pour le moment.");
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <TextField label="E-mail" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField
        label="Mot de passe"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {error && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Connexion…" : "Se connecter"}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        Pas encore de compte ?{" "}
        <CountryLink to="/compte/inscription" className="font-semibold text-brand-secondary link-underline">
          Créer mon compte pro
        </CountryLink>
      </p>
    </form>
  );
}
