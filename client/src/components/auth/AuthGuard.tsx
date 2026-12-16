"use client";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, CircularProgress } from "@mui/material";
import { useAuthStore, useHasHydrated } from "@/store/auth.store";
import { ROUTES } from "@/lib/routes";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const token = useAuthStore((s) => s.token);
  const hasHydrated = useHasHydrated();

  useEffect(() => {
    if (hasHydrated && !token) {
      router.replace(ROUTES.AUTH.LOGIN);
    }
  }, [hasHydrated, token, router]);

  if (!hasHydrated || !token) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return <>{children}</>;
}
