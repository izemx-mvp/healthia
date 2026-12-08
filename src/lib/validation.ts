/** Tiny form validators (French messages). */
export type Errors<T> = Partial<Record<keyof T, string>>;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
/** Accepts local and international formats (8–15 digits). */
export const isPhone = (v: string) => {
  const d = v.replace(/\D/g, "");
  return d.length >= 8 && d.length <= 15;
};

export function required<T extends Record<string, unknown>>(values: T, keys: (keyof T)[]): Errors<T> {
  const errors: Errors<T> = {};
  for (const k of keys) {
    const v = values[k];
    if (typeof v !== "string" || !v.trim()) errors[k] = "Ce champ est obligatoire.";
  }
  return errors;
}

export function hasErrors<T>(errors: Errors<T>): boolean {
  return Object.values(errors).some(Boolean);
}
