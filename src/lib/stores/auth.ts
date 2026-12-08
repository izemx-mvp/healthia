import { useStore } from "zustand";

import { authService, type ProUser, type RegisterInput } from "@/lib/auth-service";
import { useBrand } from "@/lib/brand-context";

import { createBrandStore } from "./create-brand-store";

interface AuthState {
  user: ProUser | null;
  setUser: (user: ProUser | null) => void;
}

export const getAuthStore = createBrandStore<AuthState>("auth", (set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));

export function useAuth() {
  const brand = useBrand();
  const store = getAuthStore(brand.id);
  const user = useStore(store, (s) => s.user);
  return {
    user,
    isPro: user !== null,
    async login(email: string, password: string) {
      const u = await authService.login(brand.id, email, password);
      store.getState().setUser(u);
      return u;
    },
    async register(input: RegisterInput) {
      const u = await authService.register(brand.id, input);
      store.getState().setUser(u);
      return u;
    },
    async logout() {
      await authService.logout(brand.id);
      store.getState().setUser(null);
    },
  };
}
