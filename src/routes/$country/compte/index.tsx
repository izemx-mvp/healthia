import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { Dashboard } from "@/components/account/Dashboard";
import { Container } from "@/components/common/Container";
import { useCountryNavigate } from "@/lib/links";
import { pageHead } from "@/lib/seo";
import { useAuth } from "@/lib/stores/auth";
import { useHydrated } from "@/lib/stores/ui";

export const Route = createFileRoute("/$country/compte/")({
  head: ({ params }) =>
    pageHead(params.country, {
      title: "Mon espace pro",
      description: "Vos commandes, vos favoris et vos fiches techniques.",
      path: "/compte",
      noindex: true,
    }),
  component: AccountPage,
});

function AccountPage() {
  const hydrated = useHydrated();
  const { user } = useAuth();
  const navigate = useCountryNavigate();

  // Auth lives in localStorage (mock): decide once the stores are hydrated.
  useEffect(() => {
    if (hydrated && !user) void navigate("/compte/connexion");
  }, [hydrated, user, navigate]);

  if (!hydrated || !user) {
    return (
      <Container className="py-14">
        <h1 className="sr-only">Mon espace pro</h1>
        <div className="h-56 animate-pulse rounded-[2rem] bg-muted" aria-hidden />
      </Container>
    );
  }
  return <Dashboard user={user} />;
}
