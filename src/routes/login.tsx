import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AuthLayout } from "@/components/portal/auth-layout";
import { Field, PrimaryButton, TextInput } from "@/components/portal/form-controls";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — CargoScreen" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: "Sign in to your CargoScreen account to screen cargo before it moves." },
      { property: "og:title", content: "Sign in — CargoScreen" },
      { property: "og:description", content: "Sign in to your CargoScreen account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage(): React.JSX.Element {
  const navigate = useNavigate();
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your pilot account.">
      <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); void navigate({ to: "/app" }); }}>
        <Field label="Email"><TextInput type="email" name="email" placeholder="you@company.eu" defaultValue="admin@socialtech.lv" required /></Field>
        <Field label="Password"><TextInput type="password" name="password" placeholder="••••••••" defaultValue="demo-password" required /></Field>
        <div className="flex justify-end"><Link to="/forgot-password" className="text-sm font-semibold text-muted-foreground hover:text-primary">Forgot password?</Link></div>
        <PrimaryButton className="w-full">Sign in<ArrowRight className="size-4" /></PrimaryButton>
      </form>
      <p className="mt-8 text-center text-sm text-muted-foreground">New to CargoScreen? <Link to="/signup" className="font-bold text-primary">Create account</Link></p>
    </AuthLayout>
  );
}
