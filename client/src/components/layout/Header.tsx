"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AppBar,
  Avatar,
  Button,
  Container,
  Divider,
  IconButton,
  Skeleton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { AddRounded, LogoutRounded } from "@mui/icons-material";
import { useAuthStore, useHasHydrated } from "@/store/auth.store";
import { useRoomModalStore } from "@/store/useRoomModalStore";
import { ROUTES } from "@/lib/routes";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, token, logout } = useAuthStore();
  const hasHydrated = useHasHydrated();
  const openCreate = useRoomModalStore((s) => s.openCreate);

  if (pathname === ROUTES.AUTH.LOGIN || pathname === ROUTES.AUTH.REGISTER) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.replace(ROUTES.AUTH.LOGIN);
  };

  const isHome = pathname === ROUTES.HOME;

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(12px)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: 64,
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", minWidth: 0 }}
          >
            <Typography
              component={Link}
              href={ROUTES.HOME}
              variant="subtitle1"
              sx={{
                fontWeight: 750,
                letterSpacing: "-0.025em",
                color: "text.primary",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "color 200ms ease",
                "&:hover": {
                  color: "primary.main",
                },
              }}
            >
              BookingRoom
            </Typography>

            <Divider
              orientation="vertical"
              flexItem
              sx={{
                my: 1.5,
                display: { xs: "none", sm: "block" },
              }}
            />

            <Button
              component={Link}
              href={ROUTES.HOME}
              size="small"
              sx={{
                fontWeight: 700,
                display: { xs: "none", sm: "inline-flex" },
                color: isHome ? "primary.main" : "text.secondary",
                bgcolor: isHome ? "primary.light" : "transparent",
                px: 1.5,
                borderRadius: 2,
                transition: "background-color 200ms ease, color 200ms ease",
                "&:hover": {
                  bgcolor: isHome ? "primary.light" : "action.hover",
                  color: isHome ? "primary.dark" : "primary.main",
                },
              }}
            >
              Rooms
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={{ xs: 1, sm: 1.5 }}
            sx={{ alignItems: "center", flexShrink: 0 }}
          >
            {!hasHydrated ? (
              <Skeleton variant="rounded" width={150} height={36} />
            ) : token && user ? (
              <>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    alignItems: "center",
                    px: 1.25,
                    py: 0.5,
                    borderRadius: 99,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.default",
                    minWidth: 0,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 26,
                      height: 26,
                      fontSize: 12,
                      fontWeight: 700,
                      bgcolor: "primary.light",
                      color: "primary.main",
                    }}
                  >
                    {(user.name?.[0] || user.email?.[0] || "U").toUpperCase()}
                  </Avatar>

                  <Typography
                    variant="body2"
                    sx={{
                      maxWidth: 120,
                      fontWeight: 600,
                      color: "text.primary",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      display: { xs: "none", md: "block" },
                    }}
                  >
                    {user.name || user.email}
                  </Typography>
                </Stack>

                <IconButton
                  onClick={handleLogout}
                  size="small"
                  aria-label="Log out"
                  sx={{
                    color: "text.secondary",
                    transition: "color 200ms ease, background-color 200ms ease",
                    "&:hover": {
                      color: "error.main",
                      bgcolor: "rgba(239, 68, 68, 0.12)",
                    },
                  }}
                >
                  <LogoutRounded fontSize="small" />
                </IconButton>
              </>
            ) : (
              <Button
                variant="contained"
                size="small"
                onClick={() => router.push(ROUTES.AUTH.LOGIN)}
              >
                Sign in
              </Button>
            )}
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
