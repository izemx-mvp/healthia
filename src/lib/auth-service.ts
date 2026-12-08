import type { BrandId } from "@/config/brands";

/**
 * Authentication contract. The MVP uses `mockAuthService` (localStorage, demo only).
 * A real backend replaces it by implementing the same interface; nothing else changes.
 */
export interface ProUser {
  id: string;
  nom: string;
  cabinet: string;
  specialite: string;
  wilaya: string;
  telephone: string;
  email: string;
  numeroOrdre: string;
  /** Country-specific fields asked at sign-up (e.g. ICE in Morocco). */
  extra?: Record<string, string>;
  createdAt: string;
}

export type RegisterInput = Omit<ProUser, "id" | "createdAt"> & { password: string };

export interface AuthService {
  register(brandId: BrandId, input: RegisterInput): Promise<ProUser>;
  login(brandId: BrandId, email: string, password: string): Promise<ProUser>;
  logout(brandId: BrandId): Promise<void>;
}

export class AuthError extends Error {}

interface StoredAccount {
  user: ProUser;
  passwordHash: string;
}

async function hash(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const accountsKey = (brandId: BrandId) => `${brandId}:accounts`;

function readAccounts(brandId: BrandId): StoredAccount[] {
  try {
    return JSON.parse(localStorage.getItem(accountsKey(brandId)) ?? "[]") as StoredAccount[];
  } catch {
    return [];
  }
}

export const mockAuthService: AuthService = {
  async register(brandId, input) {
    const accounts = readAccounts(brandId);
    const email = input.email.trim().toLowerCase();
    if (accounts.some((a) => a.user.email === email)) {
      throw new AuthError("Un compte existe déjà avec cette adresse e-mail.");
    }
    const { password, ...rest } = input;
    const user: ProUser = {
      ...rest,
      email,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    accounts.push({ user, passwordHash: await hash(password) });
    localStorage.setItem(accountsKey(brandId), JSON.stringify(accounts));
    return user;
  },
  async login(brandId, email, password) {
    const account = readAccounts(brandId).find((a) => a.user.email === email.trim().toLowerCase());
    if (!account || account.passwordHash !== (await hash(password))) {
      throw new AuthError("Adresse e-mail ou mot de passe incorrect.");
    }
    return account.user;
  },
  async logout() {},
};

export const authService: AuthService = mockAuthService;
