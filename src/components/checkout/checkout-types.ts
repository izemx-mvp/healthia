export interface CheckoutData {
  cabinet: string;
  nom: string;
  telephone: string;
  email: string;
  zone: string;
  adresse: string;
  extra: Record<string, string>;
  deliveryId: string;
  paymentId: string;
}

export type CheckoutErrors = Partial<Record<string, string>>;
