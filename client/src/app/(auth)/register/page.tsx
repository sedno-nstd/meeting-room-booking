"use client";
import { AuthModal } from "@/components/auth/AuthModal";
import { ROUTES } from "@/lib/routes";

export default function App() {
  return (
    <AuthModal
      type="register"
      subtitle="Already have an account?"
      linkText="Login"
      linkHref={ROUTES.AUTH.LOGIN}
    />
  );
}
