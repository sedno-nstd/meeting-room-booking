import { useAuthStore } from "@/store/auth.store";
import axios from "axios";
import { ROUTES } from "./routes";

interface ValidationErrorItem {
  message: string;
}

type ApiErrorResponse =
  | {
      message?: string;
      errors?: ValidationErrorItem[];
    }
  | ValidationErrorItem[];

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = useAuthStore.getState().token;

    if (token) {
      const authToken = `Bearer ${token}`;
      config.headers.Authorization = authToken;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      typeof window !== "undefined" &&
      error.response?.status === 401 &&
      !window.location.pathname.startsWith(ROUTES.AUTH.LOGIN) &&
      !window.location.pathname.startsWith(ROUTES.AUTH.REGISTER)
    ) {
      useAuthStore.getState().logout();
      window.location.href = ROUTES.AUTH.LOGIN;
    }

    return Promise.reject(error);
  },
);

export const getErrorMessage = (error: unknown, fallback: string): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;

    if (Array.isArray(data)) {
      return data[0]?.message || fallback;
    }

    if (Array.isArray(data?.errors) && data.errors[0]?.message) {
      return data.errors[0].message;
    }

    return data?.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
