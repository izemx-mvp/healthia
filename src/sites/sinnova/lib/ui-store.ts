import { create } from "zustand";

/** Overlay state of the Sinnova site (not persisted). */
interface SnUiState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  chatOpen: boolean;
  /** Persisted stores (cart, auth…) have been read from localStorage. */
  hydrated: boolean;
  set: (patch: Partial<Omit<SnUiState, "set">>) => void;
}

export const useSnUi = create<SnUiState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  chatOpen: false,
  hydrated: false,
  set: (patch) => set(patch),
}));

/** True once the persisted stores are available (avoids SSR/client mismatches). */
export const useSnHydrated = () => useSnUi((s) => s.hydrated);
