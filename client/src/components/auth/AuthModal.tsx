"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  Link as MuiLink,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useAuthStore } from "@/store/auth.store";
import { ROUTES } from "@/lib/routes";
import { getErrorMessage } from "@/lib/api";
import { useLogin, useRegister } from "@/hooks/useAuth";
import {
  AuthFormDto,
  loginSchema,
  registerSchema,
} from "@/schemas/auth.schema";

interface AuthModalProps {
  type: "register" | "login";
  subtitle: string;
  linkHref: string;
  linkText: string;
}

export function AuthModal({
  linkHref,
  linkText,
  subtitle,
  type,
}: AuthModalProps) {
  const router = useRouter();
  const token = useAuthStore((s) => s.token);

  const schema = type === "register" ? registerSchema : loginSchema;
  const registerMutation = useRegister();
  const loginMutation = useLogin();
  const isPending = registerMutation.isPending || loginMutation.isPending;

  const {
    register,
    setError,
    formState: { errors },
    handleSubmit,
  } = useForm<AuthFormDto>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "",
      name: "",
      password: "",
    },
  });

  const handleAuthError = (err: unknown) => {
    const message = getErrorMessage(
      err,
      type === "register" ? "Registration failed" : "Invalid email or password",
    );
    const lower = message.toLowerCase();

    if (lower.includes("password")) {
      setError("password", { message });
    } else if (lower.includes("email") || lower.includes("user")) {
      setError("email", { message });
    } else {
      setError("root", { message });
    }
  };

  const onSubmit = (dto: AuthFormDto) => {
    if (type === "register") {
      registerMutation.mutate(
        {
          email: dto.email,
          name: dto.name!,
          password: dto.password,
        },
        { onError: handleAuthError },
      );
    } else {
      loginMutation.mutate(
        {
          email: dto.email,
          password: dto.password,
        },
        { onError: handleAuthError },
      );
    }
  };

  useEffect(() => {
    if (token) {
      router.replace(ROUTES.HOME);
    }
  }, [token, router]);

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 420,
        p: { xs: 3, sm: 4 },
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack spacing={2.5}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          {type === "register" ? "Create an account" : "Welcome back"}
        </Typography>

        {type === "register" && (
          <TextField
            {...register("name")}
            label="Name"
            placeholder="Alex"
            fullWidth
            size="small"
            error={!!errors.name}
            helperText={errors.name?.message}
            disabled={isPending}
          />
        )}

        <TextField
          {...register("email")}
          label="Email"
          placeholder="alex@company.com"
          type="email"
          fullWidth
          size="small"
          error={!!errors.email}
          helperText={errors.email?.message}
          disabled={isPending}
        />

        <TextField
          {...register("password")}
          label="Password"
          placeholder="••••••••"
          type="password"
          fullWidth
          size="small"
          error={!!errors.password}
          helperText={errors.password?.message}
          disabled={isPending}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isPending}
          sx={{ py: 0.75, textTransform: "none", fontWeight: 600 }}
        >
          {isPending ? (
            <CircularProgress size={22} color="inherit" />
          ) : type === "register" ? (
            "Create account"
          ) : (
            "Sign in"
          )}
        </Button>

        {errors.root?.message && (
          <Alert severity="error">{errors.root.message}</Alert>
        )}

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ textAlign: "center" }}
        >
          {subtitle}{" "}
          <MuiLink
            component={Link}
            href={linkHref}
            underline="hover"
            sx={{ fontWeight: 600 }}
          >
            {linkText}
          </MuiLink>
        </Typography>
      </Stack>
    </Paper>
  );
}
