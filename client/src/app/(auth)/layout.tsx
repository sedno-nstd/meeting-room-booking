import { ReactNode } from "react";
import { Box } from "@mui/material";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 4,
        bgcolor: "background.default",
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(79, 70, 229, 0.14), transparent)",
      }}
    >
      {children}
    </Box>
  );
}
