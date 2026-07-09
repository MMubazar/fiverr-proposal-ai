import { create } from "zustand";
import { authApi } from "@/lib/api";
import type { User } from "@/lib/types";

interface AuthState {
  user: User | null;
  status: "idle" | "loading" | "authenticated" | "unauthenticated";
  setUser: (user: User | null) => void;
  fetchMe: () => Promise<void>;
  login: (input: { email: string; password: string }) => Promise<User>;
  register: (input: {
    name: string;
    email: string;
    password: string;
  }) => Promise<User>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: "idle",
  setUser: (user) =>
    set({ user, status: user ? "authenticated" : "unauthenticated" }),
  fetchMe: async () => {
    set({ status: "loading" });
    try {
      const user = await authApi.me();
      set({ user, status: "authenticated" });
    } catch {
      set({ user: null, status: "unauthenticated" });
    }
  },
  login: async (input) => {
    const user = await authApi.login(input);
    set({ user, status: "authenticated" });
    return user;
  },
  register: async (input) => {
    const user = await authApi.register(input);
    set({ user, status: "authenticated" });
    return user;
  },
  logout: async () => {
    await authApi.logout();
    set({ user: null, status: "unauthenticated" });
  },
}));
