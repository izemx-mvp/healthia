import { useNavigate } from "@tanstack/react-router";
import { ClipboardList, Heart, LogOut, Zap } from "lucide-react";

import { sinnova } from "@/config/brands/sinnova";
import { formatDate } from "@/lib/format";
import { useAuth } from "@/lib/stores/auth";
import { useOrders } from "@/lib/stores/orders";
import { useWishlist } from "@/lib/stores/wishlist";

import { useSnHydrated } from "../../lib/ui-store";
import { mad } from "../common/Price";
import { SnButtonLink } from "../common/SnButton";
import { SnLink } from "../common/SnLink";

/** /ma/compte — bento dashboard (or an invitation to log in). */
export function AccountDashboard() {
  const hydrated = useSnHydrated();
  const { user, logout } = useAuth();
  const orders = useOrders((s) => s.orders);
  const favs = useWishlist((s) => s.slugs.length);
  const navigate = useNavigate();

  if (!hydrated) return <div className="min-h-[70vh]" />;

  if (!user) {
    return (
      <section className="mx-auto max-w-3xl px-6 pb-28 pt-40 text-center">
        <p className="sn-eyebrow justify-center text-sn-navy">Mon compte</p>
        <h1 className="sn-title mt-5">Connectez-vous à votre espace.</h1>
        <p className="mt-5 text-lg text-sn-ink/70">Retrouvez vos commandes, vos favoris et recommandez vos habituels en un clic.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <SnButtonLink to="/ma/compte/connexion">Se connecter</SnButtonLink>
          <SnButtonLink to="/ma/compte/inscription" variant="outline" arrow={false}>Créer un compte pro</SnButtonLink>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 pb-28 pt-32 md:pt-40">
      <p className="sn-eyebrow text-sn-navy">Mon compte</p>
      <h1 className="sn-title mt-5">
        Bonjour, <span className="text-sn-blue">{user.nom.split(" ")[0]}.</span>
      </h1>
      <div className="mt-12 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
        <div data-theme="dark" className="sn-grain relative overflow-hidden rounded-[30px] bg-sn-navy-deep p-8 text-white md:col-span-6 lg:col-span-5">
          <p className="sn-eyebrow text-sn-mist">Cabinet</p>
          <p className="mt-4 font-[family-name:var(--sn-font-display)] text-3xl font-black">{user.cabinet}</p>
          <dl className="mt-6 space-y-2 text-sm text-white/75">
            <div><dt className="inline text-white/50">Spécialité : </dt><dd className="inline">{user.specialite}</dd></div>
            <div><dt className="inline text-white/50">Ville : </dt><dd className="inline">{user.wilaya}</dd></div>
            <div><dt className="inline text-white/50">E-mail : </dt><dd className="inline">{user.email}</dd></div>
            <div><dt className="inline text-white/50">Téléphone : </dt><dd className="inline">{user.telephone}</dd></div>
            {user.extra?.["ice"] && <div><dt className="inline text-white/50">ICE : </dt><dd className="inline sn-num">{user.extra["ice"]}</dd></div>}
          </dl>
          <button
            type="button"
            onClick={() => void logout().then(() => navigate({ to: "/ma" }))}
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold hover:bg-white/10"
          >
            <LogOut className="size-4" /> Se déconnecter
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 md:col-span-6 lg:col-span-7">
        {[
          { to: "/ma/commande-rapide", Icon: Zap, title: "Commande rapide", text: "Saisie, liste ou habituels" },
          { to: "/ma/favoris", Icon: Heart, title: "Favoris", text: `${favs} produit${favs > 1 ? "s" : ""}` },
          { to: "/ma/solutions", Icon: ClipboardList, title: "Protocoles", text: "6 solutions cliniques" },
        ].map(({ to, Icon, title, text }) => (
          <SnLink key={to} to={to} className="sn-card group flex flex-col justify-between p-6 transition-colors hover:bg-white">
            <span className="grid size-11 place-items-center rounded-full bg-sn-navy text-sn-cyan"><Icon className="size-5" /></span>
            <span className="mt-6 block font-[family-name:var(--sn-font-display)] text-2xl font-black">{title}</span>
            <span className="text-sn-ink/60">{text}</span>
          </SnLink>
        ))}
        </div>
        <div className="sn-card p-6 md:col-span-6 lg:col-span-12">
          <h2 className="font-[family-name:var(--sn-font-display)] text-2xl font-black">Mes commandes</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-sn-ink/70">Aucune commande pour l'instant.</p>
          ) : (
            <ul className="mt-5 divide-y divide-sn-sand-dark">
              {orders.map((o) => (
                <li key={o.number} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <span>
                    <span className="sn-num block font-semibold">{o.number}</span>
                    <span className="text-sm text-sn-ink/60">
                      {formatDate(o.createdAt, sinnova.locale)} · {o.lines.reduce((n, l) => n + l.quantity, 0)} articles
                    </span>
                  </span>
                  <span className="rounded-full bg-sn-sand-dark px-3 py-1 text-sm font-medium capitalize">{o.status}</span>
                  <span className="sn-num font-semibold">{o.total !== null ? mad(o.total) : "—"}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
