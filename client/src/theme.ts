"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#475B80",
      dark: "#384A6B",
      light: "#EDF1F7",
    },
    secondary: {
      main: "#0ea5e9",
    },
    success: {
      main: "#10b981",
    },
    error: {
      main: "#ef4444",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
    text: {
      primary: "#0f172a",
      secondary: "#64748b",
    },
    divider: "#e2e8f0",
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily:
      "var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif",
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow:
            "0 1px 3px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition:
            "background-color 200ms ease, color 200ms ease, box-shadow 200ms ease",
          variants: [
            {
              props: { variant: "contained", color: "primary" },
              style: {
                backgroundColor: "#475B80",
                boxShadow: "0 1px 3px rgba(15, 23, 42, 0.12)",
                "&:hover": {
                  backgroundColor: "#384A6B",
                  boxShadow: "0 2px 5px rgba(15, 23, 42, 0.16)",
                },
              },
            },
          ],
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          transition: "background-color 200ms ease, box-shadow 200ms ease",
          "& .MuiOutlinedInput-notchedOutline": {
            transition: "border-color 200ms ease, border-width 200ms ease",
          },
          backgroundColor: "#ffffff",
          "&:hover:not(.Mui-focused):not(.Mui-error) .MuiOutlinedInput-notchedOutline":
            {
              borderColor: "#94a3b8",
            },
          "&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline": {
            borderColor: "#4f46e5",
            borderWidth: "2px",
          },
        },
      },
    },
  },
});
