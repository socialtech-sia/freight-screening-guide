import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AuthLayout } from "@/components/portal/auth-layout";
import { CountrySelect, Field, PrimaryButton, TextInput } from "@/components/portal/form-controls";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create account — CargoScreen" },
      { name: "robots", content: "noindex,nofollow" },
      { name: "description", content: "Start a 7-day CargoScreen Pro trial. No credit card required." },
      { property: "og:title", content: "Create account — CargoScreen" },
      { property: "og:description", content: "Start a 7-day CargoScreen Pro trial." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SignupPage,
});

function SignupPage(): React.JSX.Element {
  const navigate = useNavigate();
  return (
    <AuthLayout title="Create account" subtitle="7-day Pro trial. No credit card required.">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); void navigate({ to: "/app" }); }}>
        <Field label="Email"><TextInput type="email" placeholder="you@company.eu" required /></Field>
        <Field label="Phone" hint="(optional)"><TextInput type="tel" placeholder="+371 20000000" /></Field>
        <Field label="Password"><TextInput type="password" placeholder="At least 8 characters" required /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company name"><TextInput placeholder="Company SIA" required /></Field>
          <Field label="Country"><CountrySelect /></Field>
        </div>
        <PrimaryButton className="w-full">Create account<ArrowRight className="size-4" /></PrimaryButton>
        <p className="text-center text-xs text-muted-foreground">By creating an account you agree to the Terms of Service and Privacy Policy.</p>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">Already have an account? <Link to="/login" className="font-bold text-primary">Sign in</Link></p>
    </AuthLayout>
  );
}
