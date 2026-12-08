import { useStore } from "zustand";

import { useBrand } from "@/lib/brand-context";

import { createBrandStore } from "./create-brand-store";

export interface OrderLine {
  slug: string;
  name: string;
  reference: string;
  quantity: number;
  variant?: string;
  /** Null when the customer was not logged in (price confirmed later). */
  unitPrice: number | null;
}

export interface OrderCustomer {
  cabinet: string;
  nom: string;
  telephone: string;
  email: string;
  zone: string;
  adresse: string;
  extra: Record<string, string>;
}

export interface Order {
  number: string;
  createdAt: string;
  lines: OrderLine[];
  customer: OrderCustomer;
  deliveryId: string;
  paymentId: string;
  total: number | null;
  status: "envoyée" | "confirmée" | "livrée";
}

interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
}

export const getOrdersStore = createBrandStore<OrdersState>("orders", (set) => ({
  orders: [],
  addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
}));

export function useOrders<T>(selector: (s: OrdersState) => T): T {
  const brand = useBrand();
  return useStore(getOrdersStore(brand.id), selector);
}

export function newOrderNumber(prefix: string): string {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(Math.random() * 9000 + 1000);
  return `${prefix.toUpperCase()}-${ymd}-${rand}`;
}
