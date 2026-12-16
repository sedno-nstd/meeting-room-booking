import { AuthModal } from "@/components/auth/AuthModal";
import { ROUTES } from "@/lib/routes";

export default function App() {
  return (
    <AuthModal
      type="login"
      subtitle="Haven't an account?"
      linkText="Register"
      linkHref={ROUTES.AUTH.REGISTER}
    />
  );
}
