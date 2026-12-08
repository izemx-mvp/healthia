import type { Brand } from "@/config/brands";

const formatters = new Map<string, Intl.NumberFormat>();

/** Formats a price in the brand's currency and locale (e.g. "9 500 DA" for fr-DZ / DZD). */
export function formatPrice(value: number, brand: Pick<Brand, "locale" | "currency">): string {
  const key = `${brand.locale}|${brand.currency}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(brand.locale, {
      style: "currency",
      currency: brand.currency,
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
    formatters.set(key, formatter);
  }
  return formatter.format(value);
}

export function formatDate(iso: string, locale: string, opts?: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, opts ?? { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
