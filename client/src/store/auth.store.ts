import { persist } from "zustand/middleware";
import { create } from "zustand";
import { User } from "@/types/auth.type";

interface AuthParams {
  user: User | null;
  token: string;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  setAuth: (user: User, token: string) => void;
  updateUser: (user: Partial<AuthParams>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthParams>()(
  persist(
    (set) => ({
      user: null,
      token: "",
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
      logout: () => {
        localStorage.removeItem("token");
        set({
          user: null,
          token: "",
        });
      },
      updateUser: (updatedFields) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedFields } : null,
        })),
      setAuth: (user, token) => {
        set({
          user: user,
          token: token,
        });
      },
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export const useHasHydrated = () => useAuthStore((s) => s._hasHydrated);
