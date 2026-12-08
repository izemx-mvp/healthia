import { create } from "zustand";

/** Ephemeral UI state (not persisted). */
interface UiState {
  cartOpen: boolean;
  searchOpen: boolean;
  chatOpen: boolean;
  mobileMenuOpen: boolean;
  hydrated: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setChatOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setHydrated: () => void;
}

export const useUi = create<UiState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  chatOpen: false,
  mobileMenuOpen: false,
  hydrated: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setChatOpen: (chatOpen) => set({ chatOpen }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setHydrated: () => set({ hydrated: true }),
}));

/** True once persisted stores have been read on the client. Use it to show counters. */
export function useHydrated(): boolean {
  return useUi((s) => s.hydrated);
}
