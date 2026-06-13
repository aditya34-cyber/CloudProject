import { create } from "zustand";

interface AuthState {
  accessToken: string | null;
  user: { id: string; email: string; name: string; role: string } | null;
  setAccessToken: (t: string) => void;
  setUser: (u: AuthState["user"]) => void;
  clear: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  accessToken: null,
  user: null,
  setAccessToken: (accessToken) => set({ accessToken }),
  setUser: (user) => set({ user }),
  clear: () => set({ accessToken: null, user: null }),
}));
