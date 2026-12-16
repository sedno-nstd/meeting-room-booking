export const ROUTES = {
  HOME: "/",
  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
  },
  ROOMS: {
    CATALOG: "/",
    BY_ID: (id: string) => `/rooms/${id}`,
  },
} as const;
