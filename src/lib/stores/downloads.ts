import { useStore } from "zustand";

import { useBrand } from "@/lib/brand-context";

import { createBrandStore } from "./create-brand-store";

export interface DownloadEntry {
  slug: string;
  label: string;
  at: string;
}

interface DownloadsState {
  entries: DownloadEntry[];
  record: (entry: DownloadEntry) => void;
}

export const getDownloadsStore = createBrandStore<DownloadsState>("downloads", (set) => ({
  entries: [],
  record: (entry) =>
    set((s) => ({
      entries: [entry, ...s.entries.filter((e) => !(e.slug === entry.slug && e.label === entry.label))].slice(0, 30),
    })),
}));

export function useDownloads<T>(selector: (s: DownloadsState) => T): T {
  const brand = useBrand();
  return useStore(getDownloadsStore(brand.id), selector);
}
