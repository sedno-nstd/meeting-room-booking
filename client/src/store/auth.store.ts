import { persist } from "zustand/middleware";
import { create } from "zustand";
import { User } from "@/types/auth.type";

interface AuthParams {
  user: User | null;
  token: string;
  setAuth: (user: User, token: string) => void;
  updateUser: (user: Partial<AuthParams>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthParams>()(
  persist(
    (set) => ({
      user: null,
      token: "",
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
    { name: "auth-storage" },
  ),
);
