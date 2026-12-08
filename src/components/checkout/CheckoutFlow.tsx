import { ArrowLeft, ArrowRight, Banknote, Home, Landmark, Store } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { useBrand } from "@/lib/brand-context";
import { resolveCart } from "@/lib/cart-view";
import { useAuth } from "@/lib/stores/auth";
import { useCart } from "@/lib/stores/cart";
import { newOrderNumber, useOrders, type Order } from "@/lib/stores/orders";
import { isEmail, isPhone } from "@/lib/validation";

import { CheckoutSteps } from "./CheckoutSteps";
import type { CheckoutData, CheckoutErrors } from "./checkout-types";
import { ContactStep } from "./ContactStep";
import { OptionCards } from "./OptionCards";
import { OrderConfirmation } from "./OrderConfirmation";
import { OrderSummary } from "./OrderSummary";

/** 3-step checkout (frontend only): the order is stored in localStorage. */
export function CheckoutFlow({ onEmpty }: { onEmpty: ReactNode }) {
  const brand = useBrand();
  const { user, isPro } = useAuth();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const addOrder = useOrders((s) => s.addOrder);
  const { items, subtotal } = useMemo(() => resolveCart(lines, brand.id), [lines, brand.id]);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [order, setOrder] = useState<Order | null>(null);
  const [data, setData] = useState<CheckoutData>({
    cabinet: "",
    nom: "",
    telephone: "",
    email: "",
    zone: "",
    adresse: "",
    extra: {},
    deliveryId: brand.deliveryOptions[0]?.id ?? "",
    paymentId: brand.paymentMethods[0]?.id ?? "",
  });

  // Prefill from the pro account once it is known (after hydration).
  useEffect(() => {
    if (!user) return;
    setData((d) => ({
      ...d,
      cabinet: d.cabinet || user.cabinet,
      nom: d.nom || user.nom,
      telephone: d.telephone || user.telephone,
      email: d.email || user.email,
      zone: d.zone || user.wilaya,
      extra: { ...user.extra, ...d.extra },
    }));
  }, [user]);

  if (order) return <OrderConfirmation order={order} />;
  if (items.length === 0) return <>{onEmpty}</>;

  const validateContact = (): boolean => {
    const e: CheckoutErrors = {};
    for (const k of ["cabinet", "nom", "telephone", "zone", "adresse"] as const) {
      if (!data[k].trim()) e[k] = "Ce champ est obligatoire.";
    }
    if (data.telephone.trim() && !isPhone(data.telephone))
      e["telephone"] = "Numéro de téléphone invalide.";
    if (data.email.trim() && !isEmail(data.email)) e["email"] = "Adresse e-mail invalide.";
    for (const f of brand.checkoutExtraFields) {
      if (f.required && !(data.extra[f.name] ?? "").trim())
        e[`extra.${f.name}`] = "Ce champ est obligatoire.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 0 && !validateContact()) return;
    if (step < 2) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const placed: Order = {
      number: newOrderNumber(brand.id),
      createdAt: new Date().toISOString(),
      lines: items.map((l) => ({
        slug: l.slug,
        name: l.product.name,
        reference: l.product.reference,
        quantity: l.quantity,
        ...(l.variant ? { variant: l.variant } : {}),
        unitPrice: isPro ? l.unitPrice : null,
      })),
      customer: {
        cabinet: data.cabinet,
        nom: data.nom,
        telephone: data.telephone,
        email: data.email,
        zone: data.zone,
        adresse: data.adresse,
        extra: data.extra,
      },
      deliveryId: data.deliveryId,
      paymentId: data.paymentId,
      total: isPro ? subtotal : null,
      status: "envoyée",
    };
    addOrder(placed);
    clear();
    setOrder(placed);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <CheckoutSteps current={step} />
        <form
          noValidate
          className="mt-8"
          onSubmit={(e) => {
            e.preventDefault();
            next();
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="mb-6 text-2xl font-bold text-primary">
                {["Vos coordonnées", "Mode de livraison", "Mode de paiement"][step]}
              </h2>
              {step === 0 && (
                <ContactStep
                  data={data}
                  errors={errors}
                  onChange={(p) => setData((d) => ({ ...d, ...p }))}
                />
              )}
              {step === 1 && (
                <OptionCards
                  name="livraison"
                  legend="Mode de livraison"
                  value={data.deliveryId}
                  onChange={(deliveryId) => setData((d) => ({ ...d, deliveryId }))}
                  options={brand.deliveryOptions.map((o) => ({ ...o, meta: o.delay }))}
                  icon={(id) =>
                    brand.deliveryOptions.find((o) => o.id === id)?.kind === "pickup" ? (
                      <Store className="size-5" strokeWidth={1.5} />
                    ) : (
                      <Home className="size-5" strokeWidth={1.5} />
                    )
                  }
                />
              )}
              {step === 2 && (
                <OptionCards
                  name="paiement"
                  legend="Mode de paiement"
                  value={data.paymentId}
                  onChange={(paymentId) => setData((d) => ({ ...d, paymentId }))}
                  options={brand.paymentMethods}
                  icon={(id) =>
                    id === "cod" ? (
                      <Banknote className="size-5" strokeWidth={1.5} />
                    ) : (
                      <Landmark className="size-5" strokeWidth={1.5} />
                    )
                  }
                />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-6">
            {step > 0 ? (
              <Button type="button" variant="ghost" onClick={() => setStep(step - 1)}>
                <ArrowLeft strokeWidth={1.5} /> Retour
              </Button>
            ) : (
              <span />
            )}
            <Button type="submit" size="lg">
              {step < 2 ? "Continuer" : "Valider la commande"} <ArrowRight strokeWidth={1.5} />
            </Button>
          </div>
          {step === 2 && (
            <p className="mt-4 text-xs text-muted-foreground">
              En validant, vous acceptez nos conditions générales de vente. Aucun paiement n'est
              demandé en ligne.
            </p>
          )}
        </form>
      </div>
      <OrderSummary items={items} subtotal={subtotal} showPrices={isPro} />
    </div>
  );
}
