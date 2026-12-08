import type { Brand } from "@/config/brands";

export function whatsappUrl(brand: Brand, message?: string): string {
  const base = `https://wa.me/${brand.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function telHref(phone: string): string {
  return `tel:+${phone.replace(/\D/g, "")}`;
}

export interface WhatsappLine {
  name: string;
  reference: string;
  quantity: number;
}

export function orderMessage(brand: Brand, lines: WhatsappLine[], intro?: string): string {
  const header = intro ?? `Bonjour ${brand.name}, je souhaite commander :`;
  const body = lines.map((l) => `• ${l.quantity} × ${l.name} (réf. ${l.reference})`).join("\n");
  return `${header}\n${body}\n\nMerci de me confirmer la disponibilité et le délai de livraison.`;
}
